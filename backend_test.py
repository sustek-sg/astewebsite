#!/usr/bin/env python3
"""
Backend API Test Suite for Asterisk Computer Website
Tests the enquiry endpoints and HubSpot integration
"""

import requests
import json
import time
from datetime import datetime
import uuid

# Backend URL - testing locally since external URL may not be accessible in container
BACKEND_URL = "http://localhost:8001/api"

def test_api_health():
    """Test if the API is running"""
    print("\n=== API Health Check ===")
    try:
        response = requests.get(f"{BACKEND_URL}/", timeout=10)
        if response.status_code == 200:
            print("✅ API is running")
            print(f"Response: {response.json()}")
            return True
        else:
            print(f"❌ API health check failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ API connection failed: {e}")
        return False

def test_post_enquiries_valid():
    """Test POST /api/enquiries with valid data"""
    print("\n=== Test POST /api/enquiries - Valid Data ===")
    
    # Use realistic data as per requirements
    test_data = {
        "name": "Sarah Mitchell",
        "email": "sarah.mitchell@carehome.co.uk", 
        "message": "I need assistance with implementing care management software for our 50-bed nursing home facility.",
        "selected_path": "I Run a Nursing Home"
    }
    
    try:
        response = requests.post(
            f"{BACKEND_URL}/enquiries",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=30
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 201:
            data = response.json()
            required_fields = ["id", "name", "email", "selected_path", "created_at"]
            optional_fields = ["hubspot_contact_id", "hubspot_deal_id", "message"]
            
            print("✅ POST /api/enquiries returned 201")
            
            # Check required fields
            missing_fields = []
            for field in required_fields:
                if field not in data:
                    missing_fields.append(field)
                else:
                    print(f"  ✅ {field}: {data[field]}")
            
            # Check optional fields (may be None if HubSpot sync fails)
            for field in optional_fields:
                if field in data:
                    print(f"  ℹ️  {field}: {data[field]}")
            
            if missing_fields:
                print(f"❌ Missing required fields: {missing_fields}")
                return False, None
            
            print("✅ All required fields present")
            return True, data["id"]
            
        else:
            print(f"❌ POST /api/enquiries failed with status {response.status_code}")
            return False, None
            
    except Exception as e:
        print(f"❌ POST /api/enquiries request failed: {e}")
        return False, None

def test_get_enquiries():
    """Test GET /api/enquiries"""
    print("\n=== Test GET /api/enquiries ===")
    
    try:
        response = requests.get(f"{BACKEND_URL}/enquiries", timeout=10)
        
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"✅ GET /api/enquiries returned 200")
            print(f"  📊 Found {len(data)} enquiries")
            
            if len(data) > 0:
                # Check structure of first enquiry
                first = data[0]
                required_fields = ["id", "name", "email", "selected_path", "created_at"]
                
                print("  Sample enquiry structure:")
                for field in required_fields:
                    if field in first:
                        print(f"    ✅ {field}: {first[field]}")
                    else:
                        print(f"    ❌ Missing {field}")
                        return False
                        
                print("✅ Enquiry structure is correct")
            
            return True
            
        else:
            print(f"❌ GET /api/enquiries failed with status {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ GET /api/enquiries request failed: {e}")
        return False

def test_post_enquiries_validation():
    """Test POST /api/enquiries validation (missing required fields)"""
    print("\n=== Test POST /api/enquiries - Validation ===")
    
    test_cases = [
        {
            "name": "Missing name field",
            "data": {
                "email": "test@example.com",
                "message": "Test message",
                "selected_path": "I Run a Nursing Home"
            },
            "expected_status": 422
        },
        {
            "name": "Missing email field", 
            "data": {
                "name": "John Doe",
                "message": "Test message",
                "selected_path": "I Run a Nursing Home"
            },
            "expected_status": 422
        },
        {
            "name": "Missing selected_path field",
            "data": {
                "name": "John Doe",
                "email": "test@example.com", 
                "message": "Test message"
            },
            "expected_status": 422
        },
        {
            "name": "Empty name field",
            "data": {
                "name": "",
                "email": "test@example.com",
                "message": "Test message", 
                "selected_path": "I Run a Nursing Home"
            },
            "expected_status": 422
        },
        {
            "name": "Empty email field",
            "data": {
                "name": "John Doe",
                "email": "",
                "message": "Test message",
                "selected_path": "I Run a Nursing Home" 
            },
            "expected_status": 422
        }
    ]
    
    all_passed = True
    
    for test_case in test_cases:
        print(f"\n  Testing: {test_case['name']}")
        try:
            response = requests.post(
                f"{BACKEND_URL}/enquiries",
                json=test_case["data"],
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            if response.status_code == test_case["expected_status"]:
                print(f"    ✅ Correctly returned {response.status_code}")
            else:
                print(f"    ❌ Expected {test_case['expected_status']}, got {response.status_code}")
                print(f"    Response: {response.text}")
                all_passed = False
                
        except Exception as e:
            print(f"    ❌ Request failed: {e}")
            all_passed = False
    
    if all_passed:
        print("\n✅ All validation tests passed")
    else:
        print("\n❌ Some validation tests failed")
    
    return all_passed

def test_mongodb_persistence(enquiry_id):
    """Test if enquiry persists in MongoDB by checking GET endpoint"""
    print(f"\n=== Test MongoDB Persistence ===")
    
    if not enquiry_id:
        print("❌ No enquiry ID provided for persistence test")
        return False
    
    try:
        # Wait a moment for potential async operations
        time.sleep(2)
        
        response = requests.get(f"{BACKEND_URL}/enquiries", timeout=10)
        
        if response.status_code == 200:
            enquiries = response.json()
            
            # Look for our created enquiry
            found = False
            for enquiry in enquiries:
                if enquiry.get("id") == enquiry_id:
                    found = True
                    print(f"✅ Enquiry {enquiry_id} found in MongoDB")
                    print(f"  Name: {enquiry.get('name')}")
                    print(f"  Email: {enquiry.get('email')}")
                    print(f"  Selected Path: {enquiry.get('selected_path')}")
                    print(f"  HubSpot Contact ID: {enquiry.get('hubspot_contact_id', 'None')}")
                    print(f"  HubSpot Deal ID: {enquiry.get('hubspot_deal_id', 'None')}")
                    break
            
            if not found:
                print(f"❌ Enquiry {enquiry_id} not found in MongoDB")
                return False
                
            return True
        else:
            print(f"❌ Failed to retrieve enquiries: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ MongoDB persistence test failed: {e}")
        return False

def run_all_tests():
    """Run the complete test suite"""
    print("🚀 Starting Asterisk Computer Backend API Tests")
    print("=" * 60)
    
    results = {
        "api_health": False,
        "post_enquiries_valid": False,
        "get_enquiries": False,
        "validation_tests": False,
        "mongodb_persistence": False
    }
    
    enquiry_id = None
    
    # Test 1: API Health Check
    results["api_health"] = test_api_health()
    
    if not results["api_health"]:
        print("\n❌ API is not accessible. Cannot continue with other tests.")
        return results
    
    # Test 2: POST /api/enquiries with valid data
    results["post_enquiries_valid"], enquiry_id = test_post_enquiries_valid()
    
    # Test 3: GET /api/enquiries
    results["get_enquiries"] = test_get_enquiries()
    
    # Test 4: Validation tests
    results["validation_tests"] = test_post_enquiries_validation()
    
    # Test 5: MongoDB persistence (if we have an enquiry ID)
    if enquiry_id:
        results["mongodb_persistence"] = test_mongodb_persistence(enquiry_id)
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 TEST RESULTS SUMMARY")
    print("=" * 60)
    
    passed = 0
    total = len(results)
    
    for test_name, passed_test in results.items():
        status = "✅ PASS" if passed_test else "❌ FAIL"
        print(f"{test_name.replace('_', ' ').title()}: {status}")
        if passed_test:
            passed += 1
    
    print(f"\n📈 Overall: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed!")
    else:
        print("⚠️  Some tests failed - check logs above for details")
    
    return results

if __name__ == "__main__":
    results = run_all_tests()