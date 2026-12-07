(function () {
  "use strict";

  const themeToggle = document.querySelector(".theme-toggle");
  if (themeToggle) {
    const root = document.documentElement;
    themeToggle.setAttribute("aria-pressed", String(root.getAttribute("data-theme") === "dark"));
    themeToggle.addEventListener("click", () => {
      const dark = root.getAttribute("data-theme") !== "dark";
      const theme = dark ? "dark" : "light";
      root.setAttribute("data-theme", theme);
      themeToggle.setAttribute("aria-pressed", String(dark));
      try { window.localStorage.setItem("vommi-theme", theme); } catch (error) { /* Storage may be unavailable. */ }
    });
  }

  const sideMenu = document.getElementById("side-menu");
  const hero = document.querySelector(".hero");
  if (sideMenu && hero && "IntersectionObserver" in window) {
    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        sideMenu.hidden = entry.isIntersecting;
      });
    }, { threshold: 0.08 });
    heroObserver.observe(hero);

    const sectionLinks = Array.from(sideMenu.querySelectorAll("a[href^='#']"));
    const sections = sectionLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const link = sideMenu.querySelector(`a[href="#${entry.target.id}"]`);
        if (link && entry.isIntersecting) {
          sectionLinks.forEach((item) => item.classList.remove("is-active"));
          link.classList.add("is-active");
        }
      });
    }, { rootMargin: "-22% 0px -62% 0px", threshold: 0 });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  const videos = document.querySelectorAll("[data-lazy-video]");
  const loadVideo = (video) => {
    video.querySelectorAll("source[data-src]").forEach((source) => {
      source.src = source.dataset.src;
      source.removeAttribute("data-src");
    });
    video.load();
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          loadVideo(entry.target);
          currentObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "300px 0px" });
    videos.forEach((video) => observer.observe(video));
  } else {
    videos.forEach(loadVideo);
  }

  const copyButton = document.getElementById("copy-bibtex");
  const copyStatus = document.getElementById("copy-status");
  const bibtex = document.getElementById("bibtex-code");
  if (copyButton && copyStatus && bibtex) {
    copyButton.addEventListener("click", async () => {
      const text = bibtex.innerText;
      try {
        await navigator.clipboard.writeText(text);
        copyStatus.textContent = "Copied";
      } catch (error) {
        copyStatus.textContent = "Select and copy the citation manually";
      }
      window.setTimeout(() => { copyStatus.textContent = ""; }, 2600);
    });
  }
}());
