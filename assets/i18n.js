/* ============================================================
   Bilingual dictionary (fa / en).  Kept local — no CDN.
   Every visible string maps through data-i18n keys.
   ============================================================ */
(function () {
  "use strict";

  const DICT = {
    fa: {
      "meta.title": "نکست وِیو | تجهیزات آینده، غیرممکن ممکن",
      "meta.description": "نکست وِیو — فروشگاه تجهیزات تکنولوژی آیندهنگر. هدفون، ساعت هوشمند و چراغ محیطی با طراحی نسل بعد.",
      "nav.home": "خانه", "nav.products": "محصولات", "nav.features": "ویژگیها",
      "nav.about": "درباره ما", "nav.contact": "تماس",
      "brand": "نکست وِیو",
      "hero.eyebrow": "نسل بعد تکنولوژی · ۲۰۲۶",
      "hero.line1": "آینده را", "hero.line2": "لمس کن.",
      "hero.lead": "تجهیزاتی که فقط ابزار نیستند؛ تجربهای از یک دنیای متصل. طراحی شده برای کسانی که معمولی را نمیپسندند.",
      "hero.cta1": "کاوش محصولات", "hero.cta2": "ببینید چگونه کار میکند",
      "hero.m1": "ساعت دوام باتری", "hero.m2": "صدای فراگیر", "hero.m3": "گارانتی بینالمللی",
      "hero.scroll": "اسکرول کنید",
      "ba.before": "کندل‌استیک",
      "ba.after": "بوک‌مپ",
      "ba.hint": "بکشید برای مقایسه",
      "ba.drag": "خط جداکننده را برای مقایسه تصاویر بکشید",
      "ba.group": "مقایسه نمودار بوک‌مپ و کندل‌استیک",
      "ba.altBefore": "نمودار کندل‌استیک با کندل‌های قیمت",
      "ba.altAfter": "نمودار بوک‌مپ با نقشه حرارتی نقدینگی",
      "products.eyebrow": "محصولات شاخص", "products.h1a": "ساخته شده ", "products.h1b": "برای فردا",
      "products.lead": "سه محصول، سه تجربه متفاوت. هر کدام با جزئیاتی که فقط در نگاه اول مشخص نمیشود.",
      "products.consult": "مشاوره خرید",
      "p1.name": "نبولا X1", "p2.name": "پالس S2", "p3.name": "آورا L1",
      "p1.desc": "هدست فضایی با صدای ۳۶۰ درجه و حذف نویز تطبیقی.",
      "p2.desc": "ساعت هوشمند با حسگر سلامت لحظهای و نمایشگر همیشه روشن.",
      "p3.desc": "چراغ محیطی ۱۶ میلیون رنگ با هماهنگی با موسیقی و صدا.",
      "features.eyebrow": "چرا نکست ویو", "features.h1a": "جزئیاتی که ", "features.h1b": " تفاوت میسازد",
      "features.lead": "از مهندسی سختافزار تا نرمافزاری که هر روز با شما همراه میشود.",
      "f1.h": "صدایی که دور شماست", "f1.p": "درایورهای دوگانه و الگوریتم فضایی، صحنهای سهبعدی خلق میکنند؛ انگار در مرکز موسیقی ایستادهاید.",
      "f2.h": "یاد میگیرد، سازی میشود", "f2.p": "دستگاه با الگوی استفاده شما تطبیق مییابد و تنظیمات را خودکار بهینه میکند.",
      "f3.h": "۲۴ ساعت واقعی", "f3.p": "شارژ سریع ۱۰ دقیقهای، ۵ ساعت موسیقی.",
      "f4.h": "ساخته از آینده", "f4.p": "آلومینیوم یکپارچه، مات و مقاوم در برابر خش.",
      "f5.h": "همه چیز با هم حرف میزند", "f5.p": "یک اپلیکیشن، تمام دستگاههای شما. سناریوهای خودکار برای خانه، کار و سفر.",
      "show.eyebrow": "تجربهای فراتر از انتظار", "show.h1a": "همه چیز در ", "show.h1b": "یک نگاه",
      "show.lead": "سه لایه فناوری که در کنار هم، یک تجربه کامل میسازند.",
      "s1.h": "سختافزار دقیق", "s1.p": "قطراتی حداقل ۰٫۱ میلیمتر، مونتاژ شده با دقت بالا.",
      "s2.h": "نرمافزار هوشمند", "s2.p": "الگوریتمهای یادگیرنده که با شما هماهنگ میشوند.",
      "s3.h": "طراحی ماندگار", "s3.p": "زبان طراحی واحد، از جعبه تا اپلیکیشن.",
      "n1.label": "مشتری راضی در سراسر کشور", "n2.label": "رضایت از کیفیت ساخت",
      "n3.label": "گارانتی تعویض بیقید و شرط", "n4.label": "شهر تحت پوشش ارسال",
      "rev.eyebrow": "صدای مشتریان", "rev.h1a": "آنها ", "rev.h1b": "تجربه کردند",
      "r1.p": "صدای هدفون واقعاً فراگیر است. در قطار هم انگار در استودیو نشستهم. کیفیت ساخت هم فوقالعاده است.",
      "r1.where": "تهران · خریدار نبولا X1",
      "r2.p": "ساعت پالس دقت حسگرش من را شگفتزده کرد. اپلیکیشن هم خیلی روان است و هر روز بهتر میشود.",
      "r2.where": "شیراز · خریدار پالس S2",
      "r3.p": "آورا L1 فضای اتاقم را کاملاً عوض کرد. هماهنگیاش با موزیک مثل یک نمایش نور واقعی است.",
      "r3.where": "اصفهان · خریدار آورا L1",
      "cta.eyebrow": "آمادهای؟", "cta.h1a": "قدم بعدی را ", "cta.h1b": "همین الان", "cta.h1c": " بردار",
      "cta.lead": "محصولات ما را لمس کنید، یا با تیم ما صحبت کنید تا بهترین گزینه را برایتان پیدا کنیم.",
      "cta.cta1": "مشاهده محصولات", "cta.cta2": "تماس با ما",
      "footer.lead": "تجهیزاتی برای نسلی که آینده را منتظر نمیماند، بلکه میسازد.",
      "footer.col1": "ناوبری", "footer.col2": "پشتیبانی", "footer.col3": "شبکهها",
      "footer.warranty": "گارانتی", "footer.shipping": "ارسال و بازگشت", "footer.faq": "سؤالات متداول",
      "footer.insta": "اینستاگرام", "footer.telegram": "تلگرام", "footer.youtube": "یوتیوب",
      "footer.rights": "تمامی حقوق محفوظ است.",
      "currency": "تومان",
      "cart.title": "سبد خرید", "cart.close": "بستن", "cart.empty": "سبد خریدتان خالی است.",
      "cart.total": "جمع کل", "cart.checkout": "ادامه خرید", "cart.remove": "حذف",
      "cart.alertEmpty": "ابتدا یک محصول به سبد خرید اضافه کنید.",
      "cart.alertDone": "سفارش شما ثبت شد! (این یک نسخه نمایشی است)"
    },
    en: {
      "meta.title": "Next View | Future tech, made possible",
      "meta.description": "Next View — a future-forward tech store. Headphones, smartwatches and ambient lights designed for what's next.",
      "nav.home": "Home", "nav.products": "Products", "nav.features": "Features",
      "nav.about": "About", "nav.contact": "Contact",
      "brand": "NEXT VIEW",
      "hero.eyebrow": "NEXT-GEN TECH · 2026",
      "hero.line1": "Touch", "hero.line2": "the future.",
      "hero.lead": "Devices that are more than tools — they're a gateway to a connected world. Built for those who refuse ordinary.",
      "hero.cta1": "Explore products", "hero.cta2": "See how it works",
      "hero.m1": "hours of battery", "hero.m2": "spatial sound", "hero.m3": "international warranty",
      "hero.scroll": "Scroll",
      "ba.before": "Candlestick",
      "ba.after": "Bookmap",
      "ba.hint": "Drag to compare",
      "ba.drag": "Drag the divider to compare the images",
      "ba.group": "Bookmap vs candlestick comparison",
      "ba.altBefore": "Candlestick chart with price candles",
      "ba.altAfter": "Bookmap chart with liquidity heatmap",
      "products.eyebrow": "Signature products", "products.h1a": "Built for ", "products.h1b": "tomorrow",
      "products.lead": "Three products, three distinct experiences. Each with details you won't notice at first glance.",
      "products.consult": "Get expert advice",
      "p1.name": "Nebula X1", "p2.name": "Pulse S2", "p3.name": "Aura L1",
      "p1.desc": "Spatial headset with 360° sound and adaptive noise cancellation.",
      "p2.desc": "Smartwatch with real-time health sensors and an always-on display.",
      "p3.desc": "Ambient lamp with 16 million colors, synced to music and sound.",
      "features.eyebrow": "Why Next View", "features.h1a": "Details that ", "features.h1b": "make the difference",
      "features.lead": "From hardware engineering to software that grows with you every day.",
      "f1.h": "Sound that surrounds you", "f1.p": "Dual drivers and spatial algorithms create a 3D soundstage — as if you're at the center of the music.",
      "f2.h": "It learns, you adapt", "f2.p": "The device adapts to your usage patterns and optimizes settings automatically.",
      "f3.h": "24 real hours", "f3.p": "A 10-minute quick charge gives you 5 hours of music.",
      "f4.h": "Forged from tomorrow", "f4.p": "Seamless matte aluminum, resistant to scratches.",
      "f5.h": "Everything talks", "f5.p": "One app for all your devices. Automated scenes for home, work and travel.",
      "show.eyebrow": "Beyond expectations", "show.h1a": "Everything in ", "show.h1b": "one glance",
      "show.lead": "Three layers of technology that together create one complete experience.",
      "s1.h": "Precision hardware", "s1.p": "Components down to 0.1 mm, assembled with high precision.",
      "s2.h": "Intelligent software", "s2.p": "Learning algorithms that sync with your rhythm.",
      "s3.h": "Enduring design", "s3.p": "One design language, from the box to the app.",
      "n1.label": "satisfied customers nationwide", "n2.label": "satisfaction with build quality",
      "n3.label": "hassle-free replacement warranty", "n4.label": "cities with delivery coverage",
      "rev.eyebrow": "Customer voices", "rev.h1a": "They ", "rev.h1b": "experienced it",
      "r1.p": "The headset's sound is truly immersive. Even on the train it feels like a studio. Build quality is outstanding.",
      "r1.where": "Tehran · Nebula X1 owner",
      "r2.p": "The Pulse watch's sensor accuracy amazed me. The app is smooth and gets better every day.",
      "r2.where": "Shiraz · Pulse S2 owner",
      "r3.p": "Aura L1 completely transformed my room. Syncing with music feels like a real light show.",
      "r3.where": "Isfahan · Aura L1 owner",
      "cta.eyebrow": "Ready?", "cta.h1a": "Take the ", "cta.h1b": "next step", "cta.h1c": " now",
      "cta.lead": "Experience our products firsthand, or talk to our team to find the perfect fit for you.",
      "cta.cta1": "View products", "cta.cta2": "Contact us",
      "footer.lead": "Devices for a generation that doesn't wait for the future — it builds it.",
      "footer.col1": "Navigate", "footer.col2": "Support", "footer.col3": "Social",
      "footer.warranty": "Warranty", "footer.shipping": "Shipping & returns", "footer.faq": "FAQ",
      "footer.insta": "Instagram", "footer.telegram": "Telegram", "footer.youtube": "YouTube",
      "footer.rights": "All rights reserved.",
      "currency": "IRR",
      "cart.title": "Cart", "cart.close": "Close", "cart.empty": "Your cart is empty.",
      "cart.total": "Total", "cart.checkout": "Checkout", "cart.remove": "Remove",
      "cart.alertEmpty": "Please add a product to your cart first.",
      "cart.alertDone": "Your order is placed! (This is a demo.)"
    }
  };

  const htmlDir = document.documentElement;
  let current = "fa";

  function apply(lang) {
    if (!DICT[lang]) lang = "fa";
    current = lang;
    htmlDir.lang = lang;
    htmlDir.dir = lang === "fa" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const val = DICT[lang][el.dataset.i18n];
      if (val === undefined) return;
      if (el.hasAttribute("content")) el.setAttribute("content", val);
      else if (el.tagName === "IMG") el.setAttribute("alt", val);
      else el.textContent = val;
    });
    // Accessible names that must follow the language too
    document.querySelectorAll("[data-i18n-aria]").forEach(el => {
      const val = DICT[lang][el.dataset.i18nAria];
      if (val !== undefined) el.setAttribute("aria-label", val);
    });
    document.title = DICT[lang]["meta.title"];

    // Update dynamic UI strings that live in JS
    if (window.__i18nHook) window.__i18nHook(lang, DICT[lang]);

    const btn = document.getElementById("langSwitch");
    if (btn) btn.textContent = lang === "fa" ? "EN" : "فا";
    try { localStorage.setItem("nv-lang", lang); } catch (e) { /* storage disabled */ }
    document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang } }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    let saved = "fa";
    try { saved = localStorage.getItem("nv-lang") || "fa"; } catch (e) { /* noop */ }
    apply(saved);
    const btn = document.getElementById("langSwitch");
    if (btn) btn.addEventListener("click", () => apply(current === "fa" ? "en" : "fa"));
  });

  window.I18N = { apply, dict: DICT, get lang() { return current; } };
})();
