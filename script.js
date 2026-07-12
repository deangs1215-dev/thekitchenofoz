const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
  header.toggleAttribute("data-scrolled", window.scrollY > 20);
});

const reviewCards = [...document.querySelectorAll(".review-card")];
const reviewDots = [...document.querySelectorAll(".review-dot")];
let activeReview = 0;

function showReview(index) {
  activeReview = index;
  reviewCards.forEach((card, cardIndex) => {
    card.classList.toggle("is-active", cardIndex === activeReview);
  });
  reviewDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === activeReview);
  });
}

reviewDots.forEach((dot, index) => {
  dot.addEventListener("click", () => showReview(index));
});

if (reviewCards.length > 1) {
  window.setInterval(() => {
    showReview((activeReview + 1) % reviewCards.length);
  }, 5500);
}
