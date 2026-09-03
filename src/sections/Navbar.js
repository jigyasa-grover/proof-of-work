/** Navbar Section. */
import { NAV_LINKS, REPO_URL } from '../data/config.js';

export const Navbar = {
  render() {
    const links = NAV_LINKS.map(
      l => `<a href="${l.href}" class="nav-link" ${l.isAbout ? 'data-about-trigger' : ''}>${l.label}</a>`,
    ).join('');

    return `
      <nav class="nav" id="mainNav">
        <div class="nav-inner">
          <a href="#" class="nav-brand">
            <div class="nav-logo">PoW</div>
            <div class="nav-text">
              <h1>Proof of Work</h1>
            </div>
          </a>
          <div class="nav-links">
            ${links}
            <a href="${REPO_URL}" target="_blank" rel="noopener" class="nav-cta">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
              GitHub ↗
            </a>
          </div>
        </div>
      </nav>
    `;
  },

  init() {
    window.addEventListener(
      'scroll',
      () => {
        document.getElementById('mainNav')
          ?.classList.toggle('scrolled', window.scrollY > 40);
      },
      { passive: true },
    );
  },
};
