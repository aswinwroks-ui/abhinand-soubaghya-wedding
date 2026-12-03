const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const portrait = document.querySelector('.hero-art');
portrait.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || motionPreference.matches) return;
  const bounds = portrait.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - .5;
  const y = (event.clientY - bounds.top) / bounds.height - .5;
  portrait.style.transform = `perspective(1200px) rotateX(${-y * 3}deg) rotateY(${x * 4}deg)`;
});
function resetPortrait() { portrait.style.transform = ''; }
portrait.addEventListener('pointerleave', resetPortrait);
motionPreference.addEventListener('change', resetPortrait);
