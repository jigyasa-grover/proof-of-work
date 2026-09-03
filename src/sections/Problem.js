/** Problem Section — Horizontal Verification Diff Studio. */

export const Problem = {
  render() {
    return `
      <section id="problem">
        <div class="container container-wide">
          <div class="section-header reveal">
            <div class="section-label">
              ✦ THE PARADIGM SHIFT
            </div>
            <h2 class="section-title">Tests Pass for Everyone Now. <span class="text-gradient">Process Doesn't Lie.</span></h2>
            <p class="section-desc">
              In the generative AI era, output code is cheap. The problem-solving journey is the only true proof of competence.
            </p>
          </div>

          <!-- Horizontal Side-by-Side Comparison Studio -->
          <div class="problem-diff-grid reveal">
            <!-- Left: The Black-Box Output Era -->
            <div class="diff-card diff-blackbox">
              <div class="diff-card-header">
                <div class="diff-status-pill red">
                  <span class="diff-dot red"></span> Traditional Assessment: Output Only
                </div>
                <div class="diff-meta">pytest v8.2 · 100% pass</div>
              </div>
              
              <!-- Simulated terminal output -->
              <div class="diff-terminal">
                <div class="diff-term-title">test_submission.py</div>
                <pre class="diff-code"><span style="color:#67E8F9;">$</span> pytest test_cnn_pipeline.py -v
<span style="color:#86EFAC;">PASSED</span> test_feature_extraction   [ 50%]
<span style="color:#86EFAC;">PASSED</span> test_parameter_dimensions [100%]
<span style="color:#FCA5A5;">Grade: 100/100 · 0% Process Visibility</span></pre>
              </div>

              <div class="diff-traits">
                <div class="diff-trait-item bad">
                  <span class="diff-trait-icon">✕</span>
                  <div>
                    <strong>Prompt-and-Paste Loop:</strong> LLM prompted repeatedly until unit tests passed without comprehension.
                  </div>
                </div>
                <div class="diff-trait-item bad">
                  <span class="diff-trait-icon">✕</span>
                  <div>
                    <strong>Zero Dimensional Tracing:</strong> Blind to tensor bottlenecks and spatial resolution loss.
                  </div>
                </div>
                <div class="diff-trait-item bad">
                  <span class="diff-trait-icon">✕</span>
                  <div>
                    <strong>Hallucination Blindness:</strong> Unable to explain architectural trade-offs or debug crashes.
                  </div>
                </div>
              </div>

              <div class="diff-card-footer red">
                <span class="diff-verdict-tag red">UNVERIFIABLE COMPETENCE · HIGH RISK</span>
              </div>
            </div>

            <!-- Right: Proof of Work Verified Process -->
            <div class="diff-card diff-pow">
              <div class="diff-card-header">
                <div class="diff-status-pill green">
                  <span class="diff-dot green"></span> Proof of Work: Process Telemetry
                </div>
                <div class="diff-meta">gemini-3.7-flash · 5-pass audit</div>
              </div>

              <!-- Simulated audit terminal output -->
              <div class="diff-terminal">
                <div class="diff-term-title">proof_of_work_audit.json</div>
                <pre class="diff-code"><span style="color:#67E8F9;">$</span> uv run proof_of_work_demo.py --video session.mp4
<span style="color:#86EFAC;">✓</span> 00:00-06:05 Hand-annotated spatial dimension math
<span style="color:#86EFAC;">✓</span> 28:32-30:16 Systematic parameter sweep (stride 1→4)
<span style="color:#86EFAC;">Score: 9.2/10 · Verified Original Authorship</span></pre>
              </div>

              <div class="diff-traits">
                <div class="diff-trait-item good">
                  <span class="diff-trait-icon">✓</span>
                  <div>
                    <strong>Intentional Planning:</strong> Dedicated 6 minutes to manual spatial dimension calculations before code.
                  </div>
                </div>
                <div class="diff-trait-item good">
                  <span class="diff-trait-icon">✓</span>
                  <div>
                    <strong>Systematic Parameter Sweeps:</strong> Iteratively tuned kernel sizes (3→4) and strides to test feature map loss.
                  </div>
                </div>
                <div class="diff-trait-item good">
                  <span class="diff-trait-icon">✓</span>
                  <div>
                    <strong>Verified Autonomous Work:</strong> 100% self-contained local JupyterLab run with zero AI copy-pasting.
                  </div>
                </div>
              </div>

              <div class="diff-card-footer green">
                <span class="diff-verdict-tag green">VERIFIED ORIGINAL PROCESS · 100% AUDIT TRAIL</span>
              </div>
            </div>
          </div>

          <!-- Punchline Bar -->
          <div class="problem-banner reveal">
            <div class="problem-banner-content">
              <strong>Unit tests verify what code was submitted.</strong>
              <span>Proof of Work proves who actually understood it.</span>
            </div>
          </div>
        </div>
      </section>
    `;
  },
};

