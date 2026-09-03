/** Main Entry — Renders sections, initializes behaviors & modern scroll systems. */
import './styles/index.css';

import { Navbar }       from './sections/Navbar.js';
import { Hero }         from './sections/Hero.js';
import { Demo }         from './sections/Demo.js';
import { Problem }      from './sections/Problem.js';
import { Architecture } from './sections/Architecture.js';
import { UseCases }     from './sections/UseCases.js';
import { Footer }       from './sections/Footer.js';
import { AboutModal }   from './sections/AboutModal.js';

import {
  initScrollProgressBar,
  initScrollReveal,
  initScrollSpy,
} from './lib/animate.js';

const sections = [
  Navbar, Hero, Demo, Problem, Architecture, UseCases, Footer,
];

const app = document.getElementById('app');

app.innerHTML = `
  <div class="scroll-progress-bar"></div>
  <div class="grid-bg"></div>
  <div class="math-watermark-bg"></div>
  <div class="glow-bg"></div>
  <div class="noise-overlay"></div>
  <main role="main">
    ${sections.map(s => s.render()).join('<hr class="section-divider">')}
  </main>
  ${AboutModal.render()}
`;

/* Initialize sections and modern scroll systems */
sections.forEach(s => s.init?.());
AboutModal.init?.();
initScrollProgressBar();
initScrollReveal();
initScrollSpy();

/* Ambient glow follows cursor */
document.addEventListener('mousemove', e => {
  const glow = document.querySelector('.glow-bg');
  if (glow) {
    glow.style.setProperty('--mx', `${e.clientX}px`);
    glow.style.setProperty('--my', `${e.clientY}px`);
  }
});

/* Smooth scroll for anchor links */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#about') {
      e.preventDefault();
      window.openAboutModal?.();
      return;
    }
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
