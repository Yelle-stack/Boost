// ---------- éléments ----------
const navTrigger = document.querySelector("#navTrigger");
const nav = document.querySelector("#nav");
const navCloseBtn = document.querySelector("#navCloseBtn");
const header = document.querySelector("#header");

// ---------- menu mobile ----------
navTrigger.addEventListener("click", () => nav.classList.toggle("is-open"));
navCloseBtn.addEventListener("click", () => nav.classList.remove("is-open"));

// ferme le menu après un clic sur un lien
document.querySelectorAll(".nav__link").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("is-open"));
});

// ---------- header au scroll ----------
const toggleHeader = () => {
  header.classList.toggle("is-active", window.scrollY > 50);
};
window.addEventListener("scroll", toggleHeader);
toggleHeader();

// ---------- swiper ----------
if (typeof Swiper !== "undefined") {
  new Swiper(".swiper", {
    loop: true,
    slidesPerView: 3,
    spaceBetween: 30,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      320: { slidesPerView: 1 },
      768: { slidesPerView: 2, spaceBetween: 20 },
      1024: { slidesPerView: 3, spaceBetween: 30 },
    },
  });
}

// ---------- faq ----------
document.querySelectorAll(".faq__item").forEach((item) => {
  const question = item.querySelector(".faq__item-question");
  question.addEventListener("click", () => {
    const isOpen = item.classList.toggle("is-open");
    question.setAttribute("aria-expanded", isOpen);
  });
});

// ---------- formulaire de contact ----------
const form = document.querySelector("#contactForm");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type='submit']");
    btn.disabled = true;
    btn.textContent = "Sending...";
    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      btn.textContent = "Message sent ✓";
      form.reset();
    } catch {
      btn.textContent = "Error, try again";
      btn.disabled = false;
    }
  });
}

// ---------- scroll reveal ----------
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typeof ScrollReveal !== "undefined" && !reduceMotion) {
  const sr = ScrollReveal({
    origin: "bottom",
    distance: "40px",
    duration: 1000,
    delay: 150,
    reset: false,
  });

  const revealFromTop = { origin: "top" };
  const revealWithInterval = { distance: "60px", interval: 100 };
  const revealFromLeft = { distance: "80px", origin: "left" };
  const revealFromRight = { distance: "80px", origin: "right" };

  // banner
  sr.reveal(".banner__text", revealFromTop);
  sr.reveal(".banner__image");

  // brands
  sr.reveal(".brands__title");
  sr.reveal(".brands__img", revealWithInterval);

  // benefits
  sr.reveal(".benefits__title");
  sr.reveal(".benefit__text", revealFromLeft);
  sr.reveal(".benefit__img", revealFromRight);
  sr.reveal(".benefit--2 .benefit__img", revealFromLeft);
  sr.reveal(".benefit--2 .benefit__text", revealFromRight);

  // testimonials
  sr.reveal(".testimonials__container", { distance: "80px" });

  // services
  sr.reveal(".services__title, .services__item", revealWithInterval);

  // faq
  sr.reveal(".faq__img", { distance: "80px", origin: "top" });
  sr.reveal(".faq__title, .faq__item", revealWithInterval);

  // contact
  sr.reveal(".contact__form-wrapper");
  sr.reveal(".contact__img", revealFromTop);

    // stats + cta
  sr.reveal(".stats__item", revealWithInterval);
  sr.reveal(".cta__container");

  // footer
  sr.reveal(".footer");
}

// ---------- bouton retour en haut ----------
const toTop = document.querySelector("#toTop");
window.addEventListener("scroll", () => {
  toTop.classList.toggle("is-visible", window.scrollY > 600);
});
toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});