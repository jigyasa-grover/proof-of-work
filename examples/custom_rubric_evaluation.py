#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Custom Rubric Evaluation with Structured JSON
=============================================
Demonstrates how to evaluate a coding screen recording against custom
grading criteria using Gemini's Agentic Video Understanding paired with
Pydantic structured output.

Prerequisites:
    pip install google-genai pydantic
    export GEMINI_API_KEY="your-api-key-here"

Usage:
    python examples/custom_rubric_evaluation.py
"""

import os
import sys
from typing import List
from pydantic import BaseModel, Field
from google import genai
from google.genai import types

# 1. Define custom evaluation schema
class RubricDimension(BaseModel):
    dimension_name: str = Field(description="e.g. Planning Depth, Debugging Maturity")
    score: int = Field(description="Score from 1 to 10")
    evidence: str = Field(description="Observations backed by timestamp citations")

class ProcessEvaluationReport(BaseModel):
    overall_score: float = Field(description="Overall rating from 1.0 to 10.0")
    verdict: str = Field(description="Original Work / Heavy AI Generation / Needs Review")
    dimensions: List[RubricDimension]
    strengths: List[str]
    improvement_areas: List[str]

# 2. Check API key
API_KEY = os.environ.get("GEMINI_API_KEY")
if not API_KEY:
    print("Error: GEMINI_API_KEY environment variable is not set.", file=sys.stderr)
    sys.exit(1)

client = genai.Client(api_key=API_KEY)
VIDEO_URL = "https://www.youtube.com/watch?v=3zT_QtIupkE"

PROMPT = """
You are an expert technical interviewer evaluating a recorded engineering session.
Grade the developer on two key dimensions:
1. Planning & Problem Decomposition: Did they write notes/diagrams before coding?
2. Debugging & Iteration: How did they investigate errors and tune hyperparameters?
"""

print("Evaluating session against custom rubric...")

response = client.models.generate_content(
    model="gemini-3.7-flash",
    contents=[
        types.Part.from_uri(file_uri=VIDEO_URL, mime_type="video/*"),
        PROMPT,
    ],
    config=types.GenerateContentConfig(
        temperature=0.2,
        media_processing="AGENTIC",
        response_mime_type="application/json",
        response_schema=ProcessEvaluationReport,
    ),
)

print("\n" + "=" * 60)
print("STRUCTURED EVALUATION REPORT (JSON)")
print("=" * 60)
print(response.text)
