from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import json
import requests
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

SYSTEM_PROMPT = """You are an expert QA engineer specializing in software functional testing.
When given either a natural language description or Python code, generate comprehensive, well-structured functional test cases.

Each test case must follow this EXACT JSON structure:
{
  "test_cases": [
    {
      "id": "TC001",
      "title": "Short test case title",
      "description": "What this test validates",
      "preconditions": ["list", "of", "preconditions"],
      "steps": ["Step 1: ...", "Step 2: ..."],
      "expected_result": "What should happen",
      "category": "Positive | Negative | Edge Case | Boundary",
      "priority": "High | Medium | Low"
    }
  ],
  "summary": {
    "total": 0,
    "positive": 0,
    "negative": 0,
    "edge_cases": 0,
    "boundary": 0
  }
}

Generate a minimum of 8-12 test cases covering: happy paths, error handling, edge cases, boundary values, and invalid inputs.
Return ONLY valid JSON. No markdown, no explanation outside the JSON."""


def call_openai(user_content: str) -> dict:
    response = requests.post(
        "https://api.openai.com/v1/chat/completions",
        headers={
            "Authorization": f"Bearer {OPENAI_API_KEY}",
            "Content-Type": "application/json"
        },
        json={
            "model": "gpt-4o",
            "messages": [
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": user_content}
            ],
            "temperature": 0.3,
            "response_format": {"type": "json_object"}
        }
    )
    response.raise_for_status()
    return json.loads(response.json()["choices"][0]["message"]["content"])


@app.route("/api/generate/description", methods=["POST"])
def generate_from_description():
    data = request.get_json()
    if not data or not data.get("description"):
        return jsonify({"error": "Missing 'description' field"}), 400

    description = data["description"].strip()
    if len(description) < 10:
        return jsonify({"error": "Description too short. Please provide more detail."}), 400

    prompt = f"""Generate functional QA test cases for the following feature/functionality:

DESCRIPTION:
{description}

Generate thorough test cases covering all scenarios."""

    result = call_openai(prompt)
    return jsonify(result)


@app.route("/api/generate/code", methods=["POST"])
def generate_from_code():
    data = request.get_json()
    if not data or not data.get("code"):
        return jsonify({"error": "Missing 'code' field"}), 400

    code = data["code"].strip()
    if len(code) < 10:
        return jsonify({"error": "Code too short."}), 400

    extra_context = data.get("context", "")
    context_block = f"\nADDITIONAL CONTEXT:\n{extra_context}" if extra_context else ""

    prompt = f"""Analyze the following Python code and generate comprehensive functional QA test cases:

PYTHON CODE:
```python
{code}
```{context_block}

Generate thorough test cases based on the logic, inputs, outputs, and potential failure points of this code."""

    result = call_openai(prompt)
    return jsonify(result)


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "message": "TestForge API is running"})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
