// Navigasi mobile dan dropdown pada layar kecil
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".has-dropdown > a").forEach(link => {
  link.addEventListener("click", event => {
    if (window.innerWidth <= 700) {
      event.preventDefault();
      link.parentElement.classList.toggle("open");
    }
  });
});

document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    if (!link.parentElement.classList.contains("has-dropdown")) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});

// Hero carousel
const slides = [...document.querySelectorAll(".hero-slide")];
const dots = [...document.querySelectorAll("#slideDots button")];
const slideNumber = document.querySelector(".hero-index strong");
let currentSlide = 0;
let slideTimer;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
  slideNumber.textContent = String(currentSlide + 1).padStart(2, "0");
}

function restartTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => showSlide(currentSlide + 1), 6000);
}

document.querySelector("#prevSlide").addEventListener("click", () => {
  showSlide(currentSlide - 1);
  restartTimer();
});
document.querySelector("#nextSlide").addEventListener("click", () => {
  showSlide(currentSlide + 1);
  restartTimer();
});
dots.forEach((dot, i) => dot.addEventListener("click", () => {
  showSlide(i);
  restartTimer();
}));
restartTimer();

// Animasi angka statistik saat masuk ke layar
const counters = document.querySelectorAll(".stat-number");
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const element = entry.target;
    const target = Number(element.dataset.count);
    const duration = 1300;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(target * eased).toLocaleString("id-ID");
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
    counterObserver.unobserve(element);
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// Tahun otomatis
document.querySelector("#year").textContent = new Date().getFullYear();
