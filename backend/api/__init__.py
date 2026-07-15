"""
API Blueprints initialization for StudyAI.
Registers all API route blueprints.
"""

from flask import Blueprint

# Create main API blueprint
api_bp = Blueprint('api', __name__, url_prefix='/api')

__all__ = ["register_blueprints"]


def _get_blueprint(module):
    for value in module.__dict__.values():
        if hasattr(value, "name") and hasattr(value, "register"):
            return value
    raise AttributeError(f"No blueprint found in module {module.__name__}")


def register_blueprints(app):
    """Register all API blueprints with the Flask app"""
    app.register_blueprint(api_bp)

    import importlib.util
    import sys
    from pathlib import Path

    base_dir = Path(__file__).resolve().parent

    def load_module(filename, module_name):
        module_path = base_dir / filename
        spec = importlib.util.spec_from_file_location(module_name, module_path)
        if spec is None or spec.loader is None:
            raise ImportError(f"Could not load API module {filename}")
        module = importlib.util.module_from_spec(spec)
        sys.modules[module_name] = module
        spec.loader.exec_module(module)
        return module

    modules = [
        ("upload-material.py", "api.upload_material"),
        ("generate-summary.py", "api.generate_summary"),
        ("generate-flashcards.py", "api.generate_flashcards"),
        ("generate-quiz.py", "api.generate_quiz"),
        ("submit-quiz.py", "api.submit_quiz"),
        ("get-schedule.py", "api.get_schedule"),
        ("get-progress.py", "api.get_progress"),
    ]

    for filename, module_name in modules:
        module = load_module(filename, module_name)
        app.register_blueprint(_get_blueprint(module))