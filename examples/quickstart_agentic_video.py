#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Quickstart: Gemini Agentic Video Understanding
==============================================
Minimal, runnable example showing how to evaluate a video using Google's
official `google-genai` SDK with `media_processing="AGENTIC"`.

Prerequisites:
    pip install google-genai
    export GEMINI_API_KEY="your-api-key-here"

Usage:
    python examples/quickstart_agentic_video.py
"""

import os
import sys
from google import genai
from google.genai import types

# 1. Verify API key
API_KEY = os.environ.get("GEMINI_API_KEY")
if not API_KEY:
    print("Error: GEMINI_API_KEY environment variable is not set.", file=sys.stderr)
    print("Set it via: export GEMINI_API_KEY='your-key'", file=sys.stderr)
    sys.exit(1)

# 2. Initialize the client
client = genai.Client(api_key=API_KEY)

# 3. Target video URL (supports YouTube URLs and Google AI Studio File API URIs)
VIDEO_URL = "https://www.youtube.com/watch?v=3zT_QtIupkE"

# 4. Prompt focusing on problem-solving process
PROMPT = """
Analyze this coding video and evaluate the problem-solving process:
1. Identify the distinct phases (planning, implementation, testing, debugging).
2. Note whether the developer planned before writing code.
3. Provide timestamped citations for key milestones.
"""

print("Sending request to Gemini 3.7 Flash with Agentic Video Understanding...")

# 5. Execute generation with media_processing="AGENTIC"
response = client.models.generate_content(
    model="gemini-3.7-flash",
    contents=[
        types.Part.from_uri(file_uri=VIDEO_URL, mime_type="video/*"),
        PROMPT,
    ],
    config=types.GenerateContentConfig(
        temperature=0.2,
        media_processing="AGENTIC",  # Enables dynamic timeline navigation
    ),
)

# 6. Display output & token telemetry
print("\n" + "=" * 60)
print("ANALYSIS RESULTS")
print("=" * 60)
print(response.text)

if response.usage_metadata:
    print("\n" + "-" * 60)
    print("TOKEN TELEMETRY")
    print(f"  Prompt Tokens:     {response.usage_metadata.prompt_token_count:,}")
    print(f"  Candidates Tokens: {response.usage_metadata.candidates_token_count:,}")
    print(f"  Total Tokens:      {response.usage_metadata.total_token_count:,}")
    print("-" * 60)
