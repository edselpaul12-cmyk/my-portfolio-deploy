"use client";

import { useEffect } from "react";

// Same behavior as the old main.js, wrapped so React can start and clean it up.
export default function Interactions() {
  useEffect(() => {
    const ac = new AbortController();
    const on = (el, type, fn, opts) =>
      el.addEventListener(type, fn, { ...opts, signal: ac.signal });
    const cleanups = [];

    const root = document.documentElement;
    const themeBtn = document.getElementById("theme");
    const menuBtn = document.getElementById("menu");
    const nav = document.getElementById("nav");

    /* Theme */
    function paintTheme() {
      const dark = root.getAttribute("data-theme") === "dark";
      themeBtn.textContent = dark ? "\u2600" : "\u263E";
      themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      const m = document.querySelector('meta[name="theme-color"]');
      if (m) m.setAttribute("content", dark ? "#0f0f0f" : "#fafafa");
    }
    on(themeBtn, "click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      paintTheme();
    });
    paintTheme();

    /* Mobile menu */
    function setMenu(open) {
      nav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.innerHTML = open ? "&#10005;" : "&#9776;";
    }
    on(menuBtn, "click", () => setMenu(!nav.classList.contains("open")));
    on(nav, "click", (e) => { if (e.target.tagName === "A") setMenu(false); });
    on(document, "keydown", (e) => { if (e.key === "Escape") setMenu(false); });
    on(window, "resize", () => { if (window.innerWidth > 720) setMenu(false); });

    /* Highlight the current section in the nav */
    const links = nav.querySelectorAll("a");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              links.forEach((a) =>
                a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id)
              );
            }
          });
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
      cleanups.push(() => io.disconnect());
    }

    /* Scroll progress bar */
    const bar = document.getElementById("progress");
    let ticking = false;
    function updateProgress() {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? Math.min(window.scrollY / h, 1) : 0) + ")";
      ticking = false;
    }
    on(window, "scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(updateProgress); }
    }, { passive: true });
    updateProgress();

    /* Copy email */
    const toast = document.getElementById("toast");
    function say(msg) {
      toast.textContent = msg;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 1800);
    }
    on(document.getElementById("copy"), "click", () => {
      const email = "edselpaul12@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => say("Email copied"), () => say(email));
      } else {
        say(email);
      }
    });

    /* Full-size project preview */
    const viewer = document.getElementById("viewer");
    const big = viewer.querySelector("img");
    document.querySelectorAll(".shot").forEach((b) => {
      on(b, "click", () => {
        const img = b.querySelector("img");
        if (!viewer.showModal) { window.open(img.src); return; }
        big.src = img.src;
        big.alt = img.alt;
        viewer.showModal();
      });
    });
    on(viewer, "click", (e) => { if (e.target !== big) viewer.close(); });
    on(viewer.querySelector("button"), "click", () => viewer.close());

    /* Spotlight that follows the mouse on cards */
    document.querySelectorAll(".card").forEach((c) => {
      on(c, "pointermove", (e) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", e.clientX - r.left + "px");
        c.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });

    /* Fade sections in while scrolling */
    if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const seen = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) { en.target.classList.add("in"); seen.unobserve(en.target); }
          });
        },
        { threshold: 0.1 }
      );
      const els = document.querySelectorAll(
        "main h2, .intro, .card, .facts, .timeline li, .contact-list li"
      );
      els.forEach((el, i) => {
        el.style.setProperty("--d", (i % 3) * 0.1 + "s");
        el.classList.add("reveal");
        seen.observe(el);
      });
      cleanups.push(() => {
        seen.disconnect();
        els.forEach((el) => el.classList.remove("reveal", "in"));
      });
    }

    document.getElementById("year").textContent = new Date().getFullYear();

    return () => {
      ac.abort();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
