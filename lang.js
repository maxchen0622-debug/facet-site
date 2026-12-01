// Picks Chinese or English: ?lang=en|zh, then the saved choice, then the browser language.
(function () {
  var root = document.documentElement;
  var param = new URLSearchParams(location.search).get("lang");
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var browser = (navigator.language || "").toLowerCase().indexOf("zh") === 0 ? "zh" : "en";
  var lang = param === "en" || param === "zh" ? param : saved || browser;

  function apply(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l === "zh" ? "zh-Hans" : "en");
    var t = root.getAttribute("data-title-" + l);
    if (t) document.title = t;
  }
  apply(lang);

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.querySelector(".lang-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      lang = lang === "zh" ? "en" : "zh";
      try { localStorage.setItem("lang", lang); } catch (e) {}
      apply(lang);
    });
  });
})();
