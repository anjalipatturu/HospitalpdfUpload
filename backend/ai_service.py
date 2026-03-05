import google.generativeai as genai
import os

genai.configure(api_key="YOUR_GEMINI_API_KEY")

model = genai.GenerativeModel("gemini-1.5-flash")

def analyze_with_ai(text):

    prompt = f"""
    You are a medical case verification AI.

    Analyze this hospital case and return:

    1. Disease name
    2. Estimated cost
    3. Emergency level (Low/Medium/High)
    4. Short summary for fundraising

    Text:
    {text}

    Return response in JSON format.
    """

    response = model.generate_content(prompt)

    return response.text