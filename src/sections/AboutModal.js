/** About Drawer / Modal — Minimalist slide-over for research methodology, technical fine print, and project origins. */
import { REPO_URL, LAUNCH_LINKS } from '../data/config.js';

export const AboutModal = {
  render() {
    return `
      <!-- Slide-over Backdrop -->
      <div class="about-backdrop" id="aboutBackdrop" aria-hidden="true"></div>

      <!-- Slide-over Drawer -->
      <aside class="about-drawer" id="aboutDrawer" role="dialog" aria-modal="true" aria-labelledby="aboutTitle" aria-hidden="true">
        <div class="about-header">
          <div class="about-header-brand">
            <span class="pulse-dot"></span>
            <span class="about-header-tag">✦ RESEARCH &amp; METHODOLOGY</span>
          </div>
          <button class="about-close-btn" id="aboutCloseBtn" aria-label="Close About panel">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <div class="about-body">
          <!-- Title & Manifest -->
          <div class="about-section">
            <h2 class="about-title" id="aboutTitle">Proof of Work</h2>
            <p class="about-lead">
              AI-Era Process Evaluation for Technical Education &amp; Engineering Competence.
            </p>
            <p class="about-prose">
              When generative AI models can generate syntactically correct, passing code in seconds, unit tests measure output generation rather than human comprehension. <strong>Proof of Work</strong> introduces multimodal process evaluation — inspecting how developers plan, iterate, recover from errors, and explore problem spaces through screen recordings.
            </p>
          </div>

          <hr class="about-divider" />

          <!-- Agentic Video Architecture -->
          <div class="about-section">
            <h3 class="about-subtitle">Why Agentic Video Understanding?</h3>
            <p class="about-prose">
              Traditional static video processing ingests entire video files sequentially at a fixed frame rate (1 FPS default), consuming ~2.7 million tokens for a 31-minute developer session (~$0.405). Proof of Work leverages <strong>Gemini 3.7 Flash</strong> with <strong>agentic video understanding</strong> (<code>media_processing="AGENTIC"</code>), enabling the model to dynamically navigate the video timeline.
            </p>
            <ul class="about-feature-list">
              <li>
                <strong>Transcript-First Navigation:</strong> The model scans timestamped transcripts and audio to isolate conceptual boundaries and error moments before requesting visual frames.
              </li>
              <li>
                <strong>Dynamic Temporal Inspection:</strong> The model adaptively inspects active coding, terminal execution, and dimension tuning at higher sampling density while skimming static slides.
              </li>
              <li>
                <strong>98.1% Token Efficiency:</strong> Only 50,900 tokens consumed across 5 autonomous passes ($0.011 per session), compared to ~2.7M tokens under static 1 FPS ingestion.
              </li>
              <li>
                <strong>Evidence Chaining:</strong> Passes 1–4 extract structured JSON facts (5,359 characters total). Pass 5 synthesizes the final scorecard without re-reading raw video pixels.
              </li>
            </ul>
          </div>

          <hr class="about-divider" />

          <!-- 5 Cognitive Dimensions -->
          <div class="about-section">
            <h3 class="about-subtitle">Calibrated 5-Dimension Rubric</h3>
            <div class="about-rubric-grid">
              <div class="about-rubric-card">
                <div class="about-rubric-top">
                  <span class="about-rubric-num">01</span>
                  <span class="about-rubric-name">Approach Strategy</span>
                  <span class="about-rubric-weight">25%</span>
                </div>
                <p>Evaluates pre-code architectural planning, whiteboard breakdown, and conceptual structure.</p>
              </div>

              <div class="about-rubric-card">
                <div class="about-rubric-top">
                  <span class="about-rubric-num">02</span>
                  <span class="about-rubric-name">Debugging Maturity</span>
                  <span class="about-rubric-weight">25%</span>
                </div>
                <p>Assesses root-cause analysis, stack trace inspection, and intentional recovery vs. random trial-and-error.</p>
              </div>

              <div class="about-rubric-card">
                <div class="about-rubric-top">
                  <span class="about-rubric-num">03</span>
                  <span class="about-rubric-name">Resource Integrity</span>
                  <span class="about-rubric-weight">20%</span>
                </div>
                <p>Audits copy-pasting, external browser tab switches, and unauthorized AI code generation.</p>
              </div>

              <div class="about-rubric-card">
                <div class="about-rubric-top">
                  <span class="about-rubric-num">04</span>
                  <span class="about-rubric-name">Code Iteration</span>
                  <span class="about-rubric-weight">15%</span>
                </div>
                <p>Tracks deliberate parameter ablation, tensor shape verification, and architectural trade-off exploration.</p>
              </div>

              <div class="about-rubric-card">
                <div class="about-rubric-top">
                  <span class="about-rubric-num">05</span>
                  <span class="about-rubric-name">Time Management</span>
                  <span class="about-rubric-weight">15%</span>
                </div>
                <p>Measures phase balance between conceptual reasoning, implementation velocity, and testing verification.</p>
              </div>
            </div>
          </div>

          <hr class="about-divider" />

          <!-- Privacy & Security -->
          <div class="about-section">
            <h3 class="about-subtitle">Privacy &amp; Candidate Dignity</h3>
            <p class="about-prose">
              Unlike invasive proctoring software, Proof of Work requires <strong>no background daemons, kernel extensions, webcam surveillance, or biometric tracking</strong>. It operates exclusively on user-submitted video recordings (MP4, WebM, MOV, or YouTube), respecting student privacy while delivering transparent, auditable evidence.
            </p>
          </div>

          <hr class="about-divider" />

          <!-- Technical Fine Print -->
          <div class="about-section">
            <h3 class="about-subtitle">Benchmarking Methodology &amp; Fine Print</h3>
            <div class="about-fine-print-box">
              <p>• <strong>Test Session:</strong> 31m 17s PyTorch CNN lecture and interactive JupyterLab demonstration (1080p, 30 FPS, H.264).</p>
              <p>• <strong>Model Evaluator:</strong> <code>gemini-3.7-flash</code> via official Google GenAI SDK (<code>google-genai</code>) with <code>media_processing="AGENTIC"</code>.</p>
              <p>• <strong>Google Published Benchmarks:</strong> Google DeepMind reports up to 88% lower token consumption, up to 66% lower cost, and up to 7% higher accuracy.</p>
              <p>• <strong>Token Attribution:</strong> Verified directly from Gemini API <code>usage_metadata</code> response payload (50,900 total prompt + candidates tokens).</p>
              <p>• <strong>License:</strong> Open-source Apache 2.0.</p>
            </div>
          </div>

          <hr class="about-divider" />

          <!-- Developer FAQ Section -->
          <div class="about-section">
            <h3 class="about-subtitle">Developer FAQ &amp; Deep Dive</h3>
            <div class="about-faq-group">
              <details class="about-faq-item">
                <summary class="about-faq-summary">
                  <span>Why not just tool-call FFmpeg with scene detection in a shell?</span>
                  <svg class="about-faq-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                </summary>
                <div class="about-faq-answer">
                  Tool-calling FFmpeg is trivial; the reasoning behind <em>what</em> to extract, <em>when</em>, and <em>why</em> is the entire challenge. A static scene-change detector splits on arbitrary visual shifts (e.g. slide transitions) while completely missing a critical 5-minute debugging session where only a single line in an IDE or terminal changes. Agentic video puts the decision loop inside the model, dynamically selecting timestamps and frame rates based on task context.
                </div>
              </details>

              <details class="about-faq-item">
                <summary class="about-faq-summary">
                  <span>If there's an audio transcript, isn't video analysis straightforward?</span>
                  <svg class="about-faq-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                </summary>
                <div class="about-faq-answer">
                  Transcripts only capture <em>what was said</em>, not <em>what actually happened on screen</em>. In engineering practicums, candidates routinely go silent for 3–5 minutes during difficult bug isolation, talk through an algorithm while silently copy-pasting code, or write visual tensor math with zero speech. Agentic video uses the cheap transcript as a coarse index, then triggers high-res visual inspection where speech is absent or ambiguous.
                </div>
              </details>

              <details class="about-faq-item">
                <summary class="about-faq-summary">
                  <span>Can it skip sponsor segments or idle waiting without burning tokens?</span>
                  <svg class="about-faq-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                </summary>
                <div class="about-faq-answer">
                  <strong>Yes.</strong> In naive 1 FPS ingestion, a 2-minute sponsor break or 5 minutes of idle reading burns ~30,000+ visual tokens because every second is converted into image tiles. In agentic video understanding, the model's initial transcript scan flags that segment as non-relevant to the evaluation prompt, so it never issues visual frame extraction calls for those timestamps.
                </div>
              </details>

              <details class="about-faq-item">
                <summary class="about-faq-summary">
                  <span>Why was traditional 1 FPS considered "setting money on fire"?</span>
                  <svg class="about-faq-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                </summary>
                <div class="about-faq-answer">
                  At 1 FPS, a 31-minute session creates 1,860 images (~540,000 tokens per pass). Running a 5-pass rubric pipeline over raw 1 FPS frames consumes over 2.7 million tokens ($0.40–$1.50+ per single evaluation). With agentic video understanding, our 5-pass pipeline consumed just <strong>50,900 tokens total (~$0.011)</strong> — a <strong>98.1% token and cost reduction</strong>.
                </div>
              </details>

              <details class="about-faq-item">
                <summary class="about-faq-summary">
                  <span>How does this compare to stitching frames into a mosaic grid?</span>
                  <svg class="about-faq-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                </summary>
                <div class="about-faq-answer">
                  Packing multiple downsampled frames into a single image grid destroys fine text legibility (terminal errors, code line numbers) and loses native temporal flow. Gemini's agentic video understanding operates directly on native video containers via <code>media_processing="AGENTIC"</code>, sampling high-resolution temporal sequences on demand without lossy mosaic tiling.
                </div>
              </details>
            </div>
          </div>

          <hr class="about-divider" />

          <!-- Links -->
          <div class="about-section about-footer-links">
            <a href="${LAUNCH_LINKS.blog}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">
              Official Google Launch Blog ↗
            </a>
            <a href="${REPO_URL}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
              View on GitHub ↗
            </a>
          </div>
        </div>
      </aside>
    `;
  },

  init() {
    const drawer = document.getElementById('aboutDrawer');
    const backdrop = document.getElementById('aboutBackdrop');
    const closeBtn = document.getElementById('aboutCloseBtn');

    function openAbout() {
      drawer?.classList.add('open');
      backdrop?.classList.add('open');
      drawer?.setAttribute('aria-hidden', 'false');
      backdrop?.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeAbout() {
      drawer?.classList.remove('open');
      backdrop?.classList.remove('open');
      drawer?.setAttribute('aria-hidden', 'true');
      backdrop?.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    closeBtn?.addEventListener('click', closeAbout);
    backdrop?.addEventListener('click', closeAbout);

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer?.classList.contains('open')) {
        closeAbout();
      }
    });

    // Check initial hash and listen for hash changes
    if (window.location.hash === '#about') {
      openAbout();
    }
    window.addEventListener('hashchange', () => {
      if (window.location.hash === '#about') {
        openAbout();
      }
    });

    // Wire any element with data-about-trigger
    document.querySelectorAll('[data-about-trigger]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openAbout();
      });
    });

    // Expose open function globally
    window.openAboutModal = openAbout;
    window.closeAboutModal = closeAbout;
  },
};
