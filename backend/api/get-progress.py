"""
Get Progress API endpoint.
Retrieves user progress and statistics.
"""

from flask import Blueprint, request, jsonify
from firebase_service import FirebaseService

# Create blueprint
progress_bp = Blueprint('progress', __name__, url_prefix='/api')

# Initialize services
firebase_service = FirebaseService()

@progress_bp.route('/get-progress', methods=['GET'])
def get_progress():
    """
    Get user progress for all materials
    
    Query parameters:
        material_id: Optional - get progress for specific material
    
    Returns:
        JSON response with progress data
    """
    try:
        material_id = request.args.get('material_id')
        
        if material_id:
            # Get progress for specific material
            progress = get_progress_for_material(material_id, firebase_service)
            
            if not progress:
                return jsonify({
                    'success': True,
                    'progress': None,
                    'message': 'No progress found for this material'
                }), 200
            
            return jsonify({
                'success': True,
                'progress': progress,
                'message': 'Progress retrieved successfully'
            }), 200
        else:
            # Get all progress
            all_progress = get_all_progress(firebase_service)
            
            # Calculate overall statistics
            total_materials = len(all_progress)
            if total_materials > 0:
                avg_score = sum(p.get('last_score', 0) for p in all_progress) / total_materials
                completed = sum(1 for p in all_progress if p.get('last_score', 0) >= 70)
                completion_rate = (completed / total_materials) * 100
            else:
                avg_score = 0
                completed = 0
                completion_rate = 0
            
            return jsonify({
                'success': True,
                'progress': all_progress,
                'statistics': {
                    'total_materials': total_materials,
                    'average_score': round(avg_score, 2),
                    'completed': completed,
                    'completion_rate': round(completion_rate, 2)
                },
                'message': 'Progress retrieved successfully'
            }), 200
            
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Error getting progress: {str(e)}'
        }), 500

def get_progress_for_material(material_id, firebase_service):
    """
    Get progress for a specific material
    """
    try:
        # Try to get from Firebase
        if firebase_service.use_firebase:
            docs = firebase_service.db.collection('progress').where('material_id', '==', material_id).order_by('last_attempt', direction='DESCENDING').limit(1).get()
            for doc in docs:
                return doc.to_dict()
        
        # Fallback to local storage
        if firebase_service.fallback_data and 'progress' in firebase_service.fallback_data:
            if material_id in firebase_service.fallback_data['progress']:
                return firebase_service.fallback_data['progress'][material_id]
        
        return None
    except:
        return None

def get_all_progress(firebase_service):
    """
    Get all progress data
    """
    try:
        progress_list = []
        
        # Try to get from Firebase
        if firebase_service.use_firebase:
            docs = firebase_service.db.collection('progress').get()
            for doc in docs:
                progress_data = doc.to_dict()
                progress_data['id'] = doc.id
                progress_list.append(progress_data)
            return progress_list
        
        # Fallback to local storage
        if firebase_service.fallback_data and 'progress' in firebase_service.fallback_data:
            for material_id, data in firebase_service.fallback_data['progress'].items():
                data['material_id'] = material_id
                progress_list.append(data)
        
        return progress_list
    except:
        return []