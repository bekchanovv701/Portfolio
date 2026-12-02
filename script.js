document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('themeToggle');
  const sections = document.querySelectorAll('main[id], section[id]');
  const navItems = document.querySelectorAll('.nav-links a');
  const downloadCvBtn = document.getElementById('downloadCvBtn');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      themeToggle.textContent = document.body.classList.contains('light-theme') ? '🌙' : '☀';
    });
  }

  const updateActiveNav = () => {
    let current = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (window.scrollY >= top) {
        current = sec.getAttribute('id');
      }
    });

    navItems.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  if (downloadCvBtn) {
    downloadCvBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const cvText = [
        'OYBEK BEKCHANOV SHAROFIDDINOVICH — FULLSTACK DEVELOPER',
        'Graduated: 2020 | Experience: 6+ Years | English: B2',
        'Focus: Modern, fast and scalable web applications.'
      ].join('\n');

      const blob = new Blob([cvText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Oybek_Bekchanov_CV.txt';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    });
  }
});