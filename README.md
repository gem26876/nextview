# نکست وِیو — NEXT VIEW

فروشگاه نمایشی محصولات تکنولوژی آینده‌نگر، ساخته‌شده با HTML/CSS/JS خالص و GSAP محلی.
کاملاً استاتیک: بدون CDN، بدون دیتابیس، بدون بک‌اند.

## امکانات

- دو زبانه (فارسی / انگلیسی) با تغییر خودکار `lang` و `dir` و ماندگاری در `localStorage`
- انیمیشن‌های GSAP + ScrollTrigger + SplitText (همه به‌صورت محلی)
- سبد خرید نمایشی با DOM API امن (بدون `innerHTML`)
- طراحی واکنش‌گرا، RTL/LTR، احترام به `prefers-reduced-motion`
- هدرهای امنیتی از طریق `Content-Security-Policy` متا

## ساختار

```
index.html          صفحه اصلی
assets/style.css    استایل‌ها
assets/app.js       منطق GSAP و سبد خرید
assets/i18n.js      دیکشنری و موتور زبان
images/             آیکون و تصاویر SVG
vendor/gsap/        نسخه محلی GSAP
.htaccess           هدرهای امنیتی برای هاست اشتراکی (Apache / cPanel)
robots.txt          راهنمای خزنده‌ها
SECURITY.md         توضیح لایه‌های امنیتی و DDoS
```

## اجرای محلی

کافی است `index.html` را در مرورگر باز کنید. برای سرو محلی:

```bash
python -m http.server 8080
```

سپس `http://localhost:8080` را باز کنید.

## انتشار

### GitHub Pages (رایگان)

1. مخزن را روی GitHub بسازید (نام پیشنهادی: `nextview`).
2. فایل‌ها را push کنید.
3. `Settings → Pages → Source: Deploy from a branch → Branch: main → / (root)`
4. آدرس نهایی: `https://<username>.github.io/nextview/`

> ⚠️ GitHub Pages فایل `.htaccess` را اجرا نمی‌کند. هدرهای امنیتی سرور آنجا اعمال نمی‌شوند؛
> فقط `Content-Security-Policy` متا داخل `index.html` فعال می‌ماند. برای هدرهای کامل،
> از Cloudflare (Proxy) جلوی دامنه یا هاست cPanel استفاده کنید.

### هاست cPanel

محتوای پوشه را در `public_html` آپلود کنید؛ `index.html` باید مستقیماً داخل `public_html` باشد.

## نکته حقوقی

تصاویر SVG و کدها اختصاصی این پروژه هستند. اگر ویدیو یا تصویری از منبع دیگری اضافه می‌کنید،
اطمینان حاصل کنید حق استفاده دارید.
