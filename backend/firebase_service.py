import firebase_admin
from firebase_admin import credentials, firestore
from config import FIREBASE_CREDENTIALS

# Global Firestore database object
db = None


def initialize_firebase():
    """
    Initialize Firebase only once and
    return the Firestore database object.
    """

    global db

    try:
        # Prevent multiple initializations
        if not firebase_admin._apps:
            cred = credentials.Certificate(FIREBASE_CREDENTIALS)
            firebase_admin.initialize_app(cred)

        db = firestore.client()

        print("✅ Firebase Connected Successfully")

    except Exception as e:
        print("❌ Firebase Connection Failed")
        print(e)

    return db


def get_database():
    """
    Returns Firestore database object.
    """

    global db

    if db is None:
        db = initialize_firebase()

    return db


# ----------------------------
# Material Collection
# ----------------------------

def save_material(material):
    db = get_database()

    db.collection("materials").document(
        material["material_id"]
    ).set(material)


def get_material(material_id):
    db = get_database()

    document = db.collection("materials").document(material_id).get()

    if document.exists:
        return document.to_dict()

    return None


# ----------------------------
# Summary Collection
# ----------------------------

def save_summary(summary):
    db = get_database()

    db.collection("summaries").document(
        summary["summary_id"]
    ).set(summary)


# ----------------------------
# Flashcards
# ----------------------------

def save_flashcards(data):
    db = get_database()

    db.collection("flashcards").document(
        data["flashcard_id"]
    ).set(data)


# ----------------------------
# Quiz
# ----------------------------

def save_quiz(data):
    db = get_database()

    db.collection("quizzes").document(
        data["quiz_id"]
    ).set(data)


# ----------------------------
# Quiz Result
# ----------------------------

def save_quiz_result(data):
    db = get_database()

    db.collection("quiz_results").document(
        data["result_id"]
    ).set(data)


# ----------------------------
# Progress
# ----------------------------

def save_progress(progress):
    db = get_database()

    db.collection("progress").document(
        progress["user_id"]
    ).set(progress)


def get_progress(user_id):
    db = get_database()

    document = db.collection("progress").document(user_id).get()

    if document.exists:
        return document.to_dict()

    return None


# ----------------------------
# Study Schedule
# ----------------------------

def save_schedule(schedule):
    db = get_database()

    db.collection("schedules").document(
        schedule["schedule_id"]
    ).set(schedule)


# ----------------------------
# Health Check
# ----------------------------

def firebase_health():

    try:
        db = get_database()

        db.collection("health").document("status").set(
            {
                "status": "Running"
            }
        )

        return True

    except Exception:

        return False
    
 if __name__ == "__main__":
    initialize_firebase()