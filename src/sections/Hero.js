/** Hero Section — Sleek YC AI startup developer console hero with signature mark. */
import { REPO_URL } from '../data/config.js';

export const Hero = {
  render() {
    return `
      <section class="hero" id="hero">
        <div class="container container-wide">
          <div class="hero-content">
            <!-- Signature Branding Lockup -->
            <div class="hero-brand-lockup reveal">
              <img 
                src="/proof_of_work_signature_original.png" 
                alt="Proof of Work" 
                class="hero-signature-img"
              />
            </div>

            <h1 class="hero-title reveal">
              Grade the <span class="hero-highlight">Process</span>, Not Just the Output
            </h1>

            <p class="hero-subtitle reveal">
              Agentic video understanding with Gemini as your AI Teaching Assistant — verifying how students and engineers think, plan, and debug.
            </p>

            <div class="hero-actions reveal">
              <a href="#demo" class="btn btn-primary">
                Launch Studio
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <button class="btn btn-secondary" data-about-trigger>
                About Research ↗
              </button>
              <a href="${REPO_URL}" target="_blank" rel="noopener" class="btn btn-ghost">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                GitHub
              </a>
            </div>

            <!-- Full-Width Horizontal Metric Rail -->
            <div class="hero-metrics-rail reveal">
              <div class="hero-metric-cell">
                <div class="hero-metric-val">98.1<span class="hero-metric-unit">%</span></div>
                <div class="hero-metric-lbl">Token Reduction</div>
              </div>
              <div class="hero-metric-divider"></div>
              <div class="hero-metric-cell">
                <div class="hero-metric-val">5</div>
                <div class="hero-metric-lbl">Autonomous Passes</div>
              </div>
              <div class="hero-metric-divider"></div>
              <div class="hero-metric-cell">
                <div class="hero-metric-val">50.9<span class="hero-metric-unit">K</span></div>
                <div class="hero-metric-lbl">Tokens / Session</div>
              </div>
              <div class="hero-metric-divider"></div>
              <div class="hero-metric-cell">
                <div class="hero-metric-val">$0.011</div>
                <div class="hero-metric-lbl">Cost / Evaluation</div>
              </div>
              <div class="hero-metric-divider"></div>
              <div class="hero-metric-cell">
                <div class="hero-metric-val">36.2<span class="hero-metric-unit">s</span></div>
                <div class="hero-metric-lbl">Latency</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  init() {},
};

