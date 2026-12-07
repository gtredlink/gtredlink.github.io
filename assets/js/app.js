/* gtredlink · FM-1 Lab · page behaviour (no dependencies). */
(function () {
  "use strict";

  var I18N = window.SITE_I18N || { fr: {}, en: {} };
  var root = document.documentElement;
  var langBtn = document.getElementById("langBtn");

  /* ---------------------------------------------------------------- i18n */
  function t(lang, key) {
    var table = I18N[lang] || {};
    if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
    return (I18N.fr && I18N.fr[key]) || "";
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el && value) el.setAttribute("content", value);
  }

  function applyLang(lang, persist) {
    if (lang !== "en") lang = "fr";
    root.dataset.lang = lang;
    root.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(lang, el.getAttribute("data-i18n"));
      if (value) el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var value = t(lang, el.getAttribute("data-i18n-html"));
      if (value) el.innerHTML = value;
    });

    document.title = t(lang, "meta.title");
    setMeta('meta[name="description"]', t(lang, "meta.description"));
    setMeta('meta[property="og:title"]', t(lang, "meta.ogTitle"));
    setMeta('meta[property="og:description"]', t(lang, "meta.ogDesc"));
    setMeta('meta[property="og:locale"]', lang === "en" ? "en_US" : "fr_FR");
    setMeta('meta[name="twitter:title"]', t(lang, "meta.twTitle"));
    setMeta('meta[name="twitter:description"]', t(lang, "meta.twDesc"));

    if (langBtn) {
      langBtn.textContent = lang === "fr" ? "EN" : "FR";
      langBtn.setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
      langBtn.setAttribute("title", lang === "fr" ? "Switch to English" : "Passer en français");
    }

    if (persist) {
      try { localStorage.setItem("gtredlink.lang", lang); } catch (e) { /* private mode */ }
    }
  }

  applyLang(root.dataset.lang === "fr" ? "fr" : "en");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      applyLang(root.dataset.lang === "fr" ? "en" : "fr", true);
    });
  }

  /* ---------------------------------------------------------------- reveal on scroll */
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------------------------------------------------------------- active section in nav */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".mainnav a[href^='#']"));
  var sectionIds = navLinks.map(function (a) { return a.getAttribute("href").slice(1); });
  var sections = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + entry.target.id;
          a.classList.toggle("is-active", on);
          if (on) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    sections.forEach(function (s) { navIo.observe(s); });
  }

  /* ---------------------------------------------------------------- lightbox */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxClose = document.getElementById("lightboxClose");
  var lastShot = null;

  function openLightbox(button) {
    if (!lightbox || !lightbox.showModal) return;
    lastShot = button;
    var img = button.querySelector("img");
    lightboxImg.src = button.getAttribute("data-full");
    lightboxImg.alt = img ? img.alt : "";
    lightboxCaption.textContent = button.getAttribute("data-caption") || "";
    lightbox.showModal();
  }

  document.querySelectorAll(".shot").forEach(function (button) {
    button.addEventListener("click", function () { openLightbox(button); });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", function () { lightbox.close(); });
  }
  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("close", function () {
      if (lastShot) lastShot.focus();
    });
  }

  /* ---------------------------------------------------------------- simulator */
  var frame = document.getElementById("simFrame");
  var poster = document.getElementById("simPoster");
  var posterImg = document.getElementById("simPosterImg");
  var launchBtn = document.getElementById("simLaunch");
  var reloadBtn = document.getElementById("simReload");
  var fullLink = document.getElementById("simFull");
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".sim-tab"));
  var currentFw = "sillage";
  var launched = false;

  function firmwareLabel(fw) {
    return fw === "redoutable" ? "Redoutable" : "Sillage";
  }

  function embedUrl(fw) {
    return fw === "redoutable" ? "sim/?fw=redoutable&embed=1&latency=playback" : "sillage-demo/?embed=1";
  }

  function setFirmware(fw, reload) {
    currentFw = fw === "redoutable" ? "redoutable" : "sillage";
    var stage = document.getElementById("simStage");
    if (stage) stage.dataset.fw = currentFw;
    tabs.forEach(function (tab) {
      var on = tab.getAttribute("data-fw") === currentFw;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
    });
    var active = tabs.filter(function (t) { return t.getAttribute("data-fw") === currentFw; })[0];
    if (active && posterImg) {
      posterImg.src = active.getAttribute("data-poster");
      posterImg.alt = "Aperçu du firmware " + firmwareLabel(currentFw);
    }
    if (fullLink) fullLink.href = currentFw === "redoutable" ? "sim/?fw=redoutable&latency=playback" : "sillage-demo/";
    if (frame) frame.title = currentFw === "redoutable" ? "Redoutable FM-1 simulator" : "Sillage native demo";
    if (reload && launched) launchSim();
  }

  function launchSim() {
    if (!frame || !poster) return;
    poster.hidden = false;
    poster.classList.add("is-loading");
    if (launchBtn) launchBtn.disabled = true;
    frame.hidden = true;

    var showFrame = function () {
      poster.hidden = true;
      poster.classList.remove("is-loading");
      frame.hidden = false;
      if (launchBtn) launchBtn.disabled = false;
      launched = true;
    };

    frame.onload = showFrame;
    frame.src = embedUrl(currentFw);
    /* The iframe's load event fires for the HTML page; the wasm keeps loading
       behind the emulator's own Start button. This fallback only guards
       against a cached page that never fires the event. */
    window.setTimeout(function () {
      if (frame.getAttribute("src") === embedUrl(currentFw) && frame.hidden) showFrame();
    }, 5000);
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var fw = tab.getAttribute("data-fw");
      if (fw === currentFw) return;
      setFirmware(fw, true);
    });
  });

  if (launchBtn) launchBtn.addEventListener("click", launchSim);
  if (reloadBtn) {
    reloadBtn.addEventListener("click", function () {
      if (launched) launchSim();
      else launchSim();
    });
  }

  setFirmware("sillage", false);

  /* ---------------------------------------------------------------- year */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
