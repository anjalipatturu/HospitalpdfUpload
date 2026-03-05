from openai import OpenAI

client = OpenAI(api_key="YOUR_KEY")

def analyze_text(text):
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "Analyze medical document."},
            {"role": "user", "content": text}
        ]
    )

    return response.choices[0].message.content