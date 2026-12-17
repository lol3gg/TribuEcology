(function () {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const mobileNav = document.querySelector(".nav-mobile");

  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileNav.classList.remove("is-open"));
    });
  }

  const hero = document.querySelector(".hero");
  if (!hero) return;

  const slides = hero.querySelectorAll(".hero__slide");
  const dots = hero.querySelectorAll(".hero__dot");
  const titleEl = hero.querySelector("[data-hero-title]");
  const textEl = hero.querySelector("[data-hero-text]");
  const data = hero.dataset.slides ? JSON.parse(hero.dataset.slides) : [];

  let index = 0;
  let timer;

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, j) => s.classList.toggle("is-active", j === index));
    dots.forEach((d, j) => d.classList.toggle("is-active", j === index));
    if (data[index] && titleEl) titleEl.textContent = data[index].title;
    if (data[index] && textEl) textEl.textContent = data[index].text;
  }

  function start() {
    clearInterval(timer);
    timer = setInterval(() => goTo(index + 1), 7000);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      goTo(i);
      start();
    });
  });

  goTo(0);
  start();
})();