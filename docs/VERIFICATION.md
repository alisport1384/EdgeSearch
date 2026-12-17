# گزارش آزمایش

## وضعیت مشاهده‌شده در ۲۰۲۶-۱۲-۱۷

آزمایش روی Worker آزمایشی Cloudflare انجام شد؛ نتایج مربوط به همان زمان و مسیر شبکه هستند و ممکن است بعداً تغییر کنند.

| بررسی | نتیجهٔ مشاهده‌شده |
| --- | --- |
| صفحهٔ اصلی | HTTP 200؛ محتوای HTML دریافت شد. |
| `GET /api/v1/search` بدون q | HTTP 400. |
| جست‌وجوی فارسی «قیمت طلا امروز» | HTTP 200 و ۲۶ نتیجه؛ موتورهای Brave و Yep به‌ترتیب HTTP 429 و 403 دادند. |
| جست‌وجوی انگلیسی `cloudflare workers` | HTTP 200 و ۲۶ نتیجه؛ Brave و Yep در همان آزمایش خطا دادند. |
| جست‌وجوی فارسی «هوش مصنوعی» با `bing,google_cse,yandex` | HTTP 200 و ۲۶ نتیجه، بدون خطای گزارش‌شده از آن سه موتور. |
| بررسی مجدد فارسی «هوش مصنوعی» با همهٔ موتورها | HTTP 200 و ۲۵ نتیجه؛ Brave و Yep به‌ترتیب HTTP 429 و 403 دادند. |
| `/search?q=test&format=json` | HTTP 404؛ مسیر سازگار با SearXNG ارائه نشده است. |
| `app.js` و `styles.css` | هر دو HTTP 200. |

قبل از انتشار، `tsc --noEmit` در کپی بالادستی بدون خطا اجرا شد؛ بسته‌ها با `npm install --ignore-scripts --no-package-lock` نصب شدند و npm دربارهٔ ناسازگاری نسخهٔ Node 20 با Wrangler نصب‌شده هشدار داد. رابط گرافیکی در مرورگر واقعی آزمایش نشده است. ادغام با نرم‌افزار مدل کاربر و آزمون بار یا پایداری طولانی‌مدت انجام نشده است.

اجرای خود پروژهٔ اصلی SearXNG روی Cloudflare Workers آزمایش نشده است. بررسی [کد جست‌وجوی اصلی](https://raw.githubusercontent.com/searxng/searxng/8394d4f5bd83c6ef9487d03c2eace3f5b71047f7/searx/search/__init__.py) وابستگی به threading را نشان می‌دهد، و [مستندات Cloudflare](https://developers.cloudflare.com/workers/languages/python/stdlib/) عملکرد threading را در Python Workers پشتیبانی نمی‌کنند.
