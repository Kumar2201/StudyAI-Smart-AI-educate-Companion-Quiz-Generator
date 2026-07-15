"""
Submit Quiz API endpoint.
Processes quiz submissions and calculates scores.
"""

import uuid
from flask import Blueprint, request, jsonify
from firebase_service import FirebaseService

# Create blueprint
submit_bp = Blueprint('submit', __name__, url_prefix='/api')

# Initialize services
firebase_service = FirebaseService()

@submit_bp.route('/submit-quiz', methods=['POST'])
def submit_quiz():
    """
    Submit quiz answers and get score
    
    Request body:
        {
            "quiz_id": "string",           // ID of the quiz
            "answers": [                   // Array of answers
                {
                    "question_index": 0,
                    "selected_option": "A"
                }
            ]
        }
    
    Returns:
        JSON response with score and feedback
    """
    try:
        # Validate request
        if not request.is_json:
            return jsonify({
                'success': False,
                'error': 'Content-Type must be application/json'
            }), 400
        
        data = request.get_json()
        
        if 'quiz_id' not in data:
            return jsonify({
                'success': False,
                'error': 'quiz_id is required'
            }), 400
        
        if 'answers' not in data or not isinstance(data['answers'], list):
            return jsonify({
                'success': False,
                'error': 'answers array is required'
            }), 400
        
        quiz_id = data['quiz_id']
        user_answers = data['answers']
        
        # Retrieve quiz from database
        quiz_data = get_quiz_data(quiz_id, firebase_service)
        
        if not quiz_data:
            return jsonify({
                'success': False,
                'error': 'Quiz not found'
            }), 404
        
        # Extract correct answers
        quiz = quiz_data.get('quiz', {})
        questions = quiz.get('questions', [])
        
        if not questions:
            return jsonify({
                'success': False,
                'error': 'Invalid quiz data'
            }), 500
        
        # Calculate score
        score = 0
        total_questions = len(questions)
        feedback = []
        
        for user_answer in user_answers:
            question_index = user_answer.get('question_index')
            selected_option = user_answer.get('selected_option', '').upper()
            
            if question_index is not None and 0 <= question_index < total_questions:
                question = questions[question_index]
                correct_answer = question.get('correct_answer', '').upper()
                is_correct = selected_option == correct_answer
                
                if is_correct:
                    score += 1
                
                feedback.append({
                    'question_index': question_index,
                    'selected': selected_option,
                    'correct': correct_answer,
                    'is_correct': is_correct,
                    'explanation': question.get('explanation', '')
                })
        
        # Calculate percentage
        percentage = (score / total_questions) * 100 if total_questions > 0 else 0
        
        # Store submission in database
        submission_id = str(uuid.uuid4())
        submission_data = {
            'id': submission_id,
            'quiz_id': quiz_id,
            'score': score,
            'total_questions': total_questions,
            'percentage': percentage,
            'feedback': feedback,
            'user_answers': user_answers
        }
        
        firebase_service.add_material({
            'id': submission_id,
            'type': 'submission',
            'data': submission_data,
            'created_at': firebase_service.db.ServerTimestamp() if firebase_service.use_firebase else None
        })
        
        # Update progress
        update_progress(firebase_service, quiz_data.get('material_id'), percentage)
        
        return jsonify({
            'success': True,
            'submission_id': submission_id,
            'score': score,
            'total_questions': total_questions,
            'percentage': round(percentage, 2),
            'feedback': feedback,
            'message': f'Quiz submitted successfully! Score: {score}/{total_questions}'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Error submitting quiz: {str(e)}'
        }), 500

def get_quiz_data(quiz_id, firebase_service):
    """
    Helper function to get quiz data from database
    """
    try:
        # Try to get from Firebase
        if firebase_service.use_firebase:
            doc = firebase_service.db.collection('materials').document(quiz_id).get()
            if doc.exists:
                return doc.to_dict().get('data', {})
        
        # Fallback to local storage
        if firebase_service.fallback_data and 'materials' in firebase_service.fallback_data:
            for material in firebase_service.fallback_data['materials']:
                if material.get('id') == quiz_id and material.get('type') == 'quiz':
                    return material.get('data', {})
        
        return None
    except:
        return None

def update_progress(firebase_service, material_id, score):
    """
    Update user progress in database
    """
    try:
        progress_data = {
            'material_id': material_id,
            'last_score': score,
            'last_attempt': firebase_service.db.ServerTimestamp() if firebase_service.use_firebase else None
        }
        
        if firebase_service.use_firebase:
            firebase_service.db.collection('progress').add(progress_data)
        else:
            # Fallback storage
            if 'progress' not in firebase_service.fallback_data:
                firebase_service.fallback_data['progress'] = {}
            firebase_service.fallback_data['progress'][material_id] = progress_data
            firebase_service._save_fallback_data()
    except:
        pass  # Silently fail for progress updates