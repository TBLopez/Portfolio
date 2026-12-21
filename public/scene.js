(() => {
  const cover = document.querySelector('.cover');
  if (!cover) return;
  const motion = window.matchMedia('(min-width: 801px) and (prefers-reduced-motion: no-preference)');
  let queued = false;
  function update() {
    queued = false;
    if (!motion.matches) return;
    const distance = cover.offsetHeight - window.innerHeight;
    const progress = Math.max(0, Math.min(1, -cover.getBoundingClientRect().top / Math.max(1, distance)));
    cover.style.setProperty('--lift', `${-100 * progress}%`);
    cover.style.setProperty('--hand-x', `${12 * progress}%`);
    cover.style.setProperty('--hand-y', `${-8 * progress}%`);
  }
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  function configure() {
    document.documentElement.classList.toggle('has-motion', motion.matches);
    if (!motion.matches) { cover.style.removeProperty('--lift'); cover.style.removeProperty('--hand-x'); cover.style.removeProperty('--hand-y'); }
    schedule();
  }
  motion.addEventListener('change', configure);
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  configure();
})();
