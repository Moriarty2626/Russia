(function () {
  'use strict';

  // Tab switching
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.panel');
  const cards = document.querySelectorAll('[data-goto]');

  function activateTab(id) {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === id));
    panels.forEach(p => p.classList.toggle('active', p.id === id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => activateTab(tab.dataset.tab));
  });

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const target = card.dataset.goto;
      if (target) activateTab(target);
    });
  });

  // Soft source protection
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('keydown', e => {
    if (
      e.key === 'F12' ||
      (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
      (e.ctrlKey && e.key === 'u') ||
      (e.metaKey && e.altKey && e.key === 'i')
    ) {
      e.preventDefault();
    }
  });

  // Disable text selection on sensitive areas (optional polish)
  document.querySelectorAll('pre, code').forEach(el => {
    el.addEventListener('copy', e => {
      // Allow copy of code examples for studying
    });
  });
})();
