"""
Upload Material API endpoint.
Handles file uploads (PDF, DOCX, TXT) and pasted text.
"""

import os
import uuid
from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
from config import Config
from file_parser import FileParser
from firebase_service import FirebaseService

# Create blueprint
upload_bp = Blueprint('upload', __name__, url_prefix='/api')

# Initialize services
firebase_service = FirebaseService()
file_parser = FileParser()

def allowed_file(filename):
    """Check if the file extension is allowed"""
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in Config.ALLOWED_EXTENSIONS

@upload_bp.route('/upload-material', methods=['POST'])
def upload_material():
    """
    Upload study material (file or pasted text)
    
    Request formats:
    1. File upload: multipart/form-data with 'file' field
    2. Text paste: JSON with 'text' field
    
    Returns:
        JSON response with material ID and extracted text
    """
    try:
        # Check if it's a file upload or text paste
        if 'file' in request.files:
            # Handle file upload
            file = request.files['file']
            
            if file.filename == '':
                return jsonify({
                    'success': False,
                    'error': 'No file selected'
                }), 400
            
            if not allowed_file(file.filename):
                return jsonify({
                    'success': False,
                    'error': f'File type not allowed. Allowed types: {", ".join(Config.ALLOWED_EXTENSIONS)}'
                }), 400
            
            # Secure the filename
            filename = secure_filename(file.filename)
            file_extension = filename.rsplit('.', 1)[1].lower()
            
            # Generate unique ID for the material
            material_id = str(uuid.uuid4())
            
            # Create upload directory if it doesn't exist
            os.makedirs(Config.UPLOAD_FOLDER, exist_ok=True)
            
            # Save file temporarily
            file_path = os.path.join(Config.UPLOAD_FOLDER, f"{material_id}_{filename}")
            file.save(file_path)
            
            try:
                # Extract text from file
                extracted_text = file_parser.extract_text(file_path, file_extension)
                
                # Store material in database
                material_data = {
                    'id': material_id,
                    'filename': filename,
                    'file_type': file_extension,
                    'file_path': file_path,
                    'text': extracted_text,
                    'type': 'file'
                }
                
                firebase_service.add_material(material_data)
                
                return jsonify({
                    'success': True,
                    'material_id': material_id,
                    'filename': filename,
                    'text_preview': extracted_text[:500] + '...' if len(extracted_text) > 500 else extracted_text,
                    'message': 'Material uploaded successfully'
                }), 200
                
            except Exception as e:
                # Clean up file if extraction fails
                if os.path.exists(file_path):
                    os.remove(file_path)
                raise e
                
        elif request.is_json:
            # Handle pasted text
            data = request.get_json()
            
            if 'text' not in data or not data['text'].strip():
                return jsonify({
                    'success': False,
                    'error': 'No text provided'
                }), 400
            
            # Extract text from request
            extracted_text = data['text'].strip()
            material_id = str(uuid.uuid4())
            
            # Store material in database
            material_data = {
                'id': material_id,
                'filename': 'pasted_text.txt',
                'file_type': 'txt',
                'file_path': None,
                'text': extracted_text,
                'type': 'text'
            }
            
            firebase_service.add_material(material_data)
            
            return jsonify({
                'success': True,
                'material_id': material_id,
                'filename': 'pasted_text.txt',
                'text_preview': extracted_text[:500] + '...' if len(extracted_text) > 500 else extracted_text,
                'message': 'Text uploaded successfully'
            }), 200
            
        else:
            return jsonify({
                'success': False,
                'error': 'No file or text provided. Please upload a file or paste text.'
            }), 400
            
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Error uploading material: {str(e)}'
        }), 500