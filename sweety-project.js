/* Sweety portfolio project — extends the existing project modal. */
(function () {
  'use strict';

  const sweety = {
    tag: 'Healthcare & Full Stack',
    title: 'Sweety – Blood Glucose Tracker',
    short: 'Secure, responsive blood glucose logging and reporting application.',
    long: 'Built for the Kenpath Junior Full Stack Developer assessment. Sweety lets users securely create accounts, log and manage up to four daily glucose readings, filter reading history, and view daily, month-to-date, and previous-month reports with interactive charts. It includes configurable fasting and post-meal tracking preferences, input validation, user-specific data isolation, and a responsive interface. The React frontend and Express REST API are deployed on Render, with Neon PostgreSQL for persistent data storage.',
    tech: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'Recharts', 'JWT', 'Render', 'Neon'],
    link: 'https://sweety-glucose-tracker-9kxw.onrender.com',
    sourceLink: 'https://github.com/mukeshbala1/sweety-glucose-tracker'
  };

  // The existing app.js click handlers resolve projectData when a card opens.
  if (typeof projectData === 'undefined') return;
  projectData.sweety = sweety;

  const sourceLink = document.getElementById('pmSourceLink');

  document.querySelectorAll('.work-item, .pg-card').forEach((card) => {
    card.addEventListener('click', () => {
      if (!sourceLink) return;
      if (card.dataset.project === 'sweety') {
        sourceLink.href = sweety.sourceLink;
        sourceLink.style.display = '';
      } else {
        sourceLink.removeAttribute('href');
        sourceLink.style.display = 'none';
      }
    });

    if (card.dataset.project === 'sweety') {
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          card.click();
        }
      });
    }
  });
})();
