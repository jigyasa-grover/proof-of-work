/** Footer Section — Clean, minimalist modern footer with research links and About modal trigger. */
import { REPO_URL, LAUNCH_LINKS } from '../data/config.js';

export const Footer = {
  render() {
    return `
      <footer class="footer" id="footer">
        <div class="container container-wide">
          <div class="footer-bottom-grid">
            <div class="footer-brand-col">
              <div class="footer-brand-lockup">
                <img src="/proof_of_work_signature_original.png" alt="Proof of Work" class="footer-brand-sig" />
              </div>
              <p class="footer-brand-desc">
                Multimodal video evaluation for technical competence. Grade the process, not just the output.
              </p>
              <div class="footer-meta-tag">
                <span class="pulse-dot"></span> Powered by Gemini's Agentic Video Understanding
              </div>
            </div>

            <div class="footer-links-col">
              <div class="footer-col-title">Index</div>
              <ul class="footer-col-links">
                <li><a href="#demo">Live Studio</a></li>
                <li><a href="#problem">The Problem</a></li>
                <li><a href="#architecture">Engine &amp; Economics</a></li>
                <li><a href="#usecases">Use Cases</a></li>
                <li><a href="#about" data-about-trigger>About Research ↗</a></li>
              </ul>
            </div>

            <div class="footer-links-col">
              <div class="footer-col-title">Artifacts</div>
              <ul class="footer-col-links">
                <li><a href="${LAUNCH_LINKS.blog}" target="_blank" rel="noopener">Official Google Launch Blog ↗</a></li>
                <li><a href="https://github.com/jigyasa-grover/proof-of-work/blob/main/blog.md" target="_blank" rel="noopener">Deep Dive Essay ↗</a></li>
                <li><a href="${REPO_URL}" target="_blank" rel="noopener">GitHub Repository ↗</a></li>
                <li><a href="${LAUNCH_LINKS.aiStudio}" target="_blank" rel="noopener">Google AI Studio ↗</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-fine-print-bar">
            <div class="footer-copyright">
              © ${new Date().getFullYear()} Proof of Work. Open source research under Apache 2.0.
            </div>
            <div class="footer-fine-copy">
              Methodology, 5-dimension rubric &amp; benchmark methodology detailed in <button type="button" class="footer-inline-btn" data-about-trigger>About &amp; Methodology ↗</button>
            </div>
          </div>
        </div>
      </footer>
    `;
  },
};


