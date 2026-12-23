import { bing } from './bing';
import { brave } from './brave';
import { duckduckgo } from './duckduckgo';
import { googleCse } from './google-cse';
import { yep } from './yep';
import { yandex } from './yandex';
import type { Engine } from './common';

export type { EngineResult } from './common';

export const engines = { bing, brave, duckduckgo, google_cse: googleCse, yep, yandex } satisfies Record<string, Engine>;
export type EngineName = keyof typeof engines;
export const engineNames = Object.keys(engines) as EngineName[];
// Brave and Yep reject requests from Workers, so they run only when selected explicitly.
export const defaultEngineNames: EngineName[] = ['bing', 'duckduckgo', 'google_cse', 'yandex'];

export function searchEngine(engine: EngineName, query: string, signal: AbortSignal) {
	return engines[engine].search(query, signal);
}
