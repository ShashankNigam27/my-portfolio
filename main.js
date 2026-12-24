// Small enhancements only: the page works and reads fine without this file.
(() => {
  const root = document.documentElement;
  const systemCalm = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---- Motion toggle (remembers the choice; starts paused if the system asks for reduced motion) ----
  const toggle = document.querySelector('[data-motion-toggle]');
  const label = document.querySelector('[data-motion-label]');
  let stored = null;
  try { stored = localStorage.getItem('calm'); } catch { /* storage blocked */ }
  const setCalm = (calm, save) => {
    root.classList.toggle('calm', calm);
    toggle.setAttribute('aria-pressed', String(calm));
    label.textContent = calm ? 'Play motion' : 'Pause motion';
    if (save) { try { localStorage.setItem('calm', calm ? '1' : '0'); } catch { /* ignore */ } }
  };
  setCalm(stored ? stored === '1' : systemCalm.matches, false);
  toggle.addEventListener('click', () => setCalm(!root.classList.contains('calm'), true));
  const calm = () => root.classList.contains('calm') || systemCalm.matches;

  // ---- Reveal on scroll ----
  const targets = document.querySelectorAll('.reveal, .scorecard');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      }
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    targets.forEach((t) => io.observe(t));
  } else {
    targets.forEach((t) => t.classList.add('is-visible'));
  }

  // ---- Bracket buddy: eyes follow the pointer, poke for a fact ----
  const buddy = document.querySelector('[data-buddy]');
  const pupils = buddy.querySelector('.buddy__pupils');
  const say = document.querySelector('[data-buddy-say]');
  let frame = 0;
  window.addEventListener('pointermove', (ev) => {
    if (calm() || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const r = buddy.getBoundingClientRect();
      const dx = ev.clientX - (r.left + r.width / 2);
      const dy = ev.clientY - (r.top + r.height * 0.45);
      const len = Math.hypot(dx, dy) || 1;
      const k = Math.min(len / 200, 1) * 6;
      pupils.style.transform = `translate(${(dx / len) * k}px, ${(dy / len) * k}px)`;
    });
  }, { passive: true });

  const lines = [
    'I rank résumés AND tell you why.',
    '700+ problems solved. Still counting.',
    'Hacksagon 2026 finalist. Not bad, right?',
    'Top rank at Code Coalescence, too.',
    'Fun fact: Shashank speaks Japanese too.',
    '232 tests in SmartHire. I sleep well.',
    'Interning at Tribling Solutions right now!',
    'FlashDeal: 1,000 buyers, 50 units, 0 oversold.',
    '100 résumés scored in 18.2 seconds. Zoom.',
  ];
  let i = -1;
  buddy.addEventListener('click', () => {
    i = (i + 1) % lines.length;
    say.textContent = lines[i];
    buddy.classList.remove('is-poked');
    void buddy.offsetWidth; // restart the jiggle
    buddy.classList.add('is-poked');
  });

  // ---- Footer year ----
  const y = document.querySelector('[data-year]');
  if (y) y.textContent = String(new Date().getFullYear());
})();
