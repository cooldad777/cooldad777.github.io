(() => {
  const get = id => document.getElementById(id);
  const ids = ['employees', 'hours', 'rate', 'spend', 'reduction'];
  if (!ids.every(id => get(id))) return;
  const money = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits:0});
  const decimal = new Intl.NumberFormat('en-US');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let displayed, frame;
  function draw([hours, capacity, savings]) {
    displayed = [hours, capacity, savings];
    const total = capacity + savings;
    get('capacity-hours').textContent = decimal.format(Math.round(hours)) + ' hours/year';
    get('capacity-value').textContent = money.format(capacity);
    get('savings-value').textContent = money.format(savings);
    get('total-value').textContent = money.format(total);
    get('capacity-bar').style.width = (total ? capacity / total * 100 : 0) + '%';
    get('savings-bar').style.width = (total ? savings / total * 100 : 0) + '%';
  }
  function update(animate) {
    const values = ids.map(id => Number(get(id).value));
    const [people, hours, rate, spend, reduction] = values;
    ids.forEach((id, i) => {
      const label = i === 2 || i === 3 ? money.format(values[i]) : decimal.format(values[i]) + (i === 4 ? '%' : '');
      get(id + '-out').textContent = label;
      get(id).setAttribute('aria-valuetext', label);
    });
    const time = people * hours * 48;
    const next = [time, time * rate, spend * 12 * reduction / 100];
    cancelAnimationFrame(frame);
    if (reduced.matches || !animate || !displayed || document.hidden) return draw(next);
    const start = performance.now(), previous = displayed.slice();
    function tick(now) {
      const t = Math.min(1, Math.max(0, (now - start) / 180));
      draw(previous.map((v,i) => v + (next[i]-v)*(1-(1-t)**3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  ids.forEach(id => {
    get(id).addEventListener('input', () => update(true));
    get(id).addEventListener('change', () => {
      update(false);
      const status = get('value-announcement');
      if (status) status.textContent = 'Illustrative annual value ' + get('total-value').textContent + ', including ' + get('savings-value').textContent + ' in potential AI bill savings.';
    });
  });
  reduced.addEventListener('change', () => update(false));
  document.addEventListener('visibilitychange', () => update(false));
  update(false);
})();
