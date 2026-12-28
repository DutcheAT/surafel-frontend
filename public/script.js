(() => {
  const nav = document.querySelector('#navigation');
  const toggle = document.querySelector('.menu-toggle');
  const closeMenu = () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); };
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    document.querySelectorAll('.filter').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('.project').forEach(project => {
      project.hidden = selected !== 'all' && project.dataset.category !== selected;
    });
  }));
  document.querySelector('#print').addEventListener('click', () => window.print());
  const form = document.querySelector('#message-form');
  const status = document.querySelector('#form-status');
  // Do not fake delivery or transmit messages while reviewing a downloadable preview.
  if (form && (document.documentElement.hasAttribute('data-offline-preview') || location.protocol === 'file:')) {
    status.hidden = false;
    status.textContent = 'Preview only — the contact form will send messages after Netlify deployment and form setup.';
    form.addEventListener('submit', event => {
      event.preventDefault();
      status.textContent = 'Preview only. No message was sent. Please use the email link if you want to contact me now.';
      status.setAttribute('tabindex', '-1');
      status.focus();
    });
  }

})();
