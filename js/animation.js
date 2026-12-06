// Керує активністю анімації, щоб вона працювала лише у видимій зоні
const animatedVisual = document.querySelector('.hero-visual');
if (animatedVisual && 'IntersectionObserver' in window) {
  const animationObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => animatedVisual.classList.toggle('is-active', entry.isIntersecting));
  }, { threshold: 0.15 });
  animationObserver.observe(animatedVisual);
} else {
  animatedVisual?.classList.add('is-active');
}
