import requests
import json
import time

BASE_URL = "http://localhost:5000"

def test_health():
    print("\n🔍 Testing Health Check...")
    response = requests.get(f"{BASE_URL}/api/health")
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
    return response.status_code == 200

def test_upload_material():
    print("\n🔍 Testing Material Upload...")
    files = {'file': ('test.txt', 'This is a test document for StudyAI.', 'text/plain')}
    response = requests.post(f"{BASE_URL}/api/upload-material", files=files)
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Response: {data}")
    return data.get('material_id') if response.status_code == 200 else None

def test_generate_summary(material_id):
    print("\n🔍 Testing Summary Generation...")
    if not material_id:
        print("❌ No material ID available")
        return False
    response = requests.post(f"{BASE_URL}/api/generate-summary", 
                           json={"material_id": material_id})
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Response preview: {str(data)[:200]}...")
    return response.status_code == 200

def test_generate_flashcards(material_id):
    print("\n🔍 Testing Flashcards Generation...")
    if not material_id:
        print("❌ No material ID available")
        return False
    response = requests.post(f"{BASE_URL}/api/generate-flashcards", 
                           json={"material_id": material_id, "num_cards": 5})
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Response preview: {str(data)[:200]}...")
    return response.status_code == 200

def test_generate_quiz(material_id):
    print("\n🔍 Testing Quiz Generation...")
    if not material_id:
        print("❌ No material ID available")
        return False
    response = requests.post(f"{BASE_URL}/api/generate-quiz", 
                           json={"material_id": material_id, "num_questions": 3})
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Response preview: {str(data)[:200]}...")
    return response.status_code == 200

def run_all_tests():
    print("=" * 60)
    print("🚀 StudyAI Backend Testing Suite")
    print("=" * 60)
    
    tests_passed = 0
    tests_total = 0
    
    # Test Health
    if test_health():
        tests_passed += 1
    tests_total += 1
    
    # Test Upload
    material_id = test_upload_material()
    if material_id:
        tests_passed += 1
    tests_total += 1
    
    # Test Summary (if material uploaded)
    if material_id and test_generate_summary(material_id):
        tests_passed += 1
    tests_total += 1
    
    # Test Flashcards (if material uploaded)
    if material_id and test_generate_flashcards(material_id):
        tests_passed += 1
    tests_total += 1
    
    # Test Quiz (if material uploaded)
    if material_id and test_generate_quiz(material_id):
        tests_passed += 1
    tests_total += 1
    
    print("\n" + "=" * 60)
    print(f"📊 Test Results: {tests_passed}/{tests_total} passed")
    if tests_passed == tests_total:
        print("✅ All tests passed!")
    else:
        print("⚠️ Some tests failed. Please check the output above.")
    print("=" * 60)

if __name__ == "__main__":
    run_all_tests()