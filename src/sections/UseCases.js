/** UseCases Section — AI-era education and engineering workflows. */

const CASES = [
  {
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    tag: 'Education',
    title: 'CS & ML Curriculums',
    desc: 'Verify conceptual comprehension behind AI-assisted programming assignments.',
  },
  {
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    tag: 'Hiring',
    title: 'Technical Audits',
    desc: 'Replace whiteboard puzzles with screen-recorded real-world engineering challenges.',
  },
  {
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    tag: 'Governance',
    title: 'AI Copilot Authorship',
    desc: 'Ensure staff engineers deeply understand production code written with AI tools.',
  },
  {
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.31M14 9.3V1.99M8.5 2h7M14 9.3a6.5 6.5 0 1 1-4 0"/></svg>`,
    tag: 'Research',
    title: 'Experiment Audit Trails',
    desc: 'Timestamped proof that model metrics derive from systematic hyperparameter sweeps.',
  },
  {
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    tag: 'Teaching',
    title: 'Automated TA Grading',
    desc: 'Consistent 5-dimension rubric scorecards with exact frame-level citations.',
  },
  {
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
    tag: 'Growth',
    title: 'Skill Analytics',
    desc: 'Track how planning depth and error recovery latency improve over a semester.',
  },
];

export const UseCases = {
  render() {
    const cards = CASES.map(
      (c, i) => `
        <div class="usecase-card reveal reveal-delay-${(i % 3) + 1}">
          <div class="usecase-top">
            <div class="usecase-icon-wrap">${c.icon}</div>
            <span class="usecase-tag">${c.tag}</span>
          </div>
          <h3 class="usecase-title">${c.title}</h3>
          <p class="usecase-desc">${c.desc}</p>
        </div>
      `,
    ).join('');

    return `
      <section id="usecases">
        <div class="container container-wide">
          <div class="section-header reveal">
            <div class="section-label">
              ✦ USE CASES
            </div>
            <h2 class="section-title">Built for the <span class="text-gradient">AI Era</span></h2>
            <p class="section-desc">
              Where screen-recorded process evaluation matters most.
            </p>
          </div>
          <div class="usecase-grid">${cards}</div>
        </div>
      </section>
    `;
  },
};

