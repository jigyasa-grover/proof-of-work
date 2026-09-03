<p align="center">
  <img src="https://img.shields.io/badge/Gemini-Agentic%20Video%20Understanding-15432E?style=for-the-badge&logo=google&logoColor=white" alt="Gemini Agentic Video Understanding"/>
  <img src="https://img.shields.io/badge/Built%20With-Vite%20%26%20Vanilla%20JS-15432E?style=for-the-badge&logo=vite&logoColor=white" alt="Built with Vite"/>
  <img src="https://img.shields.io/badge/License-Apache%202.0-34D399?style=for-the-badge" alt="License"/>
</p>

# Proof of Work
### Agentic Video Understanding with Gemini as Your AI Teaching Assistant

> **Grade the _process_, not just the output.**

AI can write the code. But who can *think* through the problem? **Proof of Work** serves as your AI Teaching Assistant, powered by Gemini's agentic video understanding. It watches continuous screen recordings of programming practicums and engineering challenges to evaluate the problem-solving process — architectural planning, debugging maturity, and authentic code iteration — backed by timestamped visual evidence, not just whether unit tests pass.

**[🚀 Live Demo](https://jigyasa-grover.github.io/proof-of-work/)** · **[📖 Technical Deep Dive](./blog.md)** · **[🎬 Video Analyzed](https://www.youtube.com/watch?v=3zT_QtIupkE)**

<p align="center">
  <img src="./cover.png" alt="Proof of Work Cover" width="100%"/>
</p>

---

## How It Works

```
Screen Recording → Gemini Agentic Video → 5-Pass Analysis → Process Scorecard
```

**Static video processing** extracts every frame at 1 FPS → 2.7M tokens for a 31-min video. 💸

**Agentic processing** lets the model navigate the timeline itself — scanning transcripts first, then zooming into interesting moments at adaptive FPS. Result:

| | Static (1 FPS) | Agentic (Proof of Work) | |
|:--|:--|:--|:--|
| **Tokens** | ~2.7M* | **50,900** | **98.1% less** |
| **Cost** | ~$0.53* | **$0.011** | **~90 evals / $1** |
| **Passes** | 1 monolithic | **5 focused** | Better signal |

<sub>*Static baseline estimated. Agentic column measured from actual pipeline run.*</sub>

---

## The 5-Pass Pipeline

Each pass focuses on one dimension. Pass 5 synthesizes evidence from Passes 1-4 (not independent re-analysis):

| # | Pass | Weight | What It Catches |
|:--:|:--|:--:|:--|
| 1 | **Timeline & Planning** | 25% | Did they plan before coding? |
| 2 | **Debugging Maturity** | 25% | Systematic root-cause analysis vs. random guessing |
| 3 | **Resource Usage** | 20% | Docs & verification vs. blind copy-paste |
| 4 | **Code Iteration** | 15% | Refactoring & improvement vs. first-thing-that-works |
| 5 | **Scorecard Synthesis** | 15% | Evidence-chained final rubric with timestamps |

---

## Real Scorecard Output

From an actual run on a [31-minute PyTorch CNN session](https://www.youtube.com/watch?v=3zT_QtIupkE):

> **9.2 / 10 — VERIFIED ORIGINAL PROCESS**
>
> | Dimension | Score | |
> |:--|:--:|:--|
> | Approach Strategy | **10** | `██████████` Exceptional — comprehensive CNN walkthrough with manual calculations |
> | Debugging Maturity | **9** | `█████████░` Expert — seamless execution, tensor dims verified at each stage |
> | Resource Usage | **10** | `██████████` Original Work — zero external resources or AI assistance |
> | Code Iteration | **8** | `████████░░` Strong — iterative kernel_size/stride experimentation |
> | Time Management | **9** | `█████████░` Well-Balanced — smooth pacing across theory → hands-on |
>
> Evidence: `[06:05–15:05]` hand-calculated convolutions · `[28:32–30:16]` kernel_size/stride sweep · `[26:25–30:55]` live parameter experimentation

---

## Quickstart

```bash
# Clone & run the interactive dashboard
git clone https://github.com/jigyasa-grover/proof-of-work.git && cd proof-of-work
npm install && npm run dev        # → http://localhost:3000

# Run the CLI pipeline (auto-installs deps via uv)
export GEMINI_API_KEY="your-key"
uv run proof_of_work_demo.py --video "https://www.youtube.com/watch?v=3zT_QtIupkE"
```

---

## Antigravity Agent Skill

Packaged as a native [Google Antigravity](https://github.com/anthropics/antigravity) agent skill — auto-discovered from `.agents/skills/`:

```
.agents/skills/proof_of_work/
├── SKILL.md                 # Activation triggers & instructions
├── scripts/analyze_video.py # Standalone CLI (PEP 723 / uv)
└── references/              # Pass rubrics & calibration
```

Just ask in natural language:

> *"Evaluate this applicant's problem-solving process: https://www.youtube.com/watch?v=3zT_QtIupkE"*

---

## Project Structure & Architecture

```
proof-of-work/
├── proof_of_work_demo.py           # 🧠 1. CORE PIPELINE: Multi-pass evaluation engine & CLI
│
├── examples/                       # 💡 2. API USAGE: Minimal developer quickstarts & prompts
│   ├── quickstart_agentic_video.py # Minimal 30-line script with media_processing="AGENTIC"
│   ├── custom_rubric_evaluation.py # Pydantic structured output evaluation
│   ├── prompts.py                  # Calibrated 5-dimension prompt templates
│   └── README.md                   # Developer API guide & parameters
│
├── src/                            # 🌐 3. WEB SHOWCASE: Interactive dashboard & workbench
│   ├── main.js                     # Application entry point
│   ├── sections/                   # Modular UI sections (Hero, Demo, Problem, Architecture, etc.)
│   ├── styles/                     # CSS design system (tokens, base, components, animations)
│   ├── data/                       # Config & benchmark telemetry
│   └── lib/                        # Animation engine (scroll reveal, progress, counters)
│
├── .agents/skills/proof_of_work/   # 🤖 AGENT SKILL: Native Antigravity workflow skill
├── blog.md                         # 📝 RESEARCH ESSAY: Comprehensive technical deep dive
└── cover.png                       # Visual cover asset
```

## License

[Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)
