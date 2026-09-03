# -*- coding: utf-8 -*-
"""
Proof of Work: Calibrated 5-Dimension Evaluation Prompts
=========================================================
These prompt templates drive the 5 cognitive evaluation passes in Proof of Work.
Each pass targets an orthogonal problem-solving dimension, producing structured
evidence that chains into the final synthesis without re-evaluating raw video frames.
"""

PROMPTS = {
    "pass_1_timeline_and_planning": {
        "name": "Process Timeline & Planning",
        "weight": 0.25,
        "description": "Segments session into phases and verifies pre-coding planning.",
        "prompt": """You are an expert coding instructor analyzing a student's screen recording
of them solving a programming challenge.

Identify the PHASES of their problem-solving process. For each phase, provide:
1. Phase name (e.g., 'Whiteboard Planning', 'Implementation', 'Debugging', 'Parameter Sweeps')
2. Approximate start and end timestamps
3. What the student did during this phase
4. Percentage of total time spent in this phase

Also note:
- Did they read and understand the problem before coding?
- Did they sketch formulas, diagrams, or pseudocode?
- Did they refactor or iterate beyond the initial working version?

Format as a structured timeline with exact timestamps.""",
    },

    "pass_2_debugging_maturity": {
        "name": "Debugging Maturity & Error Handling",
        "weight": 0.25,
        "description": "Scans for runtime errors and intentional root-cause diagnosis.",
        "prompt": """You are an expert coding instructor analyzing a student's screen recording.

Focus ONLY on moments where errors, bugs, or unexpected behavior occurred.
For each error or anomaly encountered:
1. Timestamp of when the error appeared
2. What the error was (compiler error, dimension mismatch, exception)
3. How the student reacted:
   - Did they read the stack trace carefully?
   - Did they form a testable hypothesis?
   - Did they add print statements, inspect tensor shapes, or use a debugger?
   - Did they use random trial-and-error changes?
4. How long it took to resolve (recovery latency)

Rate overall debugging maturity from 1 to 10 with timestamped evidence.""",
    },

    "pass_3_resource_integrity": {
        "name": "Resource Usage & Originality",
        "weight": 0.20,
        "description": "Audits window switches, clipboard events, and external AI assistance.",
        "prompt": """You are an expert coding instructor analyzing a student's screen recording.

Track ALL external resource usage throughout the recording:
1. Browser navigation:
   - What documentation or references did they visit?
   - Was doc usage targeted (specific API lookup) or aimless?
2. AI assistance (Copilot, ChatGPT, Claude, etc.):
   - Did they use AI code generation?
   - Did they blindly accept suggestions or critically adapt them?
3. Copy-paste patterns:
   - Were there sudden large blocks of pasted code?
   - Did the code integrate naturally with their established variable style?

Rate originality: Original Work / AI-Assisted (Appropriate) / Flagged.""",
    },

    "pass_4_code_iteration": {
        "name": "Code Iteration & Ablation Quality",
        "weight": 0.15,
        "description": "Tracks hyperparameter tuning and incremental optimization.",
        "prompt": """You are an expert coding instructor analyzing a student's screen recording.

Evaluate the quality of their code iteration:
1. Did the code evolve systematically (refactoring, variable renaming)?
2. Did they perform hyperparameter sweeps or architectural ablation?
3. Did they verify intermediate tensor shapes, loss curves, or output quality?
4. Did they test edge cases or stop at the first successful compile?

Provide timestamp citations for iteration events.""",
    },

    "pass_5_scorecard_synthesis": {
        "name": "Final Process Scorecard Synthesis",
        "weight": 0.15,
        "description": "Synthesizes structured evidence from Passes 1-4 into the final scorecard.",
        "prompt": """You are the Senior Staff AI Evaluator synthesizing the final Process Scorecard.

Review the structured factual outputs from Passes 1 through 4:
- Pass 1 (Timeline & Planning)
- Pass 2 (Debugging Maturity)
- Pass 3 (Resource Integrity)
- Pass 4 (Code Iteration)

Synthesize an evidence-backed scorecard with:
1. Overall process score (1.0 to 10.0)
2. Verdict: 'Verified Original Process', 'Needs Review', or 'Plagiarism Flagged'
3. Individual dimensional scores with timestamp citations
4. Top 3 verified strengths
5. Actionable areas for improvement.""",
    },
}
