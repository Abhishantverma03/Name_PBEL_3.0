import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

def get_response(user_message):
    try:
        response = client.models.generate_content(
            model="gemini-flash-latest",
            contents=user_message
        )
        return response.text
    except Exception as e:
        return f"Error: {e}"