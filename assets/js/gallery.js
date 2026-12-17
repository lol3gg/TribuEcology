(function () {
  const root = document.querySelector("[data-gallery]");
  if (!root) return;

  const grid = root.querySelector("[data-gallery-grid]");
  const tabs = root.querySelectorAll("[data-gallery-tab]");
  const lightbox = document.getElementById("gallery-lightbox");
  const lbImg = lightbox?.querySelector("[data-lb-img]");
  const lbTitle = lightbox?.querySelector("[data-lb-title]");
  const lbCounter = lightbox?.querySelector("[data-lb-counter]");
  const lbPrev = lightbox?.querySelector("[data-lb-prev]");
  const lbNext = lightbox?.querySelector("[data-lb-next]");
  const lbVideo = lightbox?.querySelector("[data-lb-video]");
  const lbDownload = lightbox?.querySelector("[data-lb-download]");

  let data = { categories: [] };
  let activeCategory = null;
  let currentSlides = [];
  let slideIndex = 0;

  const directoryBase = (() => {
    if (root.dataset.galleryBase) {
      return new URL(root.dataset.galleryBase, window.location.href).href;
    }
    const u = new URL(window.location.href);
    if (!u.pathname.endsWith("/")) {
      const slash = u.pathname.lastIndexOf("/");
      const hasFile = u.pathname.lastIndexOf(".") > slash;
      u.pathname = hasFile ? u.pathname.slice(0, slash + 1) : `${u.pathname}/`;
    }
    return u.href;
  })();

  const resolveUrl = (path) => {
    if (path.startsWith("http")) return path;
    return new URL(path, directoryBase).href;
  };

  function normalizeMedia(item) {
    const media = item.media?.length ? item.media : [{ type: "image", src: item.thumb }];
    return media.map((m) => {
      if (m.type === "video") {
        return { type: "video", src: resolveUrl(m.src), poster: resolveUrl(item.thumb) };
      }
      return { type: "image", src: resolveUrl(m.src) };
    });
  }

  function renderCategory(catId) {
    const cat = data.categories.find((c) => c.id === catId) || data.categories[0];
    if (!cat || !grid) return;
    activeCategory = cat.id;
    grid.innerHTML = "";

    cat.items.forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = "gallery-card";
      card.innerHTML = `
        <button type="button" class="gallery-card__btn" data-item-index="${idx}" aria-label="Apri: ${item.title}">
          <span class="gallery-card__media"><img src="${resolveUrl(item.thumb)}" alt="" loading="lazy" /></span>
          <span class="gallery-card__body">
            <span class="gallery-card__title">${item.title}</span>
            <span class="gallery-card__meta">${item.media?.some((m) => m.type === "video") ? "Video d'archivio" : "Galleria foto"}</span>
          </span>
        </button>`;
      grid.appendChild(card);
    });

    tabs.forEach((tab) => {
      tab.classList.toggle("is-active", tab.dataset.galleryTab === cat.id);
    });
  }

  function openLightbox(item) {
    if (!lightbox) return;
    currentSlides = normalizeMedia(item);
    slideIndex = 0;
    lbTitle.textContent = item.title;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    showSlide();
  }

  function showSlide() {
    const slide = currentSlides[slideIndex];
    if (!slide || !lbImg || !lbVideo) return;

    lbCounter.textContent = `${slideIndex + 1} / ${currentSlides.length}`;

    if (slide.type === "video") {
      lbVideo.hidden = true;
      lbImg.hidden = false;
      lbImg.src = slide.poster;
      lbImg.alt = `${lbTitle.textContent} — anteprima`;
      if (lbDownload) {
        lbDownload.href = slide.src;
        lbDownload.textContent = "Scarica video (FLV)";
        lbDownload.hidden = false;
      }
    } else {
      lbVideo.hidden = true;
      lbImg.hidden = false;
      lbImg.src = slide.src;
      lbImg.alt = lbTitle.textContent;
      if (lbDownload) lbDownload.hidden = true;
    }

    const multi = currentSlides.length > 1;
    if (lbPrev) lbPrev.hidden = !multi;
    if (lbNext) lbNext.hidden = !multi;
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lbVideo) {
      lbVideo.pause();
      lbVideo.removeAttribute("src");
    }
  }

  function step(delta) {
    if (!currentSlides.length) return;
    slideIndex = (slideIndex + delta + currentSlides.length) % currentSlides.length;
    showSlide();
  }

  fetch(resolveUrl("gallery-data.json"))
    .then((r) => r.json())
    .then((json) => {
      data = json;
      const hash = location.hash.replace("#", "");
      const fromHash = data.categories.find((c) => c.id === hash);
      const initial = fromHash?.id || data.categories[0]?.id;
      renderCategory(initial);
    })
    .catch(() => {
      if (grid) grid.innerHTML = "<p>Impossibile caricare la gallery.</p>";
    });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      renderCategory(tab.dataset.galleryTab);
      history.replaceState(null, "", `#${tab.dataset.galleryTab}`);
    });
  });

  grid?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-item-index]");
    if (!btn) return;
    const cat = data.categories.find((c) => c.id === activeCategory);
    const item = cat?.items[Number(btn.dataset.itemIndex)];
    if (item) openLightbox(item);
  });

  lightbox?.querySelector("[data-lb-close]")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  lbPrev?.addEventListener("click", () => step(-1));
  lbNext?.addEventListener("click", () => step(1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

})();