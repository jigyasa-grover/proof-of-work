# Gemini Agentic Video Understanding — Developer Examples

This directory contains standalone, minimal, and fully runnable Python examples demonstrating how to evaluate technical videos using Google's **Gemini 3.7 Flash** with **Agentic Video Understanding**.

---

## What is Agentic Video Understanding?

Standard multimodal video processing ingests entire video files frame-by-frame at a fixed rate (1 FPS default). For a 30-minute video, that consumes **~2.7 million tokens**.

With **Agentic Video Understanding** (`media_processing="AGENTIC"`), Gemini navigates the video timeline as an active agent:
1. **Transcript-First**: Reads timestamped audio/speech transcripts to locate conceptual boundaries before loading visual frames.
2. **Dynamic Sampling**: Adaptively requests frames only around moments of interest (terminal execution, code edits, diagramming) while skimming static slides.
3. **Efficiency**: Yields **up to 88% lower token consumption** (Google benchmark) and **98.1% reduction** on our measured 31-minute session.

---

## Files in this Directory

| File | Description |
| :--- | :--- |
| [`quickstart_agentic_video.py`](./quickstart_agentic_video.py) | Minimal 30-line script showing how to call Gemini with `media_processing="AGENTIC"`. |
| [`custom_rubric_evaluation.py`](./custom_rubric_evaluation.py) | How to evaluate videos against custom criteria using Pydantic structured schemas. |
| [`prompts.py`](./prompts.py) | The 5 cognitive evaluation prompt templates used in Proof of Work. |

---

## Quickstart Setup

### 1. Install Dependencies
```bash
pip install google-genai pydantic
```
*Or using uv:*
```bash
uv pip install google-genai pydantic
```

### 2. Set API Key
```bash
export GEMINI_API_KEY="your-gemini-api-key"
```

### 3. Run the Examples
```bash
# Minimal quickstart
python examples/quickstart_agentic_video.py

# Custom rubric with structured JSON output
python examples/custom_rubric_evaluation.py
```

---

## Key API Parameter

To activate Agentic Video Understanding, specify `media_processing="AGENTIC"` in `types.GenerateContentConfig`:

```python
from google import genai
from google.genai import types

client = genai.Client()

response = client.models.generate_content(
    model="gemini-3.7-flash",
    contents=[
        types.Part.from_uri(file_uri="https://www.youtube.com/watch?v=...", mime_type="video/*"),
        "Analyze the problem-solving methodology in this coding session.",
    ],
    config=types.GenerateContentConfig(
        temperature=0.2,
        media_processing="AGENTIC",  # <── Activates agentic video understanding
    ),
)

print(response.text)
print(f"Tokens consumed: {response.usage_metadata.total_token_count}")
```
