"""
Generate Summary API endpoint.
Creates Markdown summaries from study materials using Groq API.
"""

import uuid
from flask import Blueprint, request, jsonify
from groq_service import GroqService
from firebase_service import FirebaseService
from prompt_templates import get_summary_prompt

# Create blueprint
summary_bp = Blueprint('summary', __name__, url_prefix='/api')

# Initialize services
groq_service = GroqService()
firebase_service = FirebaseService()

@summary_bp.route('/generate-summary', methods=['POST'])
def generate_summary():
    """
    Generate a summary from uploaded material
    
    Request body:
        {
            "material_id": "string"  // ID of the material to summarize
        }
    
    Returns:
        JSON response with generated summary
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
        
        # Retrieve material from database
        # Note: In production, you'd fetch from Firebase
        # For now, we'll use a mock or fetch from fallback
        material_text = get_material_text(material_id, firebase_service)
        
        if not material_text:
            return jsonify({
                'success': False,
                'error': 'Material not found or empty'
            }), 404
        
        # Generate summary using Groq
        prompt = get_summary_prompt(material_text)
        summary = groq_service.generate_summary(prompt)
        
        if not summary:
            return jsonify({
                'success': False,
                'error': 'Failed to generate summary'
            }), 500
        
        # Store summary in database
        summary_id = str(uuid.uuid4())
        summary_data = {
            'id': summary_id,
            'material_id': material_id,
            'summary': summary,
            'format': 'markdown'
        }
        
        firebase_service.add_summary(summary_data)
        
        return jsonify({
            'success': True,
            'summary_id': summary_id,
            'summary': summary,
            'message': 'Summary generated successfully'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Error generating summary: {str(e)}'
        }), 500

def get_material_text(material_id, firebase_service):
    """
    Helper function to get material text from database
    In production, implement proper fetching logic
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