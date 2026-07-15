"""
Generate Quiz API endpoint.
Creates JSON quizzes from study materials using Groq API.
"""

import uuid
import json
from flask import Blueprint, request, jsonify
from groq_service import GroqService
from firebase_service import FirebaseService
from prompt_templates import get_quiz_prompt

# Create blueprint
quiz_bp = Blueprint('quiz', __name__, url_prefix='/api')

# Initialize services
groq_service = GroqService()
firebase_service = FirebaseService()

@quiz_bp.route('/generate-quiz', methods=['POST'])
def generate_quiz():
    """
    Generate a quiz from uploaded material
    
    Request body:
        {
            "material_id": "string",  // ID of the material
            "num_questions": 10       // Optional: number of questions (default: 10)
        }
    
    Returns:
        JSON response with generated quiz
    """
    try:
        # Validate request
        if not request.is_json:
            return jsonify({
                'success': False,
                'error': 'Content-Type must be application/json'
            }), 400
        
        data = request.get_json()
        
        if 'material_id' not in data:
            return jsonify({
                'success': False,
                'error': 'material_id is required'
            }), 400
        
        material_id = data['material_id']
        num_questions = data.get('num_questions', 10)
        
        # Validate number of questions
        if num_questions < 1 or num_questions > 30:
            return jsonify({
                'success': False,
                'error': 'Number of questions must be between 1 and 30'
            }), 400
        
        # Retrieve material text
        material_text = get_material_text(material_id, firebase_service)
        
        if not material_text:
            return jsonify({
                'success': False,
                'error': 'Material not found or empty'
            }), 404
        
        # Generate quiz using Groq
        prompt = get_quiz_prompt(material_text, num_questions)
        quiz_json = groq_service.generate_quiz(prompt)
        
        if not quiz_json:
            return jsonify({
                'success': False,
                'error': 'Failed to generate quiz'
            }), 500
        
        # Parse the JSON response
        try:
            if isinstance(quiz_json, str):
                quiz = json.loads(quiz_json)
            else:
                quiz = quiz_json
        except json.JSONDecodeError:
            return jsonify({
                'success': False,
                'error': 'Invalid JSON format from AI service'
            }), 500
        
        # Store quiz in database
        quiz_id = str(uuid.uuid4())
        quiz_data = {
            'id': quiz_id,
            'material_id': material_id,
            'quiz': quiz,
            'num_questions': len(quiz.get('questions', [])),
            'format': 'json'
        }
        
        firebase_service.add_material({
            'id': quiz_id,
            'type': 'quiz',
            'data': quiz_data,
            'created_at': firebase_service.db.ServerTimestamp() if firebase_service.use_firebase else None
        })
        
        return jsonify({
            'success': True,
            'quiz_id': quiz_id,
            'quiz': quiz,
            'num_questions': len(quiz.get('questions', [])),
            'message': f'Generated {len(quiz.get("questions", []))} questions successfully'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Error generating quiz: {str(e)}'
        }), 500

def get_material_text(material_id, firebase_service):
    """
    Helper function to get material text from database
    """
    try:
        # Try to get from Firebase
        if firebase_service.use_firebase:
            doc = firebase_service.db.collection('materials').document(material_id).get()
            if doc.exists:
                return doc.to_dict().get('text', '')
        
        # Fallback to local storage
        if firebase_service.fallback_data and 'materials' in firebase_service.fallback_data:
            for material in firebase_service.fallback_data['materials']:
                if material.get('id') == material_id:
                    return material.get('text', '')
        
        return None
    except:
        return None