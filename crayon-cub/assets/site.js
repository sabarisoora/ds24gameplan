(function () {
  var P = window.DS24_PRODUCTS || {}, S = window.SITE_INFO || {};
  var q = new URLSearchParams(location.search), keep = ["aff", "cam", "campaignkey"];
  document.querySelectorAll("[data-buy]").forEach(function (a) {
    var id = P[a.getAttribute("data-buy")];
    if (!id) return;
    var extra = keep.filter(function (k) { return q.get(k); }).map(function (k) { return k + "=" + encodeURIComponent(q.get(k)); });
    a.href = "https://www.digistore24.com/product/" + encodeURIComponent(id) + (extra.length ? "?" + extra.join("&") : "");
  });
  if (S.email) document.querySelectorAll("[data-email]").forEach(function (e) { e.textContent = S.email; e.href = "mailto:" + S.email; });
  if (S.owner) document.querySelectorAll("[data-owner]").forEach(function (e) { e.textContent = S.owner; });
  document.querySelectorAll("[data-redir]").forEach(function (c) {
    var id = P[c.getAttribute("data-redir")];
    if (id) c.textContent = "https://www.digistore24.com/redir/" + id + "/YOUR_DS24_ID/";
  });
  document.querySelectorAll("[data-page]").forEach(function (a) { a.textContent = new URL(a.getAttribute("href"), location.href).href; });
  document.querySelectorAll(".copy").forEach(function (b) {
    b.addEventListener("click", function () {
      var box = b.closest(".swipe"), text = "Subject: " + box.querySelector("b").innerText + "\n\n" + box.querySelector("pre").innerText;
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy"; }, 1500); });
    });
  });
  var st = document.querySelector(".sticky"), hero = document.querySelector(".hero");
  if (st && hero && "IntersectionObserver" in window) new IntersectionObserver(function (e) { st.classList.toggle("on", !e[0].isIntersecting); }).observe(hero);
})();
