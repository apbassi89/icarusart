// Icarus Art — small progressive enhancements, no dependencies.

(function () {
  // Mobile navigation toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Old tabbed pages linked to sections as ?go=N; send those to the matching anchor.
  var go = new URLSearchParams(location.search).get("go");
  var goMap = document.body.getAttribute("data-go-map");
  if (go && goMap && !location.hash) {
    var target = JSON.parse(goMap)[go];
    if (target) location.replace(location.pathname + "#" + target);
  }

  // Long testimonials start folded, with a "Read more" toggle
  Array.prototype.forEach.call(document.querySelectorAll(".quote-card.is-long"), function (card) {
    var more = document.createElement("button");
    more.type = "button";
    more.className = "quote-more";
    more.textContent = "Read more";
    more.setAttribute("aria-expanded", "false");
    card.classList.add("clamped");
    card.querySelector("blockquote").appendChild(more);
    more.addEventListener("click", function () {
      var open = card.classList.toggle("clamped") === false;
      more.textContent = open ? "Show less" : "Read more";
      more.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  // Gallery lightbox
  var grid = document.querySelector(".gallery-grid");
  var dialog = document.querySelector(".lightbox");
  if (!grid || !dialog || typeof dialog.showModal !== "function") return;

  var items = Array.prototype.slice.call(grid.querySelectorAll(".gallery-item"));
  var img = dialog.querySelector("img");
  var cap = dialog.querySelector("figcaption");
  var current = 0;

  function show(i) {
    current = (i + items.length) % items.length;
    var item = items[current];
    var btn = item.querySelector("button");
    img.src = btn.getAttribute("data-full");
    img.alt = btn.querySelector("img").alt;
    var title = item.querySelector(".title").textContent;
    var artist = item.querySelector(".artist");
    var site = item.querySelector(".site");
    cap.innerHTML = "";
    var t = document.createElement("strong");
    t.textContent = title;
    cap.appendChild(t);
    if (artist) {
      var a = document.createElement("span");
      a.className = "artist";
      a.textContent = " — " + artist.textContent;
      cap.appendChild(a);
    }
    if (site) {
      cap.appendChild(document.createTextNode(" · "));
      var link = site.cloneNode(true);
      cap.appendChild(link);
    }
  }

  items.forEach(function (item, i) {
    item.querySelector("button").addEventListener("click", function () {
      show(i);
      dialog.showModal();
    });
  });

  // Artwork shown on a testimonial card opens that piece in the lightbox
  Array.prototype.forEach.call(document.querySelectorAll(".quote-art[data-piece]"), function (btn) {
    btn.addEventListener("click", function () {
      var slug = btn.getAttribute("data-piece");
      var i = items.findIndex(function (item) { return item.getAttribute("data-slug") === slug; });
      if (i < 0) return;
      show(i);
      dialog.showModal();
    });
  });

  dialog.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
  dialog.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });
  dialog.querySelector(".lb-close").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
})();
