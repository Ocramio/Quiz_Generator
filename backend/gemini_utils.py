
from google import genai
import logging

def quiz_gen(api_key, model, num_questions, topic, difficulty, language):
    try:
        client = genai.Client(api_key=api_key)
        
        prompt = f"""
        Generate a quiz on {topic} with {num_questions} multiple-choice questions at {difficulty} level{f" in {language}" if language else ""}. Return the response in valid JSON format following this exact structure:
        {{
        "quiz_title": "[Topic Name] Quiz",
        "questions": [
            {{
            "question_number": 1,
            "question_text": "Your question here?",
            "options": {{
                "a": "First option",
                "b": "Second option",
                "c": "Third option",
                "d": "Fourth option",
                "e": "Fifth option"
            }},
            "correct_answer": ["a"],
            "explanation": "Detailed explanation of why this answer is correct and why other options are incorrect."
            }}
        ]
        }}
        Requirements:
        - Each question must have exactly 5 options (a, b, c, d, e)
        - The "correct_answer" field must be an array containing one or more letters (for multiple correct answers)
        - Include a clear, educational explanation for each answer
        - Ensure questions are diverse and cover different aspects of the topic
        - Make sure the JSON is valid and properly formatted
        - Questions should be challenging but fair
        - Difficulty level: {difficulty} - Adjust question complexity accordingly (intern=basic concepts, junior=fundamental knowledge, regular=practical application, senior=advanced understanding, expert=deep technical expertise)
        {f"- Generate all content (questions, options, explanations) in {language} language" if language else ""}
        """

        response = client.models.generate_content(
            model= model, #"gemini-3.1-flash-lite"
            contents=prompt
        )
        return response
    except Exception as e:
        logging.error(f"Error Generating quiz: {e}")