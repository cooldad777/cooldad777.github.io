(() => {
  const controls = [...document.querySelectorAll('[data-stage]')];
  const panels = [...document.querySelectorAll('.loop-panel')];
  const marker = document.getElementById('loop-marker');
  const path = document.getElementById('cycle-track');
  const length = path.getTotalLength();
  const positions = [0,.19,.4,.6,.81];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let offset = 0, frame;
  function place(value) {
    offset = value;
    const point = path.getPointAtLength(((value % 1 + 1) % 1) * length);
    marker.setAttribute('cx', point.x);
    marker.setAttribute('cy', point.y);
  }
  function select(index, animate) {
    controls.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    panels.forEach((panel, i) => { panel.hidden = i !== index; });
    cancelAnimationFrame(frame);
    const from = offset;
    const distance = (positions[index] - from % 1 + 1) % 1;
    if (!animate || reduced.matches || distance < .001) return place(positions[index]);
    const start = performance.now();
    function move(now) {
      const t = Math.min(1, Math.max(0, (now - start) / 480));
      place(from + distance * (1 - (1-t)**2));
      if (t < 1) frame = requestAnimationFrame(move);
    }
    frame = requestAnimationFrame(move);
  }
  controls.forEach((button, i) => button.addEventListener('click', () => select(i, true)));
  document.documentElement.classList.add('loop-ready');
  select(0,false);
})();
