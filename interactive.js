const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const portrait = document.querySelector('.hero-art');
let lastBurst = -Infinity;

function showerPetals(x, y) {
  if (motionPreference.matches || !Element.prototype.animate) return;
  const now = performance.now();
  if (now - lastBurst < 350 || document.querySelectorAll('.interactive-petal').length >= 36) return;
  lastBurst = now;
  for (let i = 0; i < 18; i++) {
    const petal = document.createElement('span');
    petal.className = 'interactive-petal';
    petal.setAttribute('aria-hidden', 'true');
    petal.style.left = `${x}px`;
    petal.style.top = `${y}px`;
    petal.style.backgroundColor = ['#a15db6', '#c48fd3', '#e0b7e5'][i % 3];
    document.body.appendChild(petal);
    const angle = i / 18 * Math.PI * 2;
    const distance = 60 + Math.random() * 130;
    const animation = petal.animate([
      {transform: 'translate(-50%, -50%) scale(.4) rotate(0deg)', opacity: 0},
      {opacity: .85, offset: .15},
      {transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance + 100}px) scale(1) rotate(${180 + i * 25}deg)`, opacity: 0}
    ], {duration: 1400 + i * 30, easing: 'cubic-bezier(.15,.65,.3,1)'});
    animation.onfinish = animation.oncancel = () => petal.remove();
  }
}

document.querySelector('.hero .button').addEventListener('click', () => {
  showerPetals(innerWidth / 2, innerHeight * .35);
});

portrait.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || motionPreference.matches) return;
  const bounds = portrait.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - .5;
  const y = (event.clientY - bounds.top) / bounds.height - .5;
  portrait.style.transform = `perspective(1200px) rotateX(${-y * 3}deg) rotateY(${x * 4}deg)`;
});
function resetPortrait() { portrait.style.transform = ''; }
portrait.addEventListener('pointerleave', resetPortrait);
motionPreference.addEventListener('change', () => {
  resetPortrait();
  if (motionPreference.matches) document.querySelectorAll('.interactive-petal').forEach(petal => {
    petal.getAnimations().forEach(animation => animation.cancel());
    petal.remove();
  });
});
