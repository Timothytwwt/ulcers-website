/* Ulcer Education – Interactions */
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => [...ctx.querySelectorAll(sel)];

// Mobile nav
const mobileBtn = $('.mobile-toggle');
if (mobileBtn){
  mobileBtn.addEventListener('click', ()=>{
    const list = $('nav ul');
    list.classList.toggle('open');
  });
}

// Theme toggle
const themeBtn = $('#themeToggle');
if (themeBtn){
  themeBtn.addEventListener('click', ()=>{
    const root = document.documentElement;
    root.classList.toggle('light');
    const mode = root.classList.contains('light') ? 'light' : 'dark';
    localStorage.setItem('theme', mode);
  });
  // init
  const saved = localStorage.getItem('theme');
  if(saved === 'light'){
    document.documentElement.classList.add('light');
  }
}

// Accordions
$$('.accordion .item').forEach(item=>{
  const head = $('.head', item);
  const body = $('.body', item);
  head.addEventListener('click', ()=>{
    const open = item.classList.toggle('open');
    body.style.maxHeight = open ? body.scrollHeight + 'px' : '0px';
  });
});

// Reading time + article search (articles.html)
function estimateReadingTime(text){
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words/220));
  return `${minutes} min read`;
}

$$('[data-reading-time]').forEach(el=>{
  el.textContent = estimateReadingTime(el.getAttribute('data-reading-time'));
});

const searchInput = $('#articleSearch');
if (searchInput){
  const cards = $$('.article-card');
  searchInput.addEventListener('input', ()=>{
    const q = searchInput.value.trim().toLowerCase();
    cards.forEach(card=>{
      const hay = card.innerText.toLowerCase();
      card.classList.toggle('hidden', !hay.includes(q));
    });
  });
}

// Smooth anchor scroll
$$('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const id = a.getAttribute('href');
    const t = $(id);
    if(t){
      e.preventDefault();
      t.scrollIntoView({behavior:'smooth', block:'start'});
      history.pushState({}, '', id);
    }
  });
});

// Utility to stamp current year
const yearEl = $('#year');
if (yearEl){ yearEl.textContent = new Date().getFullYear(); }

// Timoz amazing slide show

// Scroll Animations
const animatedItems = document.querySelectorAll(
  ".card, .team-card, .activity-card, .event-card, img"
);

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.2 }
);

animatedItems.forEach(item => {
  item.style.opacity = 0;
  item.style.transform = "translateY(40px)";
  item.style.transition = "0.6s ease";
  observer.observe(item);
});

const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const dotsContainer = document.querySelector(".dots");

let index = 0;
let interval;


/* Create dots */
slides.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => {
    index = i;
    showSlide();
    resetAutoSlide();
  });
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function showSlide() {
  slides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  slides[index].classList.add("active");
  dots[index].classList.add("active");
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide();
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide();
}

next.addEventListener("click", () => {
  nextSlide();
  resetAutoSlide();
});

prev.addEventListener("click", () => {
  prevSlide();
  resetAutoSlide();
});

/* Auto slide */
function startAutoSlide() {
  interval = setInterval(nextSlide, 5000); // 5 seconds
}

function resetAutoSlide() {
  clearInterval(interval);
  startAutoSlide();
}

/* Pause on hover */
const slider = document.getElementById("slider");
slider.addEventListener("mouseenter", () => clearInterval(interval));
slider.addEventListener("mouseleave", startAutoSlide);

startAutoSlide();