const weddingTime = new Date('2027-02-07T11:45:00+05:30').getTime();
function remaining(now) {
  const seconds = Math.max(0, Math.floor((weddingTime - now) / 1000));
  return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
}
function tick() {
  remaining(Date.now()).forEach((value, index) => {
    const digit = document.getElementById(['days', 'hours', 'minutes', 'seconds'][index]);
    const next = String(value).padStart(2, '0');
    if (digit.textContent !== next) {
      digit.textContent = next;
      if (digit.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        digit.animate([{opacity: .4, transform: 'translateY(5px)'}, {opacity: 1, transform: 'translateY(0)'}], {duration: 350, easing: 'ease-out'});
      }
    }
  });
  if (Date.now() >= weddingTime) document.getElementById('countdown-label').textContent = 'Celebrating our beautiful beginning';
}
tick(); setInterval(tick, 1000);
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
      });
    }, {threshold: .12});
    document.querySelectorAll('.welcome, .families > div, .section-heading, .events article, .venue-art, .venue-copy, .closing, .countdown-section, footer, .creator-credit').forEach(element => {
      element.classList.add('reveal'); observer.observe(element);
    });
  }
}
document.getElementById('share').addEventListener('click', async () => {
  const status = document.getElementById('share-status');
  try {
    if (navigator.share) await navigator.share({title: 'Abhinand & Soubaghya · Wedding Invitation', text: 'Join us on 7 February 2027.', url: location.href});
    else { await navigator.clipboard.writeText(location.href); status.textContent = 'Invitation link copied'; }
  } catch (error) { if (error.name !== 'AbortError') status.textContent = 'Copy the invitation link from your address bar to share.'; }
  setTimeout(() => { status.textContent = ''; }, 5000);
});
