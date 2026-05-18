// Generate twinkling stars
const starsContainer = document.getElementById('stars');
const starCount = 120;

for (let i = 0; i < starCount; i++) {
  const star = document.createElement('div');
  star.classList.add('star');
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.setProperty('--duration', `${2 + Math.random() * 4}s`);
  star.style.setProperty('--brightness', `${0.3 + Math.random() * 0.7}`);
  star.style.animationDelay = `${Math.random() * 5}s`;
  starsContainer.appendChild(star);
}

// Toast notification on CTA click
const ctaBtn = document.querySelector('.cta-btn');
const toast = document.getElementById('toast');
let toastTimer;

ctaBtn.addEventListener('click', () => {
  clearTimeout(toastTimer);
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
});