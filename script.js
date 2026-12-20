// Menampilkan teks (text.js), detail usaha (business.js), produk (products.js), tombol ID / EN dan peta.
// Renders the text, business details, products, the ID / EN switch and the map.
// Biasanya file ini tidak perlu diubah. You normally do not need to edit this file.

(function () {
  var lang = "id";
  try { lang = localStorage.getItem("lang") || "id"; } catch (e) {}
  if (!TEXT[lang]) lang = "id";

  function t(key) { return TEXT[lang][key] || key; }

  function wa(msg) {
    return "https://wa.me/" + BUSINESS.whatsapp + (msg ? "?text=" + encodeURIComponent(msg) : "");
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function rupiah(n) {
    return "Rp " + new Intl.NumberFormat("id-ID").format(n);
  }

  function card(p, tagKey) {
    var c = el("article", "card");

    var art = el("div", "art");
    if (p.image) {
      var img = el("img");
      img.src = p.image;
      img.alt = (p.alt && (p.alt[lang] || p.alt.id)) || p.name;
      img.loading = "lazy";
      // Foto tidak ditemukan: kembali ke kotak warna. Photo missing: fall back to the colour tile.
      img.onerror = function () { img.remove(); art.classList.remove("has-img"); };
      art.classList.add("has-img");
      art.appendChild(img);
    }
    art.appendChild(el("span", "", t(tagKey)));
    c.appendChild(art);

    c.appendChild(el("h4", "", p.name));
    var desc = p.desc && (p.desc[lang] || p.desc.id);
    if (desc) c.appendChild(el("p", "", desc));

    var meta = el("div", "meta");
    var hasPrice = typeof p.price === "number";
    meta.appendChild(el("span", hasPrice ? "price" : "price ask", hasPrice ? rupiah(p.price) : t("askPrice")));
    var order = el("a", "btn btn-solid btn-sm", t("order"));
    order.href = wa(t("waOrder") + p.name);
    order.target = "_blank";
    order.rel = "noopener";
    order.setAttribute("aria-label", t("order") + " " + p.name);
    meta.appendChild(order);
    c.appendChild(meta);

    return c;
  }

  // Peta Google hanya dimuat setelah pengunjung menekan tombol.
  // The Google map loads only after the visitor presses the button.
  function mapSrc() {
    return "https://www.google.com/maps?q=" + encodeURIComponent(BUSINESS.address) + "&output=embed";
  }

  function render() {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-t]").forEach(function (n) {
      n.textContent = t(n.dataset.t);
    });
    document.querySelectorAll("a[data-wa]").forEach(function (a) {
      a.href = wa(t("waHello"));
    });
    document.querySelectorAll("[data-map-link]").forEach(function (a) {
      a.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(BUSINESS.address);
    });
    document.querySelectorAll("[data-biz]").forEach(function (n) {
      var v = BUSINESS[n.dataset.biz];
      var row = n.closest("[data-biz-row]");
      if (row) row.hidden = !v;
      if (v) {
        n.textContent = v;
        if (n.dataset.biz === "email") n.href = "mailto:" + v;
      }
    });
    document.querySelectorAll(".biz").forEach(function (box) {
      box.hidden = !box.querySelector("[data-biz-row]:not([hidden])");
    });
    var frame = document.querySelector(".map iframe");
    if (frame) frame.title = t("mapTitle");

    if (typeof PRODUCTS !== "undefined") {
      var tags = { desserts: "tagDessert", frozen: "tagFrozen" };
      Object.keys(PRODUCTS).forEach(function (key) {
        var box = document.querySelector('[data-list="' + key + '"]');
        if (!box) return;
        box.textContent = "";
        PRODUCTS[key].forEach(function (p) { box.appendChild(card(p, tags[key])); });
      });
    }

    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
      b.setAttribute("aria-label", t(b.dataset.lang === "id" ? "langId" : "langEn"));
    });
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (e) {}
      render();
    });
  });

  var showMap = document.querySelector("[data-show-map]");
  if (showMap) {
    showMap.addEventListener("click", function () {
      var box = showMap.closest(".map");
      var f = el("iframe");
      f.src = mapSrc();
      f.title = t("mapTitle");
      f.referrerPolicy = "no-referrer-when-downgrade";
      box.textContent = "";
      box.classList.add("loaded");
      box.appendChild(f);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
