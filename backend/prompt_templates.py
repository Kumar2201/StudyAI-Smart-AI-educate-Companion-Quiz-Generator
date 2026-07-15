"""
Prompt templates for Groq API calls.
Contains structured prompts for different AI generation tasks.
"""

def get_summary_prompt(text):
    """Generate prompt for creating a Markdown summary"""
    return f"""
    Create a comprehensive Markdown summary of the following study material.
    
    Requirements:
    1. Use proper Markdown formatting (headings, bullet points, bold text)
    2. Include key concepts, definitions, and main ideas
    3. Organize information logically
    4. Add an executive summary at the beginning
    5. Highlight important terms and concepts
    
    Material:
    {text}
    
    Format the response as a well-structured Markdown document.
    """

def get_flashcards_prompt(text, num_cards):
    """Generate prompt for creating flashcards"""
    return f"""
    Create exactly {num_cards} flashcards for studying based on the following material.
    
    Requirements:
    1. Each flashcard should have:
       - "front": The question or term to study
       - "back": The answer or definition
       - "topic": The main topic category
       - "difficulty": "easy", "medium", or "hard"
    2. Cover the most important concepts
    3. Mix different difficulty levels
    4. Include definitions, key terms, and important facts
    
    Material:
    {text}
    
    Return the response as a JSON object with the following structure:
    {{
        "flashcards": [
            {{
                "front": "question or term",
                "back": "answer or definition",
                "topic": "topic name",
                "difficulty": "easy/medium/hard"
            }}
        ]
    }}
    """

def get_quiz_prompt(text, num_questions):
    """Generate prompt for creating a quiz"""
    return f"""
    Create exactly {num_questions} multiple-choice questions based on the following material.
    
    Requirements:
    1. Each question should have:
       - "question": The question text
       - "options": Array of 4 possible answers (A, B, C, D)
       - "correct_answer": The correct option letter (A, B, C, or D)
       - "explanation": Brief explanation of why the answer is correct
       - "topic": The topic category
       - "difficulty": "easy", "medium", or "hard"
    2. Include a mix of easy, medium, and hard questions
    3. Cover all important topics proportionally
    4. Make options plausible to encourage critical thinking
    
    Material:
    {text}
    
    Return the response as a JSON object with the following structure:
    {{
        "title": "Quiz Title",
        "questions": [
            {{
                "question": "Question text?",
                "options": ["A. Option 1", "B. Option 2", "C. Option 3", "D. Option 4"],
                "correct_answer": "A",
                "explanation": "Explanation text",
                "topic": "topic name",
                "difficulty": "easy/medium/hard"
            }}
        ]
    }}
    """

def get_schedule_prompt(text, study_hours):
    """Generate prompt for creating a 7-day study schedule"""
    return f"""
    Create a 7-day study schedule for the following material, with {study_hours} hours of study per day.
    
    Requirements:
    1. Each day should have:
       - "topic": Main topic for the day
       - "activities": Array of specific study activities with time slots
       - "break_times": Suggested break times
       - "estimated_hours": Total study time for the day
       - "key_goals": Learning objectives to achieve
       - "materials_needed": Required resources
       - "tips": Study tips for the day
    2. Progress logically from basic to advanced concepts
    3. Include review sessions on day 7
    4. Balance the workload across all days
    
    Material:
    {text}
    
    Return the response as a JSON object with the following structure:
    {{
        "title": "7-Day Study Plan",
        "days": [
            {{
                "day": 1,
                "topic": "Topic for day 1",
                "activities": [
                    {{
                        "time": "9:00 AM - 10:30 AM",
                        "activity": "Activity description",
                        "notes": "Additional notes"
                    }}
                ],
                "break_times": ["10:30 AM - 10:45 AM"],
                "estimated_hours": {study_hours},
                "key_goals": ["Goal 1", "Goal 2"],
                "materials_needed": ["Material 1", "Material 2"],
                "tips": ["Tip 1", "Tip 2"]
            }}
        ]
    }}
    """