from openai import OpenAI

client = OpenAI(
    api_key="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"
)

response = client.chat.completions.create(
    model="gpt-4.1-mini",
    messages=[
        {"role": "system", "content": "Ты полезный ассистент"},
        {"role": "user", "content": "Привет, что ты умеешь?"}
    ]
)

print(response.choices[0].message.content)