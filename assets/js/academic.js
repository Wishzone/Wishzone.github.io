(() => {
  const root = document.documentElement;
  const preference = matchMedia("(prefers-color-scheme: dark)");
  let theme;
  try {
    theme = localStorage.getItem("theme");
  } catch {
    // The system preference still applies when storage is unavailable.
  }

  function setTheme() {
    if (theme === "light" || theme === "dark") root.dataset.theme = theme;
    return theme === "dark" || (!root.dataset.theme && preference.matches);
  }

  setTheme();

  function enableImagePreview() {
    const dialog = document.querySelector(".image-preview");
    if (typeof dialog?.showModal !== "function") return;

    const image = dialog.querySelector(".image-preview-media").appendChild(new Image());
    const original = dialog.querySelector(".image-preview-original");
    const navWrap = dialog.querySelector(".image-preview-nav");
    const prevBtn = dialog.querySelector("[data-preview-prev]");
    const nextBtn = dialog.querySelector("[data-preview-next]");
    const counter = dialog.querySelector(".image-preview-counter");
    const captionWrap = dialog.querySelector(".image-preview-caption");
    const titleEl = dialog.querySelector(".image-preview-title");
    const descEl = dialog.querySelector(".image-preview-desc");
    image.decoding = "async";

    let opener = null;
    let gallery = [];
    let currentIndex = 0;

    function extractMeta(link) {
      const fig = link.closest("figure");
      const title = link.dataset.previewTitle || fig?.querySelector("figcaption strong")?.textContent?.trim() || "";
      const caption = link.dataset.previewCaption || fig?.querySelector("figcaption span")?.textContent?.trim() || "";
      const alt = fig?.querySelector("img")?.alt || title || "";
      return { href: link.href, title, caption, alt };
    }

    function collectGallery(link) {
      const container = link.closest(".development-photos, .timing-research-figures, .research-photo-grid, .implementation-media");
      if (!container) return [extractMeta(link)];
      const seen = new Set();
      const items = [];
      for (const anchor of container.querySelectorAll("a[data-image-preview]")) {
        if (seen.has(anchor.href)) continue;
        seen.add(anchor.href);
        items.push(extractMeta(anchor));
      }
      return items.length ? items : [extractMeta(link)];
    }

    function renderSlide(index) {
      currentIndex = Math.max(0, Math.min(index, gallery.length - 1));
      const item = gallery[currentIndex];
      image.src = item.href;
      image.alt = item.alt;
      original.href = item.href;

      const hasMulti = gallery.length > 1;
      navWrap.hidden = !hasMulti;
      if (hasMulti) {
        counter.textContent = `${currentIndex + 1} / ${gallery.length}`;
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === gallery.length - 1;
      }

      const hasCaption = Boolean(item.title || item.caption);
      captionWrap.hidden = !hasCaption;
      titleEl.textContent = item.title;
      descEl.textContent = item.caption;
    }

    document.addEventListener("click", event => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest("a[data-image-preview]");
      if (!link || dialog.open) return;

      event.preventDefault();
      opener = link;
      gallery = collectGallery(link);
      const startIndex = Math.max(0, gallery.findIndex(item => item.href === link.href));
      renderSlide(startIndex);
      dialog.showModal();
    });

    prevBtn?.addEventListener("click", () => renderSlide(currentIndex - 1));
    nextBtn?.addEventListener("click", () => renderSlide(currentIndex + 1));

    dialog.addEventListener("keydown", event => {
      if (gallery.length <= 1) return;
      if (event.key === "ArrowLeft" && currentIndex > 0) {
        event.preventDefault();
        renderSlide(currentIndex - 1);
      } else if (event.key === "ArrowRight" && currentIndex < gallery.length - 1) {
        event.preventDefault();
        renderSlide(currentIndex + 1);
      }
    });

    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", () => {
      image.removeAttribute("src");
      gallery = [];
      opener?.focus({ preventScroll: true });
      opener = null;
    });
  }

  function enableCopyButtons() {
    document.addEventListener("click", async event => {
      const btn = event.target.closest("[data-copy-text]");
      if (!btn) return;
      const text = btn.dataset.copyText || "";
      if (!text) return;

      let copied = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          copied = true;
        }
      } catch {
        copied = false;
      }
      if (!copied) {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        area.remove();
      }
      if (!copied) return;

      if (!btn.dataset.originalLabel) btn.dataset.originalLabel = btn.textContent;
      clearTimeout(btn._copyTimer);
      btn.textContent = btn.dataset.copiedLabel || "Copied";
      btn.classList.add("is-copied");
      btn._copyTimer = setTimeout(() => {
        btn.textContent = btn.dataset.originalLabel;
        btn.classList.remove("is-copied");
      }, 2000);
    });
  }

  function enableSectionSpy(sectionLinks) {
    if (!sectionLinks.length || typeof IntersectionObserver !== "function") return;
    const entries = sectionLinks
      .map(link => ({ link, target: document.getElementById(link.hash.slice(1)) }))
      .filter(item => item.target);
    if (!entries.length) return;

    const visible = new Set();
    const observer = new IntersectionObserver(list => {
      for (const item of list) {
        if (item.isIntersecting) visible.add(item.target.id);
        else visible.delete(item.target.id);
      }
      if (!visible.size) return;
      const active = entries.find(item => visible.has(item.target.id));
      if (!active) return;
      for (const item of entries) {
        if (item === active) item.link.setAttribute("aria-current", "location");
        else item.link.removeAttribute("aria-current");
      }
    }, { rootMargin: "-18% 0px -65% 0px" });

    for (const item of entries) observer.observe(item.target);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    const header = document.querySelector(".site-header");
    const sectionNav = document.querySelector(".section-nav");
    const backToTop = document.querySelector(".back-to-top");
    const sectionLinks = [...document.querySelectorAll(".section-nav a")];
    const inPageNavLinks = [...document.querySelectorAll(".site-nav a")]
      .filter(link => link.hash && link.pathname === location.pathname);
    const languageLinks = [...document.querySelectorAll(".language-switch a")];

    function renderTheme() {
      button.setAttribute("aria-pressed", String(setTheme()));
    }

    function measureHeader() {
      root.style.setProperty("--header-offset", header.offsetHeight + "px");
      root.style.setProperty("--section-nav-offset", (sectionNav ? sectionNav.offsetHeight : 0) + "px");
    }

    function updateScrollUI() {
      const y = window.scrollY || document.documentElement.scrollTop;
      header.classList.toggle("is-scrolled", y > 8);
      if (backToTop) backToTop.hidden = y < 560;
    }

    function updateLocation() {
      const hash = location.hash;
      const target = document.getElementById(hash.slice(1));
      const sharedSection = target?.hasAttribute("data-language-anchor") || sectionLinks.some(link => link.hash === hash);

      for (const link of languageLinks) link.hash = sharedSection ? hash : "";
      for (const link of [...sectionLinks, ...inPageNavLinks]) {
        if (link.hash === hash) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }

    button.hidden = false;
    button.addEventListener("click", () => {
      theme = button.getAttribute("aria-pressed") === "true" ? "light" : "dark";
      try {
        localStorage.setItem("theme", theme);
      } catch {
        // The control still applies the theme to the current document.
      }
      renderTheme();
    });

    backToTop?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    preference.addEventListener("change", renderTheme);
    window.addEventListener("hashchange", updateLocation);
    window.addEventListener("pageshow", updateLocation);
    window.addEventListener("scroll", updateScrollUI, { passive: true });
    renderTheme();
    measureHeader();
    const resizeObserver = new ResizeObserver(measureHeader);
    resizeObserver.observe(header);
    if (sectionNav) resizeObserver.observe(sectionNav);
    updateLocation();
    updateScrollUI();
    enableSectionSpy(sectionLinks);
    enableImagePreview();
    enableCopyButtons();
  });
})();
