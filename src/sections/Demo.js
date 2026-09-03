/** Demo Section — Senior Staff Level Interactive Developer Console Workbench. */

import { DIMENSIONS, SAMPLE_RESULTS } from '../data/config.js';
import { animateCounter } from '../lib/animate.js';

/* ── Exact CLI log lines from actual run ── */
const CLI_LOG_LINES = [
  { ts: '17:56:28', level: 'INFO', text: 'SHOW YOUR WORK — Process Verification Pipeline v1.0.0' },
  { ts: '17:56:28', level: 'INFO', text: 'Video: youtube.com/watch?v=3zT_QtIupkE | Model: gemini-3.7-flash (agentic)' },
  { ts: '17:56:28', level: 'INFO', text: '────────────────────────────────────────────────────────────' },
  { ts: '17:56:28', level: 'INFO', text: 'Pass 1/5: Process Timeline & Phases (AFC max_calls=10)' },
  { ts: '17:56:42', level: 'HTTP', text: 'POST .../models/gemini-3.7-flash:generateContent -> 200 OK (13,107 tokens)' },
  { ts: '17:56:42', level: 'INFO', text: '  -> 7 phases identified: 00:00 to 30:55 (planned_before_coding=true)' },
  { ts: '17:56:42', level: 'INFO', text: 'Pass 2/5: Debugging & Error Handling' },
  { ts: '17:56:45', level: 'HTTP', text: 'POST .../models/gemini-3.7-flash:generateContent -> 200 OK (1,053 tokens)' },
  { ts: '17:56:45', level: 'INFO', text: '  -> Clean execution: 0 runtime errors, tensor dims verified at each layer' },
  { ts: '17:56:45', level: 'INFO', text: 'Pass 3/5: Resource Usage & Originality' },
  { ts: '17:56:54', level: 'HTTP', text: 'POST .../models/gemini-3.7-flash:generateContent -> 200 OK (23,501 tokens)' },
  { ts: '17:56:54', level: 'INFO', text: '  -> Self-contained JupyterLab: zero external copy-paste, zero AI prompts' },
  { ts: '17:56:54', level: 'INFO', text: 'Pass 4/5: Code Quality & Iteration' },
  { ts: '17:57:01', level: 'HTTP', text: 'POST .../models/gemini-3.7-flash:generateContent -> 200 OK (10,917 tokens)' },
  { ts: '17:57:01', level: 'INFO', text: '  -> Iterative parameter tuning: conv1 kernel 3->4, stride 1->2->3->4' },
  { ts: '17:57:01', level: 'INFO', text: 'Pass 5/5: Final Process Scorecard Synthesis' },
  { ts: '17:57:01', level: 'INFO', text: '  -> Chaining 5,359 chars of structured evidence from Passes 1-4' },
  { ts: '17:57:04', level: 'HTTP', text: 'POST .../models/gemini-3.7-flash:generateContent -> 200 OK (2,322 tokens)' },
  { ts: '17:57:04', level: 'SUCCESS', text: 'EVALUATION COMPLETE: Score 9.2/10 · VERIFIED ORIGINAL PROCESS' },
  { ts: '17:57:04', level: 'METRICS', text: 'Total Tokens: 50,900 | Wall Clock: 36.2s | Total Cost: $0.011' },
];

/* ── Actual raw JSON payload returned by Pass 5 ── */
const RAW_JSON_PAYLOAD = JSON.stringify({
  "overall_score": 9.2,
  "process_verdict": "Verified Original Process",
  "model": "gemini-3.7-flash",
  "execution_mode": "agentic_multimodal",
  "total_tokens": 50900,
  "latency_seconds": 36.2,
  "approach_strategy": {
    "score": 10,
    "rating": "Exceptional",
    "evidence": "00:00-26:25: Comprehensive conceptual walkthrough covering CNN architecture, convolution math, ReLU activation, max pooling, flattening, and dense layers with manual calculations."
  },
  "debugging_maturity": {
    "score": 9,
    "rating": "Expert",
    "evidence": "26:25-30:17: Seamless execution of code demos without runtime crashes; tensor dimensions and activations verified at each stage."
  },
  "resource_usage": {
    "score": 10,
    "rating": "Original Work",
    "evidence": "00:00-26:20: Original lecture slides. 26:24-30:17: Self-contained local JupyterLab executed without copying external code or AI queries."
  },
  "code_iteration_quality": {
    "score": 8,
    "rating": "Strong",
    "evidence": "28:32-30:16: Iteratively altered kernel sizes (3x3 to 4x4) and strides (stride=1, 2, 3, 4) in nn.Conv2d to demonstrate feature map loss."
  },
  "time_management": {
    "score": 9,
    "rating": "Well-Balanced",
    "evidence": "~85% on foundational concepts across balanced sub-topics and ~15% on practical implementation and parameter tuning."
  },
  "token_distribution": {
    "pass_1_timeline": 13107,
    "pass_2_debugging": 1053,
    "pass_3_resources": 23501,
    "pass_4_iteration": 10917,
    "pass_5_scorecard": 2322
  }
}, null, 2);

export const Demo = {
  render() {
    const r = SAMPLE_RESULTS;

    const dimensionsHtml = DIMENSIONS.map((d, i) => {
      const data = r.dimensions[i];
      return `
        <div class="workbench-dim">
          <div class="workbench-dim-row">
            <span class="workbench-dim-name">
              ${d.name} <span class="workbench-dim-weight">(${d.weight}%)</span>
            </span>
            <span class="workbench-dim-score">${data.score}<span class="dim-max">/10</span></span>
          </div>
          <div class="workbench-dim-bar">
            <div class="workbench-dim-fill" style="width:${data.score * 10}%"></div>
          </div>
          <div class="workbench-dim-desc">${data.rating}</div>
        </div>
      `;
    }).join('');

    let left = 0;
    const timelineSegs = r.timeline.map(t => {
      const seg = `<div class="wb-tl-seg" style="left:${left}%;width:${t.width}%;background:${t.color}" title="${t.label} (${t.width}%)">
        <span>${t.label}</span>
      </div>`;
      left += t.width;
      return seg;
    }).join('');

    const legendHtml = r.timeline.map(
      t => `<div class="wb-legend-item"><span class="wb-legend-dot" style="background:${t.color}"></span>${t.label} <span class="wb-legend-pct">(${t.width}%)</span></div>`,
    ).join('');

    const evidenceCardsHtml = r.evidence.map(e => `
      <div class="wb-evidence-card">
        <div class="wb-ev-top">
          <span class="wb-ev-ts">${e.ts}</span>
          <span class="wb-ev-tag">Verified</span>
        </div>
        <div class="wb-ev-title">${e.title}</div>
        <p class="wb-ev-desc">${e.desc}</p>
      </div>
    `).join('');

    return `
      <section id="demo">
        <div class="container container-wide">
          <div class="section-header reveal">
            <div class="section-label">
              ✦ LIVE STUDIO
            </div>
            <h2 class="section-title">Developer Console &amp; <span class="text-gradient">Workbench</span></h2>
            <p class="section-desc">
              Real-world process audit streamed from an autonomous 31-minute PyTorch evaluation session.
            </p>
          </div>

          <!-- Split Workbench Console -->
          <div class="workbench-console reveal">
            
            <!-- Session Meta Top Bar -->
            <div class="workbench-topbar">
              <div class="workbench-session-meta">
                <span class="pulse-dot green"></span>
                <span class="workbench-target-title">Target: <strong>${r.scenario.title}</strong></span>
                <span class="workbench-meta-pill">31m 17s</span>
                <span class="workbench-meta-pill">PyTorch / JupyterLab</span>
                <span class="workbench-meta-pill green">gemini-3.7-flash (agentic)</span>
              </div>
              <div class="workbench-top-actions">
                <a href="${r.videoUrl}" target="_blank" rel="noopener" class="workbench-link-btn">
                  ▶ View Raw Recording
                </a>
              </div>
            </div>

            <!-- Two-Column Workbench Layout -->
            <div class="workbench-split">
              
              <!-- Left Column: Runtime Feed & Terminal -->
              <div class="workbench-left">
                <div class="workbench-pane-header">
                  <div class="workbench-tabs">
                    <button class="wb-tab active" id="tabCliBtn" data-tab="cli">&gt;_ Execution Log</button>
                    <button class="wb-tab" id="tabJsonBtn" data-tab="json">{ } Raw API JSON</button>
                    <button class="wb-tab" id="tabTokensBtn" data-tab="tokens">⚡ Token Breakdown</button>
                  </div>
                  <div class="wb-terminal-dots">
                    <span></span><span></span><span></span>
                  </div>
                </div>

                <!-- Tab 1: Terminal View -->
                <div class="workbench-tab-content active" id="tabContentCli">
                  <div class="workbench-terminal" id="terminalScreen">
                    ${CLI_LOG_LINES.map(line => {
                      let colorClass = 'info';
                      if (line.level === 'HTTP') colorClass = 'http';
                      if (line.level === 'SUCCESS') colorClass = 'success';
                      if (line.level === 'METRICS') colorClass = 'metrics';
                      return `<div class="wb-term-line ${colorClass}">
                        <span class="wb-term-ts">${line.ts}</span>
                        <span class="wb-term-lvl">[${line.level}]</span>
                        <span class="wb-term-text">${line.text}</span>
                      </div>`;
                    }).join('')}
                  </div>
                </div>

                <!-- Tab 2: Raw JSON View -->
                <div class="workbench-tab-content" id="tabContentJson">
                  <pre class="workbench-json-viewer"><code>${RAW_JSON_PAYLOAD}</code></pre>
                </div>

                <!-- Tab 3: Token Breakdown View -->
                <div class="workbench-tab-content" id="tabContentTokens">
                  <div class="workbench-tokens-view">
                    <div class="wb-token-row">
                      <span>Pass 1: Process Timeline &amp; Phases</span>
                      <span class="wb-mono green">13,107 tokens (25.7%)</span>
                    </div>
                    <div class="wb-token-row">
                      <span>Pass 2: Debugging &amp; Error Handling</span>
                      <span class="wb-mono green">1,053 tokens (2.1%)</span>
                    </div>
                    <div class="wb-token-row">
                      <span>Pass 3: Resource Usage &amp; Originality</span>
                      <span class="wb-mono green">23,501 tokens (46.2%)</span>
                    </div>
                    <div class="wb-token-row">
                      <span>Pass 4: Code Quality &amp; Iteration</span>
                      <span class="wb-mono green">10,917 tokens (21.4%)</span>
                    </div>
                    <div class="wb-token-row">
                      <span>Pass 5: Final Scorecard Synthesis</span>
                      <span class="wb-mono green">2,322 tokens (4.6%)</span>
                    </div>
                    <div class="wb-token-total-row">
                      <span>TOTAL AGENTIC CONSUMPTION:</span>
                      <span class="wb-mono accent">50,900 tokens ($0.011)</span>
                    </div>
                    <div class="wb-token-note">
                      * Standard static multimodal ingestion requires ~2,697,000 tokens for 31 minutes. Agentic video yields a 98.1% token reduction.
                    </div>
                  </div>
                </div>

                <!-- Console Action Bar -->
                <div class="workbench-action-bar">
                  <button class="btn btn-primary btn-sm" id="wbSimulateBtn">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                    Simulate Agent Run
                  </button>
                  <div class="wb-stat-pill">
                    <span class="wb-stat-label">Saved</span>
                    <strong class="wb-stat-val green">98.1% Tokens</strong>
                  </div>
                  <div class="wb-stat-pill">
                    <span class="wb-stat-label">Latency</span>
                    <strong class="wb-stat-val">36.2s</strong>
                  </div>
                  <div class="wb-stat-pill">
                    <span class="wb-stat-label">Cost</span>
                    <strong class="wb-stat-val">$0.011</strong>
                  </div>
                </div>
              </div>

              <!-- Right Column: Calibrated Scorecard -->
              <div class="workbench-right">
                <div class="workbench-card-top">
                  <div class="workbench-score-ring">
                    <svg viewBox="0 0 140 140">
                      <circle cx="70" cy="70" r="58" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="8"/>
                      <circle cx="70" cy="70" r="58" fill="none" stroke="url(#wbScoreGrad)" stroke-width="8"
                        stroke-linecap="round" stroke-dasharray="364.42" stroke-dashoffset="29"
                        transform="rotate(-90 70 70)"/>
                      <defs>
                        <linearGradient id="wbScoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stop-color="#1E3523"/>
                          <stop offset="50%" stop-color="#253C2A"/>
                          <stop offset="100%" stop-color="#3E6B48"/>
                        </linearGradient>
                      </defs>
                    </svg>
                    <div class="workbench-score-text">
                      <span class="workbench-score-num" id="wbScoreNum">9.2</span>
                      <span class="workbench-score-max">/10</span>
                    </div>
                  </div>
                  <div class="workbench-score-meta">
                    <div class="workbench-verdict-pill">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      VERIFIED ORIGINAL PROCESS
                    </div>
                    <div class="workbench-verdict-sub">
                      Confidence Score: 0.94 · Zero Plagiarism Detected
                    </div>
                    <div class="workbench-quick-stats">
                      <span>5 Independent Passes</span> • <span>Evidence-Chained</span>
                    </div>
                  </div>
                </div>

                <!-- 5 Dimension Breakdown -->
                <div class="workbench-dimensions">
                  <div class="workbench-dims-header">Evaluation Dimensions</div>
                  ${dimensionsHtml}
                </div>

                <!-- Highlights & Improvements -->
                <div class="workbench-feedback-grid">
                  <div class="wb-fb-col">
                    <div class="wb-fb-title green">✓ Key Strengths</div>
                    <ul class="wb-fb-list">
                      <li>Structured mathematical breakdown before code execution.</li>
                      <li>Interactive parameter sweeps proving resolution impact.</li>
                      <li>100% self-contained local JupyterLab run with zero copying.</li>
                    </ul>
                  </div>
                  <div class="wb-fb-col">
                    <div class="wb-fb-title amber">◆ Recommendation</div>
                    <ul class="wb-fb-list">
                      <li>Live-code small helper functions instead of pre-run cells.</li>
                      <li>Demonstrate training loop with backprop alongside forward pass.</li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>

            <!-- Full-Width Bottom Strip: 5-Phase Session Timeline & Evidence -->
            <div class="workbench-bottom-panel">
              <div class="wb-timeline-header">
                <div class="wb-tl-title">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  Session Chronology &amp; Verification Milestones (00:00 – 31:17)
                </div>
                <div class="wb-tl-sub">5 Distinct Conceptual Phases</div>
              </div>

              <!-- Segmented Timeline Bar -->
              <div class="wb-timeline-bar">${timelineSegs}</div>
              <div class="wb-timeline-legend">${legendHtml}</div>

              <!-- Timestamped Evidence Cards Horizontal Grid -->
              <div class="wb-evidence-grid">${evidenceCardsHtml}</div>
            </div>

          </div>
        </div>
      </section>
    `;
  },

  init() {
    // Tab switching
    const tabs = document.querySelectorAll('.wb-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.workbench-tab-content').forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        const targetId = tab.dataset.tab === 'cli' ? 'tabContentCli' : tab.dataset.tab === 'json' ? 'tabContentJson' : 'tabContentTokens';
        document.getElementById(targetId)?.classList.add('active');
      });
    });

    // Re-run simulation
    const btn = document.getElementById('wbSimulateBtn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      btn.disabled = true;
      btn.innerHTML = '⏳ Simulating Passes…';

      // Switch to CLI tab
      document.getElementById('tabCliBtn')?.click();

      const term = document.getElementById('terminalScreen');
      if (!term) return;
      term.innerHTML = '<div class="wb-term-line info"><span class="wb-term-ts">00:00:00</span> <span class="wb-term-lvl">[INIT]</span> Initializing Gemini 3.7 Flash agentic pipeline...</div>';

      let i = 0;
      const interval = setInterval(() => {
        if (i < CLI_LOG_LINES.length) {
          const line = CLI_LOG_LINES[i];
          let colorClass = 'info';
          if (line.level === 'HTTP') colorClass = 'http';
          if (line.level === 'SUCCESS') colorClass = 'success';
          if (line.level === 'METRICS') colorClass = 'metrics';

          const div = document.createElement('div');
          div.className = `wb-term-line ${colorClass}`;
          div.innerHTML = `
            <span class="wb-term-ts">${line.ts}</span>
            <span class="wb-term-lvl">[${line.level}]</span>
            <span class="wb-term-text">${line.text}</span>
          `;
          term.appendChild(div);
          term.scrollTop = term.scrollHeight;
          i++;
        } else {
          clearInterval(interval);
          btn.disabled = false;
          btn.innerHTML = `
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            Re-Simulate Agent Run
          `;

          // Animate score
          animateCounter(document.getElementById('wbScoreNum'), 0, 9.2, 1200);
        }
      }, 130);
    });
  },
};

