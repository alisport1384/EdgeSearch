// SPDX-License-Identifier: AGPL-3.0-or-later
import { decodeHTML } from 'entities';
import { checkResponse, headers, result, type Engine, type EngineResult } from './common';
import { fetch as socketFetch } from '../fetch';

interface Frontend {
	origin: string;
	path: string;
	link: string;
	snippet: string;
	fetch(url: string, init: RequestInit): Promise<Response>;
}

// DuckDuckGo challenges each no-JS frontend and egress path separately, so the second covers for the first.
const frontends: Frontend[] = [
	{
		origin: 'https://lite.duckduckgo.com', path: '/lite/', link: 'a.result-link', snippet: 'td.result-snippet',
		fetch: (url, init) => fetch(url, init),
	},
	{
		origin: 'https://html.duckduckgo.com', path: '/html/', link: 'a.result__a', snippet: 'a.result__snippet',
		fetch: (url, init) => socketFetch(url, init),
	},
];

// Leaves time for the second frontend within the engine timeout in ../search.ts.
const frontendTimeoutMs = 3_500;

function destination(href: string): string | undefined {
	const url = new URL(decodeHTML(href), 'https://duckduckgo.com');
	if (url.hostname !== 'duckduckgo.com') return url.href;
	// Other duckduckgo.com links, such as /y.js, are ads.
	return url.pathname === '/l/' ? url.searchParams.get('uddg') ?? undefined : undefined;
}

async function searchFrontend(frontend: Frontend, query: string, signal: AbortSignal): Promise<EngineResult[]> {
	const response = await frontend.fetch(`${frontend.origin}${frontend.path}`, {
		method: 'POST', signal, redirect: 'manual',
		// The headers a browser sends with the no-JS search form; without Sec-Fetch-* every request is challenged.
		headers: {
			...headers,
			'Content-Type': 'application/x-www-form-urlencoded',
			'Origin': frontend.origin,
			'Referer': `${frontend.origin}/`,
			'Sec-Fetch-Dest': 'document',
			'Sec-Fetch-Mode': 'navigate',
			'Sec-Fetch-Site': 'same-origin',
			'Sec-Fetch-User': '?1',
			'Upgrade-Insecure-Requests': '1',
		},
		body: new URLSearchParams({ q: query, b: '', kl: '' }).toString(),
	});
	await checkResponse(response, frontend.path);
	const items: { title: string; href: string; snippet: string }[] = [];
	let blocked = false;
	const rewriter = new HTMLRewriter()
		.on(frontend.link, {
			element(element) { items.push({ title: '', href: element.getAttribute('href') ?? '', snippet: '' }); },
			text(chunk) { items.at(-1)!.title += chunk.text; },
		})
		.on(frontend.snippet, {
			text(chunk) {
				const item = items.at(-1);
				if (item) item.snippet += chunk.text;
			},
		})
		.on('#challenge-form', { element() { blocked = true; } });
	await rewriter.transform(response).body!.pipeTo(new WritableStream({ write() {} }), { signal });
	if (blocked) throw new Error(`${frontend.path}: CAPTCHA detected (HTTP ${response.status})`);
	return items.flatMap((item) => {
		const url = destination(item.href);
		return url ? result(item.title, url, item.snippet) ?? [] : [];
	});
}

async function search(query: string, signal: AbortSignal): Promise<EngineResult[]> {
	if (query.length > 499) throw new Error('DuckDuckGo search: queries are limited to 499 characters');
	const failures: string[] = [];
	for (const frontend of frontends) {
		const timeout = AbortSignal.timeout(frontendTimeoutMs);
		try {
			return await searchFrontend(frontend, query, AbortSignal.any([signal, timeout]));
		} catch (error) {
			signal.throwIfAborted();
			if (timeout.aborted) failures.push(`${frontend.path}: no response within ${frontendTimeoutMs / 1000} seconds`);
			else failures.push(error instanceof Error ? error.message : String(error));
		}
	}
	throw new Error(`DuckDuckGo search: ${failures.join('; ')}`);
}

export const duckduckgo: Engine = { weight: 1, search };
