/** Application Constants & Canonical Metadata. */

/** GitHub repository URL. */
export const REPO_URL = 'https://github.com/jigyasa-grover/proof-of-work';

/** Navigation links rendered in the top bar. */
export const NAV_LINKS = [
  { label: 'Studio', href: '#demo' },
  { label: 'Problem', href: '#problem' },
  { label: 'Engine', href: '#architecture' },
  { label: 'Use Cases', href: '#usecases' },
  { label: 'About', href: '#about', isAbout: true },
];

/** Official Google Launch & Announcement Links. */
export const LAUNCH_LINKS = {
  blog: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-agentic-video-in-gemini/',
  aiStudio: 'https://ai.google.dev',
  deepmind: 'https://deepmind.google/technologies/gemini/',
  developers: 'https://developers.google.com',
};

/** The five analysis dimensions with their metadata. */
export const DIMENSIONS = [
  { key: 'approach',  name: 'Approach Strategy',  weight: 25, icon: 'compass' },
  { key: 'debugging', name: 'Debugging Maturity',  weight: 25, icon: 'search' },
  { key: 'resources', name: 'Resource Usage',      weight: 20, icon: 'book' },
  { key: 'iteration', name: 'Code Iteration',      weight: 15, icon: 'code' },
  { key: 'time',      name: 'Time Management',     weight: 15, icon: 'clipboard' },
];

/** Sample results — ML assignment scenario (CNN image classifier).
 *  Scenario matches an AI/ML course context, authentic to the
 *  author's background as a Google Developer Expert in ML.
 */
export const SAMPLE_RESULTS = {
  scenario: {
    title: 'PyTorch CNN Feature Extraction & Parameter Tuning',
    course: 'Applied Deep Learning — Convolutional Neural Networks',
    duration: '31:00',
    framework: 'PyTorch / torchvision / JupyterLab / matplotlib',
    result: 'Complete CNN pipeline walkthrough with interactive parameter experimentation',
  },
  videoUrl: 'https://www.youtube.com/watch?v=3zT_QtIupkE',
  overallScore: 9.2,
  verdict: 'Verified Original Process',
  dimensions: [
    { score: 10, rating: 'Exceptional — Comprehensive CNN walkthrough covering convolution, ReLU, pooling, flattening, and dense layers with extensive visual diagrams and manual calculations (00:00–26:25)', gradient: 'var(--accent)', color: 'var(--accent)' },
    { score: 9, rating: 'Expert — Seamless code execution and parameter adjustments without runtime errors; tensor dimensions verified at each stage (26:25–30:17)', gradient: 'var(--accent)', color: 'var(--accent)' },
    { score: 10, rating: 'Original Work — Self-contained JupyterLab environment with zero external resources, no copy-paste, no AI assistance (26:24–30:17)', gradient: 'var(--accent)', color: 'var(--accent)' },
    { score: 8, rating: 'Strong — Iteratively altered kernel sizes (3×3 to 4×4) and strides (1, 2, 3, 4) to demonstrate dimension changes and feature map loss (28:32–30:16)', gradient: 'var(--accent)', color: 'var(--accent)' },
    { score: 9, rating: 'Well-Balanced — ~85% on thorough foundational concepts, ~15% on practical implementation and parameter tuning', gradient: 'var(--accent)', color: 'var(--accent)' },
  ],
  timeline: [
    { label: 'Intro & ANN vs CNN',           width: 20, color: '#253C2A' },
    { label: 'Convolution & Features',        width: 21, color: '#3E6B48' },
    { label: 'ReLU & Pooling',                width: 24, color: '#678D70' },
    { label: 'FC Layers & Classification',    width: 13, color: '#9AA982' },
    { label: 'Code Demo & Parameter Testing', width: 14, color: '#C29F54' },
  ],
  evidence: [
    { ts: '00:00', type: 'positive', title: 'ANN vs CNN Architecture', desc: 'Detailed spatial limitation analysis and convolution building blocks before code.' },
    { ts: '08:35', type: 'positive', title: 'Convolution Math', desc: 'Hand-calculated pixel feature map slide demonstrating dimensional grasp.' },
    { ts: '15:05', type: 'positive', title: 'Activation Reasoning', desc: 'Explained non-linear gating and feature map positive activation filtering.' },
    { ts: '26:25', type: 'positive', title: 'JupyterLab Live Demo', desc: 'Executed end-to-end PyTorch feature extraction on frog image sample.' },
    { ts: '28:32', type: 'positive', title: 'Parameter Sweeps', desc: 'Iteratively swept kernel sizes (3→4) and strides (1→4) to verify resolution.' },
  ],
  strengths: [
    'Rigorous conceptual breakdown before writing code',
    'Systematic kernel and stride hyperparameter tuning',
    '100% self-contained local JupyterLab execution',
  ],
  improvements: [
    'Live-code helper functions instead of running pre-loaded cells',
    'Demonstrate backward training pass alongside forward feature maps',
  ],
  tokenUsage: { agentic: '~50.9K', static: '~2.7M+' },
};
