"""
Generate Flashcards API endpoint.
Creates JSON flashcards from study materials using Groq API.
"""

import uuid
import json
from flask import Blueprint, request, jsonify
from groq_service import GroqService
from firebase_service import FirebaseService
from prompt_templates import get_flashcards_prompt

# Create blueprint
flashcards_bp = Blueprint('flashcards', __name__, url_prefix='/api')

# Initialize services
groq_service = GroqService()
firebase_service = FirebaseService()

@flashcards_bp.route('/generate-flashcards', methods=['POST'])
def generate_flashcards():
    """
    Generate flashcards from uploaded material
    
    Request body:
        {
            "material_id": "string",  // ID of the material
            "num_cards": 10           // Optional: number of flashcards (default: 10)
        }
    
    Returns:
        JSON response with generated flashcards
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
        num_cards = data.get('num_cards', 10)
        
        # Validate number of cards
        if num_cards < 1 or num_cards > 50:
            return jsonify({
                'success': False,
                'error': 'Number of flashcards must be between 1 and 50'
            }), 400
        
        # Retrieve material text
        material_text = get_material_text(material_id, firebase_service)
        
        if not material_text:
            return jsonify({
                'success': False,
                'error': 'Material not found or empty'
            }), 404
        
        # Generate flashcards using Groq
        prompt = get_flashcards_prompt(material_text, num_cards)
        flashcards_json = groq_service.generate_flashcards(prompt)
        
        if not flashcards_json:
            return jsonify({
                'success': False,
                'error': 'Failed to generate flashcards'
            }), 500
        
        # Parse the JSON response
        try:
            # If it's a string, parse it; if it's already a dict, use it directly
            if isinstance(flashcards_json, str):
                flashcards = json.loads(flashcards_json)
            else:
                flashcards = flashcards_json
        except json.JSONDecodeError:
            return jsonify({
                'success': False,
                'error': 'Invalid JSON format from AI service'
            }), 500
        
        # Store flashcards in database
        flashcards_id = str(uuid.uuid4())
        flashcards_data = {
            'id': flashcards_id,
            'material_id': material_id,
            'flashcards': flashcards,
            'num_cards': len(flashcards.get('flashcards', [])),
            'format': 'json'
        }
        
        firebase_service.add_material({
            'id': flashcards_id,
            'type': 'flashcards',
            'data': flashcards_data,
            'created_at': firebase_service.db.ServerTimestamp() if firebase_service.use_firebase else None
        })
        
        return jsonify({
            'success': True,
            'flashcards_id': flashcards_id,
            'flashcards': flashcards,
            'num_cards': len(flashcards.get('flashcards', [])),
            'message': f'Generated {len(flashcards.get("flashcards", []))} flashcards successfully'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Error generating flashcards: {str(e)}'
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