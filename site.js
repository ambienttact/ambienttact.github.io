(() => {
  const legacySections = new Set(['#demo', '#examples', '#results', '#research', '#evaluations']);
  if (legacySections.has(window.location.hash)) {
    window.location.replace(`/blip-live/${window.location.hash}`);
    return;
  }

  const track = document.querySelector('#model-track');
  const controls = document.querySelector('.model-controls');
  const [previous, next] = controls.querySelectorAll('button');
  const cards = [...track.querySelectorAll('.model-card')];
  const positionLabel = controls.querySelector('.model-position');
  const names = cards.map(card => card.querySelector('.card-title p').textContent);
  let active = 0;

  // An inactive card selects its model; only the centered card opens its project.
  const previews = cards.map((card, i) => {
    const preview = document.createElement('button');
    preview.type = 'button';
    preview.className = 'model-preview';
    preview.setAttribute('aria-label', 'Show ' + names[i]);
    preview.tabIndex = -1;
    preview.addEventListener('click', () => select(i));
    card.append(preview);
    return preview;
  });
  function select(index) {
    active = (index + cards.length) % cards.length;
    cards.forEach((card, i) => {
      const center = i === active;
      const right = i === (active + 1) % cards.length;
      card.dataset.position = center ? 'center' : right ? 'right' : 'left';
      card.querySelector('.card-link').inert = !center;
      previews[i].hidden = center;
    });
    positionLabel.textContent = names[active];
  }
  previous.addEventListener('click', () => select(active - 1));
  next.addEventListener('click', () => select(active + 1));
  track.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    track.focus({preventScroll: true});
    select(active + (event.key === 'ArrowRight' ? 1 : -1));
  });
  let touchStart;
  track.addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  track.addEventListener('touchcancel', () => { touchStart = null; });
  track.addEventListener('touchend', event => {
    if (!touchStart) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - touchStart.clientX;
    const dy = end.clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (event.cancelable) event.preventDefault();
    select(active + (dx < 0 ? 1 : -1));
  }, {passive: false});
  select(0);
  track.classList.add('is-ready');
  controls.hidden = false;

  const button = document.querySelector('[data-menu]');
  const nav = document.querySelector('[data-nav]');
  if (!button || !nav) return;

  const closeMenu = () => {
    nav.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
  };

  button.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
})();
