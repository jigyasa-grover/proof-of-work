/** Architecture Section — 5-Pass Evidence-Chained Architecture & Token Economics. */

const PASSES = [
  {
    num: '01',
    weight: '25%',
    tokens: '13.1K',
    title: 'Planning & Setup',
    desc: 'Segments session into conceptual phases. Verifies whiteboard planning before code.',
    tag: 'Phase Mapping',
  },
  {
    num: '02',
    weight: '25%',
    tokens: '1.0K',
    title: 'Debugging Maturity',
    desc: 'Scans for runtime errors, tracebacks, and systematic root-cause diagnosis.',
    tag: 'Error Auditing',
  },
  {
    num: '03',
    weight: '20%',
    tokens: '23.5K',
    title: 'Resource Integrity',
    desc: 'Audits window switches, clipboard events, and unauthorized external prompting.',
    tag: 'Plagiarism Guard',
  },
  {
    num: '04',
    weight: '15%',
    tokens: '10.9K',
    title: 'Code Iteration',
    desc: 'Tracks hyperparameter ablation (kernel 3→4, stride 1→4) and activation verification.',
    tag: 'Ablation Tracking',
  },
  {
    num: '05',
    weight: '15%',
    tokens: '2.3K',
    title: 'Scorecard Synthesis',
    desc: 'Chains structured JSON facts from Passes 1–4 to yield final calibrated grade.',
    tag: 'Evidence Chained',
  },
];

export const Architecture = {
  render() {
    const passesHtml = PASSES.map(
      (p) => `
        <div class="arch-card">
          <div class="arch-card-top">
            <span class="arch-num">Pass ${p.num}</span>
            <span class="arch-weight">${p.weight}</span>
          </div>
          <h4 class="arch-title">${p.title}</h4>
          <p class="arch-desc">${p.desc}</p>
          <div class="arch-meta-strip">
            <span class="arch-tokens"><strong>${p.tokens}</strong> tokens</span>
            <span class="arch-tag">${p.tag}</span>
          </div>
        </div>
      `,
    ).join('');

    return `
      <section id="architecture">
        <div class="container container-wide">
          <div class="section-header reveal">
            <div class="section-label">
              ✦ 5-PASS ENGINE
            </div>
            <h2 class="section-title">Evidence-Chained <span class="text-gradient">Analysis Pipeline</span></h2>
            <p class="section-desc">
              Specialized passes evaluate distinct cognitive dimensions without re-ingesting raw video frames.
            </p>
          </div>

          <!-- 5-Pass Horizontal Dataflow Rail -->
          <div class="arch-rail reveal">
            <div class="arch-rail-header">
              <div class="arch-rail-title">
                <span class="pulse-dot"></span>
                <span>Pipeline Dataflow · Total Consumption: <strong>50,900 Tokens</strong></span>
              </div>
              <div class="arch-rail-badge">Chain: Passes 1–4 → Pass 5 Context</div>
            </div>
            <div class="arch-passes-grid">${passesHtml}</div>
          </div>

          <!-- Token Economics Comparison Bento -->
          <div class="economics-card reveal">
            <div class="econ-grid">
              <div class="econ-col left">
                <div class="econ-tag">AGENTIC EFFICIENCY ADVANTAGE</div>
                <h3 class="econ-title">98.1% Token Reduction Over Static Video Processing</h3>
                <div class="econ-bars-container">
                  <div class="econ-bar-row">
                    <div class="econ-bar-label">
                      <span>Static Video Processing (1 FPS Baseline)</span>
                      <strong>2,697,000 tokens ($0.405)</strong>
                    </div>
                    <div class="econ-bar-track">
                      <div class="econ-bar-fill static" style="width: 100%;"></div>
                    </div>
                  </div>
                  <div class="econ-bar-row">
                    <div class="econ-bar-label">
                      <span>Proof of Work Agentic Pipeline (5 Passes)</span>
                      <strong class="green">50,900 tokens ($0.011)</strong>
                    </div>
                    <div class="econ-bar-track">
                      <div class="econ-bar-fill agentic" style="width: 1.9%;"></div>
                    </div>
                  </div>
                </div>
                <div class="econ-benchmark-note">
                  * Google published evaluations demonstrate up to 88% token reduction and 66% cost savings. Proof of Work achieves 98.1% token reduction on this 31-minute session via multi-pass evidence chaining.
                </div>
              </div>

              <div class="econ-col right">
                <div class="econ-stat-box">
                  <div class="econ-stat-big green">53×</div>
                  <div class="econ-stat-sub">More Cost-Effective</div>
                  <div class="econ-stat-detail">$0.011 measured vs $0.405 baseline</div>
                </div>
                <div class="econ-stat-box">
                  <div class="econ-stat-big cyan">36.2s</div>
                  <div class="econ-stat-sub">Wall-Clock Latency</div>
                  <div class="econ-stat-detail">Parallel agentic passes complete in seconds</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },
};

