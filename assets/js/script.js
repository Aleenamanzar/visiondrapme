
// Init AOS
AOS.init({ once: true, duration: 700, easing: 'ease-out-quart' });

// Year
document.getElementById('yearNow') && (document.getElementById('yearNow').textContent = new Date().getFullYear());

// Theme toggle
(function(){
  const html = document.documentElement;
  const key = 'drape-theme';
  const current = localStorage.getItem(key) || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  html.setAttribute('data-theme', current);
  const icon = document.getElementById('themeIcon');
  const updateIcon = () => {
    if(!icon) return;
    icon.className = (html.getAttribute('data-theme') === 'dark') ? 'bi bi-sun' : 'bi bi-moon-stars';
  };
  updateIcon();
  const btn = document.getElementById('themeToggle');
  btn && btn.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem(key, next);
    updateIcon();
  });
})();

// Navbar active link helper
(function(){
  const path = location.pathname.split('/').pop();
  document.querySelectorAll('.navbar .nav-link').forEach(a => {
    const href = a.getAttribute('href');
    if(href === path){ a.classList.add('active'); }
  });
})();
