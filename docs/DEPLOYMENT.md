# اجرا و API

## نمونهٔ آزمایشی موجود

- پنل: https://edgesearch-test-23568913.qwen-rag.workers.dev/
- نام Worker آزمایشی: `edgesearch-test-23568913`
- آدرس پایه: `https://edgesearch-test-23568913.qwen-rag.workers.dev`
- زیرساخت: Cloudflare Workers؛ ماژول اصلی `deployed/worker.mjs`، ماژول موتور `deployed/engine.mjs`، compatibility date `2026-09-16` و flags `global_fetch_strictly_public`, `enable_request_signal`.

این نسخه با پیکربندی ماژول‌های بالا منتشر شده است؛ اسناد این مخزن به معنای استقرار خودکار تغییرات آینده نیستند. شناسه‌ها و کلیدهای حساب در مخزن نگهداری نشده‌اند.

## API موجود

```text
GET /api/v1/search?q=<عبارت>
GET /api/v1/search?q=<عبارت>&engines=bing,google_cse,yandex
```

مثال:

```bash
curl -G 'https://edgesearch-test-23568913.qwen-rag.workers.dev/api/v1/search' \
  --data-urlencode 'q=هوش مصنوعی'
```

پاسخ شامل `query`, `results`, `partial` و `engine_errors` است. هر نتیجه شامل `title`, `url`, `snippets`, `engines` است. `q` خالی یا موتور نامعتبر: 400؛ شکست تمام موتورهای انتخاب‌شده: 502. پاسخ 200 به‌تنهایی تضمین نمی‌کند که نتیجه‌ای وجود داشته باشد. پشتیبانی از صفحهٔ بعدی و تصویر در نسخهٔ بالادستی وجود ندارد.

**سازگاری SearXNG:** نسخهٔ منتشرشده `/search` را پیاده‌سازی نمی‌کند و فرمت خروجی آن هم SearXNG نیست. صرف قرار دادن آدرس پایه در متغیر `SEARXNG_URL` این ناسازگاری را رفع نمی‌کند.

## استقرار مجدد

راهنمای اولیه در [README](../README.md) و [مستند بالادستی](UPSTREAM.md) است. پیش از هر انتشار، هویت حساب، پلن، مقصد و نام Worker را بررسی کنید تا برنامهٔ دیگری بازنویسی نشود. `wrangler.jsonc` فایل اصلی بالادستی است و نام `edgesearch` دارد، نه نام Worker آزمایشی؛ انتشار مستقیم آن لزوماً همان نسخه یا همان آدرس را به‌روزرسانی نمی‌کند.

هیچ توکن Cloudflare یا GitHub نباید داخل سورس، خروجی برنامه یا commit ثبت شود. Worker عمومی را فقط با درک خطر مصرف دیگران منتشر کنید.
