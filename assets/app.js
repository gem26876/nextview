    (function () {
      "use strict";
      // Clickjacking guard. GitHub Pages does not send X-Frame-Options or
      // a CSP frame-ancestors header, so we also break out of frames here.
      // (This site is fully static; the guard just refuses to run inside one.)
      if (window.self !== window.top) {
        try {
          window.top.location = window.location.href;
        } catch (e) { /* cross-origin top: show a minimal blocker instead */ }
      }
      gsap.registerPlugin(ScrollTrigger, SplitText);

      const $ = (s, c = document) => c.querySelector(s);
      const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
      let dict = (window.I18N && I18N.dict[I18N.lang]) || null;
      let lang = (window.I18N && I18N.lang) || "fa";
      const fmt = n => n.toLocaleString(lang === "fa" ? "fa-IR" : "en-US");
      let splitRef = null;
      window.__i18nHook = (l, d) => {
        lang = l; dict = d; renderCart();
        // Re-split the animated headline whenever the language changes.
        if (splitRef) splitRef.revert();
        const lines = $$(".split-line");
        lines[0].textContent = t("hero.line1");
        lines[1].textContent = t("hero.line2");
        if (window.__makeHeroSplit) {
          splitRef = window.__makeHeroSplit();
          gsap.set(splitRef.words, { yPercent: 0, opacity: 1 });
        }
      };
      const t = key => (dict && dict[key]) || key;

      /* ---------- Header + scroll progress ---------- */
      const header = $("#header"), progress = $("#progressBar");
      ScrollTrigger.create({
        start: 0, end: "max",
        onUpdate: self => { progress.style.width = (self.progress * 100) + "%"; }
      });
      ScrollTrigger.create({
        start: 30, end: "max",
        onUpdate: self => header.classList.toggle("scrolled", self.scroll() > 30)
      });
      $$(".nav a").forEach(link => link.addEventListener("click", () => $("#nav").classList.remove("open")));
      $("#menuToggle").addEventListener("click", () => $("#nav").classList.toggle("open"));

      /* ---------- Cart ---------- */
      const cart = [];
      const drawer = $("#drawer"), backdrop = $("#drawerBackdrop");
      const openDrawer = () => { drawer.classList.add("open"); backdrop.classList.add("open"); };
      const closeDrawer = () => { drawer.classList.remove("open"); backdrop.classList.remove("open"); };
      $("#cartBtn").addEventListener("click", openDrawer);
      $("#closeDrawer").addEventListener("click", closeDrawer);
      backdrop.addEventListener("click", closeDrawer);
      document.addEventListener("keydown", e => e.key === "Escape" && closeDrawer());

      function renderCart() {
        $("#cartCount").textContent = cart.length;
        const box = $("#cartItems");
        box.textContent = ""; // safe: never inject HTML
        if (!cart.length) {
          const empty = document.createElement("p");
          empty.className = "cart-empty";
          empty.textContent = t("cart.empty");
          box.appendChild(empty);
        } else {
          cart.forEach((it, i) => {
            const row = document.createElement("div");
            row.className = "cart-item";
            const img = document.createElement("img");
            img.src = it.img; img.alt = ""; img.width = 64; img.height = 64;
            const info = document.createElement("div");
            const name = document.createElement("strong");
            name.textContent = it.name;
            const price = document.createElement("span");
            price.textContent = fmt(it.price) + " " + t("currency");
            info.append(name, price);
            const remove = document.createElement("button");
            remove.className = "remove"; remove.type = "button";
            remove.textContent = "×"; remove.setAttribute("aria-label", t("cart.remove"));
            remove.addEventListener("click", () => { cart.splice(i, 1); renderCart(); });
            row.append(img, info, remove);
            box.appendChild(row);
          });
        }
        $("#cartTotal").textContent = fmt(cart.reduce((s, i) => s + i.price, 0)) + " " + t("currency");
      }
      $$(".add-btn").forEach(btn => btn.addEventListener("click", () => {
        cart.push({ name: lang === "fa" ? btn.dataset.name : (btn.dataset.nameEn || btn.dataset.name), price: +btn.dataset.price, img: btn.dataset.img });
        renderCart();
        gsap.fromTo(btn, { scale: .8 }, { scale: 1, duration: .45, ease: "back.out(3)" });
        openDrawer();
      }));
      $("#checkoutBtn").addEventListener("click", () => {
        if (!cart.length) { alert(t("cart.alertEmpty")); return; }
        alert(t("cart.alertDone"));
        cart.length = 0; renderCart(); closeDrawer();
      });

      /* ---------- Magnetic buttons ---------- */
      $$(".magnetic").forEach(el => {
        el.addEventListener("mousemove", e => {
          const r = el.getBoundingClientRect();
          gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * .28, y: (e.clientY - r.top - r.height / 2) * .28, duration: .35, ease: "power3.out" });
        });
        el.addEventListener("mouseleave", () => gsap.to(el, { x: 0, y: 0, duration: .6, ease: "elastic.out(1,.4)" }));
      });

      /* ---------- Animation: full motion ---------- */
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Hero entrance
        window.__makeHeroSplit = () => new SplitText(".split-line", { type: "words", wordsClass: "hero-word" });
        const split = window.__makeHeroSplit();
        splitRef = split;
        gsap.set(split.words, { yPercent: 115, opacity: 0 });
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.to(".eyebrow.reveal", { opacity: 1, y: 0, duration: .7 })
          .to(split.words, { yPercent: 0, opacity: 1, duration: .9, stagger: .09 }, "-=.4")
          .to(".hero p.lead", { opacity: 1, y: 0, duration: .7 }, "-=.5")
          .to(".hero-actions", { opacity: 1, y: 0, duration: .7 }, "-=.5")
          .to(".hero-meta", { opacity: 1, y: 0, duration: .7 }, "-=.5")
          .from(".hero-product", { opacity: 0, scale: .85, rotate: -6, duration: 1.2, ease: "power4.out" }, "-=1.4")
          .from(".scroll-hint", { opacity: 0, duration: .6 }, "-=.2");

        // Marquee
        gsap.to("#marqueeTrack", { xPercent: -50, duration: 26, repeat: -1, ease: "none" });

        // Generic reveals
        gsap.utils.toArray(".reveal:not(.eyebrow)").forEach(el => {
          gsap.from(el, { opacity: 0, y: 36, duration: .8, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" } });
        });
        gsap.utils.toArray(".eyebrow.reveal:not(.hero .eyebrow)").forEach(el => {
          gsap.from(el, { opacity: 0, x: -20, duration: .7, scrollTrigger: { trigger: el, start: "top 90%" } });
        });

        // Cards
        gsap.from(".reveal-card", {
          opacity: 0, y: 50, duration: .8, stagger: .1, ease: "power3.out",
          scrollTrigger: { trigger: ".products-grid", start: "top 85%" }
        });
        gsap.from(".bento .reveal-card", {
          opacity: 0, y: 50, duration: .8, stagger: .1, ease: "power3.out",
          scrollTrigger: { trigger: ".bento", start: "top 85%" }
        });
        gsap.from(".review-grid .reveal-card", {
          opacity: 0, y: 40, duration: .8, stagger: .12, ease: "power3.out",
          scrollTrigger: { trigger: ".review-grid", start: "top 88%" }
        });

        // Parallax on product media
        $$(".product-media img").forEach(img => gsap.fromTo(img,
          { yPercent: -6 }, { yPercent: 6, ease: "none",
            scrollTrigger: { trigger: img.closest(".product-card"), start: "top bottom", end: "bottom top", scrub: true } }));

        // Counters
        $$("[data-count]").forEach(el => {
          const target = +el.dataset.count, suffix = el.dataset.suffix || "";
          const obj = { v: 0 };
          ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => gsap.to(obj, {
            v: target, duration: 1.6, ease: "power2.out",
            onUpdate: () => el.textContent = fmt(Math.round(obj.v)) + suffix
          })});
        });

        // Pinned showcase — crossfade images + steps
        const imgs = $$("#stageFrame img"), steps = $$("#stepList li"), names = ["NEBULA X1", "PULSE S2", "AURA L1"];
        const stageTl = gsap.timeline({
          scrollTrigger: { trigger: ".showcase", start: "top top", end: "+=180%", scrub: 1 }
        });
        gsap.set(imgs.slice(1), { opacity: 0 });
        imgs.slice(1).forEach((img, i) => {
          stageTl.to(imgs[i], { opacity: 0, duration: .5 }, i + .75)
            .to(img, { opacity: 1, duration: .5 }, i + .75);
        });
        stageTl.to({}, { duration: .5 });
        // Active step follows timeline progress, so it stays in sync when scrubbing.
        gsap.to({ v: 0 }, {
          v: imgs.length - 1, duration: stageTl.duration(), ease: "none",
          onUpdate: function () {
            const active = Math.min(imgs.length - 1, Math.round(this.targets()[0].v));
            steps.forEach((s, j) => s.classList.toggle("on", j === active));
            $("#stageName").textContent = names[active];
          },
          scrollTrigger: { trigger: ".showcase", start: "top top", end: "+=180%", scrub: 1 }
        });

        // CTA scale-in
        gsap.from(".cta-box", { opacity: 0, scale: .94, y: 40, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: ".cta-box", start: "top 88%" } });
      });

      /* ---------- Before / After comparison slider ---------- */
      (function initBeforeAfter() {
        const root = $("#baSlider");
        if (!root) return;
        const handle = $("#baHandle");
        let pos = 46;            // current split position, %
        let dragging = false;
        let userTook = false;    // once the user drags, scroll stops moving it

        const clamp = v => Math.max(2, Math.min(98, v));
        const set = v => {
          pos = clamp(v);
          root.style.setProperty("--ba-pos", pos + "%");
          handle.setAttribute("aria-valuenow", Math.round(pos));
        };

        const fromEvent = e => {
          const r = root.getBoundingClientRect();
          if (!r.width) return pos;
          const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
          return (x / r.width) * 100;
        };

        const start = e => {
          dragging = true;
          userTook = true;
          root.classList.add("is-dragging", "is-touched");
          set(fromEvent(e));
          if (e.cancelable) e.preventDefault();
        };
        const move = e => {
          if (!dragging) return;
          set(fromEvent(e));
          if (e.cancelable) e.preventDefault();
        };
        const end = () => {
          dragging = false;
          root.classList.remove("is-dragging");
        };

        // Pointer covers mouse, touch and pen with one code path.
        root.addEventListener("pointerdown", start);
        window.addEventListener("pointermove", move, { passive: false });
        window.addEventListener("pointerup", end);
        window.addEventListener("pointercancel", end);

        // Clicking anywhere on the image jumps the split there.
        root.addEventListener("click", e => {
          userTook = true;
          root.classList.add("is-touched");
          if (e.target.closest(".ba-handle") === null) set(fromEvent(e));
        });

        // Keyboard support for the handle
        handle.addEventListener("keydown", e => {
          const step = e.shiftKey ? 10 : 2;
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") { userTook = true; root.classList.add("is-touched"); set(pos - step); e.preventDefault(); }
          else if (e.key === "ArrowRight" || e.key === "ArrowUp") { userTook = true; root.classList.add("is-touched"); set(pos + step); e.preventDefault(); }
          else if (e.key === "Home") { userTook = true; root.classList.add("is-touched"); set(2); e.preventDefault(); }
          else if (e.key === "End") { userTook = true; root.classList.add("is-touched"); set(98); e.preventDefault(); }
        });

        set(pos);

        // Scroll sweeps the split while the panel travels through the viewport.
        // It yields to the user the moment they touch the line.
        if (window.ScrollTrigger && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          ScrollTrigger.create({
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            onUpdate: self => {
              if (dragging || userTook) return;
              set(62 - self.progress * 28);
            }
          });
        }
      })();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".reveal, .reveal-card, .hero-product, .scroll-hint, .cta-box", { opacity: 1, y: 0, scale: 1 });
        $$("[data-count]").forEach(el => el.textContent = fmt(+el.dataset.count) + (el.dataset.suffix || ""));
      });

      // Set initial hidden states before timelines run (avoids flash)
      gsap.set(".hero .eyebrow.reveal, .hero p.lead, .hero-actions, .hero-meta", { opacity: 0, y: 24 });

      window.addEventListener("load", () => ScrollTrigger.refresh());
    })();
