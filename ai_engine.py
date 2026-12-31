
from google import genai
from dotenv import load_dotenv
import os
import json

load_dotenv()

# Load all available API keys
API_KEYS = [
    os.getenv("GEMINI_API_KEY_1"),
    os.getenv("GEMINI_API_KEY_2"),
    os.getenv("GEMINI_API_KEY_3")
]

API_KEYS = [key for key in API_KEYS if key]


def generate_with_fallback(prompt, config=None):
    if not API_KEYS:
        raise RuntimeError("No Gemini API keys configured.")

    errors = []

    for index, key in enumerate(API_KEYS, start=1):
        try:
            client = genai.Client(api_key=key)

            response = client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt,
                config=config
            )

            return response.text

        except Exception as e:
            print(f"Gemini API key {index} failed: {e}")
            errors.append(str(e))
            continue

    raise RuntimeError(
        "All Gemini API keys failed. " + " | ".join(errors)
    )


def generate_question(domain, level):
    prompt = f"""
    You are a professional interview panel.

    Ask one {level} level interview question for {domain}.
    Only ask the question.
    """

    return generate_with_fallback(prompt)


def evaluate_answer(question, user_answer):
    prompt = f"""
    You are an interview evaluator.

    Question: {question}
    Candidate Answer: {user_answer}

    Respond ONLY in valid JSON format:
    {{
        "score": number (0-10),
        "strengths": "text",
        "weaknesses": "text",
        "ideal_answer": "text"
    }}
    """

    response = generate_with_fallback(
        prompt,
        config={
            "response_mime_type": "application/json"
        }
    )

    return json.loads(response)
