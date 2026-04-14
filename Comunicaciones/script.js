  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  document.querySelectorAll('.team-grid .member-card, .temas-grid .tema-card, .reflections-layout .reflection-card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.08}s`;
  });