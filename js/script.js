/* ==========================================================================
   NURDIAN — Portfolio interactions
   Vanilla JS only. No dependencies.
   ========================================================================== */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     1. Mobile navigation
     ------------------------------------------------------------------ */
  var navToggle = document.getElementById("nav-toggle");
  var navMenu = document.getElementById("nav-menu");

  function closeMenu() {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  navToggle.addEventListener("click", function () {
    var isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the mobile menu after choosing a destination.
  navMenu.addEventListener("click", function (event) {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 860) closeMenu();
  });

  /* ------------------------------------------------------------------
     2. Header state on scroll
     ------------------------------------------------------------------ */
  var header = document.querySelector(".site-header");

  function syncHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();

  /* ------------------------------------------------------------------
     3. Scroll-reveal (Intersection Observer)
     ------------------------------------------------------------------ */
  var revealables = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    // Stagger siblings (skills, projects, timeline items) subtly.
    document.querySelectorAll(".skills-grid .reveal, .projects-grid .reveal").forEach(function (el, i) {
      el.style.setProperty("--d", String(i % 4));
    });

    revealables.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: show everything immediately.
    revealables.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ------------------------------------------------------------------
     4. Active navigation link while scrolling
     ------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  function setActiveLink() {
    var probe = window.scrollY + window.innerHeight * 0.35;
    var activeId = sections[0] ? sections[0].id : "";

    sections.forEach(function (section) {
      if (section.offsetTop <= probe) activeId = section.id;
    });

    // Near the bottom of the page the last section is the current one.
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
      activeId = sections[sections.length - 1].id;
    }

    navLinks.forEach(function (link) {
      var isMatch = link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

  /* ------------------------------------------------------------------
     5. Image fallbacks — graceful placeholders instead of broken icons
     Usage: <img src="assets/images/profile.jpg" data-fallback="…/profile.svg">
     Drop the real .jpg/.png into assets/images/ and it is used automatically.
     ------------------------------------------------------------------ */
  document.querySelectorAll("img[data-fallback]").forEach(function (img) {
    img.addEventListener("error", function handleImageError() {
      img.removeEventListener("error", handleImageError);
      img.src = img.getAttribute("data-fallback");
      img.classList.add("is-placeholder-media");
    });
  });

  /* ------------------------------------------------------------------
     6. Placeholder links — never navigate anywhere until a real URL exists
     ------------------------------------------------------------------ */
  document.querySelectorAll("a[data-placeholder]").forEach(function (link) {
    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", function (event) {
      event.preventDefault();
    });
  });

  /* ------------------------------------------------------------------
     6.5 Certificate lightbox
     Buttons with data-lightbox open an accessible overlay. Without JS the
     underlying link still opens the image in a new tab (target="_blank").
     ------------------------------------------------------------------ */
  var lightbox = document.getElementById("certificate-lightbox");
  var lightboxImg = document.getElementById("lightbox-image");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lightboxCloseBtn = document.getElementById("lightbox-close");
  var lastFocused = null;

  function openLightbox(href, caption, alt) {
    lastFocused = document.activeElement;
    lightboxImg.src = href;
    lightboxImg.alt = alt || caption || "Certificate preview";
    lightboxCaption.textContent = caption || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  if (lightbox && lightboxImg && lightboxCloseBtn) {
    document.querySelectorAll("a[data-lightbox]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        openLightbox(
          link.getAttribute("href"),
          link.getAttribute("data-caption") || "",
          link.getAttribute("data-alt") || ""
        );
      });
    });

    lightboxCloseBtn.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }

  /* ------------------------------------------------------------------
     7. Dynamic copyright year
     ------------------------------------------------------------------ */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
