# EdgeSearch

یک جست‌وجوگر وب چندموتوره برای Cloudflare Workers؛ اقتباس‌شده از [EdgeSearch](https://github.com/PeronGH/edgesearch)، نه نسخهٔ اصلی SearXNG.

## آدرس اجراشده

- پنل آزمایشی: **https://edgesearch-test-23568913.qwen-rag.workers.dev/**
- API: `GET https://edgesearch-test-23568913.qwen-rag.workers.dev/api/v1/search?q=...`

عبارت جست‌وجو را URL-encode کنید. صفحه و API عمومی و بدون احراز هویت هستند؛ موتورهای جست‌وجوی بیرونی عبارت را دریافت می‌کنند.

**این API در حال حاضر جایگزین مستقیم `SEARXNG_URL` نیست.** مسیر `/search?q=...&format=json` در تست HTTP 404 برگرداند. پاسخ EdgeSearch با قالب JSON SearXNG یکی نیست.

## راه‌اندازی از سورس

سورس پروژهٔ بالادستی در `src/` و رابط در `public/` است. مطابق پروژهٔ بالادستی، با [Bun](https://bun.sh/) و Wrangler:

```bash
bun install
bun run check
bun run dev
```

برای انتشار، ابتدا حساب Cloudflare و مجوزهای لازم را بررسی کنید و در `wrangler.jsonc` یک نام Worker **جدید و یکتا** تعیین کنید. دستور `bun run deploy` تغییرات واقعی در حساب ایجاد می‌کند و استفاده از نام Worker موجود ممکن است آن را بازنویسی کند. اطلاعات محرمانه را در سورس یا Git قرار ندهید.

پیکربندی اصلی با assetهای ایستا در `wrangler.jsonc` است. فایل‌های `deployed/worker.mjs` و `deployed/engine.mjs` کپی ماژول‌های نخستین استقرار آزمایشی (۲۰۲۶-۱۲-۱۷) هستند؛ نسخهٔ فعلی از `src/` ساخته و منتشر شده است. در آن دو فایل، wrapper فایل‌های رابط را در خود دارد. استفاده از فایل‌های `src/` و پیکربندی Wrangler مسیر ساخت جداگانه‌ای است؛ یکسان‌بودن بایت‌های خروجی آن با ماژول‌های آزمایشی تضمین نشده است.

## مستندات

- [معماری و طراحی](docs/DESIGN.md)
- [جزئیات اجرا و API](docs/DEPLOYMENT.md)
- [نتایج تست و محدودیت‌ها](docs/VERIFICATION.md)
- [راهنمای اصلی پروژهٔ بالادستی](docs/UPSTREAM.md)

## منبع و مجوز

برگرفته از [PeronGH/edgesearch](https://github.com/PeronGH/edgesearch) در commit `3cf8f33a588f51a45e44d9f837e1d1b7116fc1f2`؛ کد آن تحت [AGPL-3.0-or-later](LICENSE) منتشر شده است. متن مجوز وابستگی‌های موجود در بستهٔ کامپایل‌شده در `deployed/licenses/` قرار دارد.
