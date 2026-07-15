"""
Get Schedule API endpoint.
Generates and retrieves 7-day study schedules.
"""

import uuid
import json
from datetime import datetime, timedelta
from flask import Blueprint, request, jsonify
from groq_service import GroqService
from firebase_service import FirebaseService
from prompt_templates import get_schedule_prompt

# Create blueprint
schedule_bp = Blueprint('schedule', __name__, url_prefix='/api')

# Initialize services
groq_service = GroqService()
firebase_service = FirebaseService()

@schedule_bp.route('/get-schedule', methods=['POST'])
def get_schedule():
    """
    Generate or retrieve a 7-day study schedule
    
    Request body:
        {
            "material_id": "string",   // ID of the material
            "study_hours": 2           // Optional: hours to study per day (default: 2)
        }
    
    Returns:
        JSON response with 7-day schedule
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
        study_hours = data.get('study_hours', 2)
        
        # Validate study hours
        if study_hours < 1 or study_hours > 8:
            return jsonify({
                'success': False,
                'error': 'Study hours must be between 1 and 8'
            }), 400
        
        # Check if schedule already exists for this material
        existing_schedule = get_existing_schedule(material_id, firebase_service)
        if existing_schedule:
            return jsonify({
                'success': True,
                'schedule_id': existing_schedule.get('id'),
                'schedule': existing_schedule.get('schedule'),
                'message': 'Retrieved existing schedule'
            }), 200
        
        # Retrieve material text
        material_text = get_material_text(material_id, firebase_service)
        
        if not material_text:
            return jsonify({
                'success': False,
                'error': 'Material not found or empty'
            }), 404
        
        # Generate schedule using Groq
        prompt = get_schedule_prompt(material_text, study_hours)
        schedule_json = groq_service.generate_schedule(prompt)
        
        if not schedule_json:
            return jsonify({
                'success': False,
                'error': 'Failed to generate schedule'
            }), 500
        
        # Parse the JSON response
        try:
            if isinstance(schedule_json, str):
                schedule = json.loads(schedule_json)
            else:
                schedule = schedule_json
        except json.JSONDecodeError:
            return jsonify({
                'success': False,
                'error': 'Invalid JSON format from AI service'
            }), 500
        
        # Add dates to the schedule
        start_date = datetime.now()
        schedule_with_dates = add_dates_to_schedule(schedule, start_date)
        
        # Store schedule in database
        schedule_id = str(uuid.uuid4())
        schedule_data = {
            'id': schedule_id,
            'material_id': material_id,
            'schedule': schedule_with_dates,
            'study_hours': study_hours,
            'start_date': start_date.isoformat(),
            'format': 'json'
        }
        
        firebase_service.add_material({
            'id': schedule_id,
            'type': 'schedule',
            'data': schedule_data,
            'created_at': firebase_service.db.ServerTimestamp() if firebase_service.use_firebase else None
        })
        
        return jsonify({
            'success': True,
            'schedule_id': schedule_id,
            'schedule': schedule_with_dates,
            'study_hours': study_hours,
            'start_date': start_date.isoformat(),
            'message': '7-day study schedule generated successfully'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Error generating schedule: {str(e)}'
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

def get_existing_schedule(material_id, firebase_service):
    """
    Check if a schedule already exists for this material
    """
    try:
        # Try to get from Firebase
        if firebase_service.use_firebase:
            docs = firebase_service.db.collection('materials').where('type', '==', 'schedule').where('material_id', '==', material_id).get()
            for doc in docs:
                return doc.to_dict().get('data', {})
        
        # Fallback to local storage
        if firebase_service.fallback_data and 'materials' in firebase_service.fallback_data:
            for material in firebase_service.fallback_data['materials']:
                if material.get('type') == 'schedule' and material.get('data', {}).get('material_id') == material_id:
                    return material.get('data', {})
        
        return None
    except:
        return None

def add_dates_to_schedule(schedule, start_date):
    """
    Add actual dates to the schedule days
    """
    if isinstance(schedule, dict) and 'days' in schedule:
        for i, day in enumerate(schedule['days']):
            current_date = start_date + timedelta(days=i)
            day['date'] = current_date.strftime('%Y-%m-%d')
            day['day_of_week'] = current_date.strftime('%A')
    
    return schedule