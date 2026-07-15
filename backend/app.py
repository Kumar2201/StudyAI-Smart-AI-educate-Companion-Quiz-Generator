"""
StudyAI Backend Application
Main entry point for the Flask application.
"""

import os
from flask import Flask, jsonify
from flask_cors import CORS
from config import Config, config
from api import register_blueprints

# Ensure the app is discoverable by Flask CLI
app = None

# Create Flask app
app = Flask(__name__)

# Load configuration
env = os.getenv('FLASK_ENV', 'development')
app.config.from_object(config[env])

# Enable CORS for frontend communication
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Register all API blueprints
try:
    register_blueprints(app)
except Exception as exc:
    print(f"Blueprint registration warning: {exc}")

@app.route('/')
def home():
    """Root endpoint - API status"""
    return jsonify({
        'success': True,
        'message': 'StudyAI API is running',
        'version': '1.0.0',
        'endpoints': [
            '/api/upload-material',
            '/api/generate-summary',
            '/api/generate-flashcards',
            '/api/generate-quiz',
            '/api/submit-quiz',
            '/api/get-schedule',
            '/api/get-progress',
            '/api/health'
        ]
    }), 200

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'success': True,
        'status': 'healthy',
        'message': 'StudyAI backend is running smoothly'
    }), 200

# Error handlers
@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return jsonify({
        'success': False,
        'error': 'Endpoint not found'
    }), 404

@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    return jsonify({
        'success': False,
        'error': 'Internal server error'
    }), 500

if __name__ == '__main__':
    # Create required directories
    os.makedirs(Config.UPLOAD_FOLDER, exist_ok=True)
    
    # Run the app
    app.run(
        host='0.0.0.0',
        port=5000,
        debug=Config.DEBUG
    )