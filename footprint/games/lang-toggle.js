(function () {
  var KEY = "footprint-lang";

  function readLang() {
    try {
      var v = localStorage.getItem(KEY);
      if (v === "en" || v === "zh") return v;
    } catch (e) {}
    return "zh";
  }

  function writeLang(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  function fill(el, lang) {
    if (el.hasAttribute("data-zh-html") && el.hasAttribute("data-en-html")) {
      el.innerHTML = el.getAttribute(lang === "en" ? "data-en-html" : "data-zh-html") || "";
    } else if (el.hasAttribute("data-zh") && el.hasAttribute("data-en")) {
      var text = el.getAttribute(lang === "en" ? "data-en" : "data-zh");
      if (text !== null) el.textContent = text;
    }
    if (el.hasAttribute("data-alt-zh") && el.hasAttribute("data-alt-en")) {
      el.setAttribute("alt", el.getAttribute(lang === "en" ? "data-alt-en" : "data-alt-zh") || "");
    }
  }

  function apply(lang) {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    document.documentElement.setAttribute("data-lang", lang);
    if (document.body) document.body.setAttribute("data-lang", lang);

    var nodes = document.querySelectorAll("[data-zh], [data-zh-html], [data-alt-zh]");
    for (var i = 0; i < nodes.length; i++) fill(nodes[i], lang);

    var title = document.querySelector("title");
    if (title && title.hasAttribute("data-zh") && title.hasAttribute("data-en")) {
      document.title = title.getAttribute(lang === "en" ? "data-en" : "data-zh") || document.title;
    }

    var buttons = document.querySelectorAll(".lang-toggle");
    for (var j = 0; j < buttons.length; j++) {
      var btn = buttons[j];
      btn.textContent = lang === "zh" ? "EN" : "中文";
      btn.setAttribute("aria-label", lang === "zh" ? "Switch to English" : "切换到中文");
    }
  }

  function toggle() {
    var next = readLang() === "zh" ? "en" : "zh";
    writeLang(next);
    apply(next);
  }

  function init() {
    apply(readLang());
    var buttons = document.querySelectorAll(".lang-toggle");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", toggle);
    }
  }

  window.FootprintLang = { apply: apply, read: readLang, toggle: toggle };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
