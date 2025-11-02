# Postman API Testing Guide

## Overview
This guide explains how to test the mock authentication API endpoints. While the current implementation uses mock services with localStorage, this guide demonstrates how you would test real RESTful APIs with Postman.

## Mock API Endpoints

### 1. Register User
**Endpoint**: `POST /api/auth/register`  
**Description**: Register a new user account

**Request Body** (JSON):
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Response** (Success - 201):
```json
{
  "user": {
    "id": "1699012345678",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "createdAt": "2025-11-03T10:30:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response** (Error - 400):
```json
{
  "message": "User with this email already exists"
}
```

**Validation Rules**:
- Name: Required, minimum 2 characters
- Email: Required, valid email format
- Password: Required, minimum 6 characters

---

### 2. Login User
**Endpoint**: `POST /api/auth/login`  
**Description**: Authenticate existing user

**Request Body** (JSON):
```json
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Response** (Success - 200):
```json
{
  "user": {
    "id": "1699012345678",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "createdAt": "2025-11-03T10:30:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response** (Error - 401):
```json
{
  "message": "Invalid email or password"
}
```

---

### 3. Get Current User
**Endpoint**: `GET /api/auth/me`  
**Description**: Get current authenticated user information

**Headers**:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response** (Success - 200):
```json
{
  "id": "1699012345678",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "createdAt": "2025-11-03T10:30:00.000Z"
}
```

**Response** (Error - 401):
```json
{
  "message": "Invalid or expired token"
}
```

---

### 4. Update User Profile
**Endpoint**: `PUT /api/auth/profile`  
**Description**: Update user profile information

**Headers**:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Request Body** (JSON):
```json
{
  "name": "John Smith",
  "email": "john.smith@example.com"
}
```

**Response** (Success - 200):
```json
{
  "id": "1699012345678",
  "name": "John Smith",
  "email": "john.smith@example.com",
  "createdAt": "2025-11-03T10:30:00.000Z"
}
```

---

## Postman Collection Setup

### Step 1: Create a New Collection
1. Open Postman
2. Click "New" → "Collection"
3. Name it "React Vite Auth API"

### Step 2: Set Collection Variables
1. Click on your collection
2. Go to "Variables" tab
3. Add these variables:
   - `baseUrl`: `http://localhost:3000/api` (or your API base URL)
   - `token`: (leave empty, will be set automatically)

### Step 3: Add Requests

#### Register User Request
1. Add new request: "Register User"
2. Method: `POST`
3. URL: `{{baseUrl}}/auth/register`
4. Headers:
   - `Content-Type`: `application/json`
5. Body (raw JSON):
   ```json
   {
     "name": "Test User",
     "email": "test@example.com",
     "password": "test123456"
   }
   ```
6. Tests tab (to save token):
   ```javascript
   if (pm.response.code === 201) {
     const response = pm.response.json();
     pm.collectionVariables.set("token", response.token);
   }
   ```

#### Login User Request
1. Add new request: "Login User"
2. Method: `POST`
3. URL: `{{baseUrl}}/auth/login`
4. Headers:
   - `Content-Type`: `application/json`
5. Body (raw JSON):
   ```json
   {
     "email": "test@example.com",
     "password": "test123456"
   }
   ```
6. Tests tab:
   ```javascript
   if (pm.response.code === 200) {
     const response = pm.response.json();
     pm.collectionVariables.set("token", response.token);
   }
   ```

#### Get Current User Request
1. Add new request: "Get Current User"
2. Method: `GET`
3. URL: `{{baseUrl}}/auth/me`
4. Headers:
   - `Authorization`: `Bearer {{token}}`

#### Update Profile Request
1. Add new request: "Update Profile"
2. Method: `PUT`
3. URL: `{{baseUrl}}/auth/profile`
4. Headers:
   - `Content-Type`: `application/json`
   - `Authorization`: `Bearer {{token}}`
5. Body (raw JSON):
   ```json
   {
     "name": "Updated Name",
     "email": "updated@example.com"
   }
   ```

---

## Testing Workflow

### 1. Test User Registration
- Run "Register User" request
- Verify 201 status code
- Verify response contains user object and token
- Check that token is saved to collection variable

### 2. Test User Login
- Run "Login User" request
- Verify 200 status code
- Verify response matches registration response
- Check that token is saved

### 3. Test Get Current User
- Run "Get Current User" request
- Verify 200 status code
- Verify user data is returned
- Test with invalid token (should return 401)

### 4. Test Profile Update
- Run "Update Profile" request
- Verify 200 status code
- Verify updated data is returned

### 5. Test Error Cases
- **Duplicate Registration**: Try registering same email twice (should return 400)
- **Invalid Login**: Use wrong password (should return 401)
- **Invalid Token**: Use expired/invalid token (should return 401)
- **Validation Errors**: Send incomplete data (should return 400)

---

## Pre-request Scripts

Add this to Collection Pre-request Script for automatic token refresh:

```javascript
// Check if token exists and is valid
const token = pm.collectionVariables.get("token");

if (token) {
    // Decode JWT to check expiration
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const expirationTime = payload.exp;
        const currentTime = Date.now();
        
        if (expirationTime < currentTime) {
            console.log("Token expired, clearing...");
            pm.collectionVariables.set("token", "");
        }
    } catch (error) {
        console.log("Invalid token format");
    }
}
```

---

## Test Scripts

Add this to Collection Tests for common assertions:

```javascript
// Verify response time
pm.test("Response time is less than 500ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(500);
});

// Verify content type
pm.test("Content-Type is application/json", function () {
    pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});

// Verify no errors in response
pm.test("No error in response", function () {
    const response = pm.response.json();
    pm.expect(response.error).to.be.undefined;
});
```

---

## Environment Setup

Create environments for different stages:

### Development Environment
- `baseUrl`: `http://localhost:3000/api`

### Production Environment
- `baseUrl`: `https://api.yourapp.com/api`

---

## Advanced Testing

### Test Data Management
Create a data file (`test-data.json`):
```json
[
  {
    "name": "User 1",
    "email": "user1@test.com",
    "password": "password1"
  },
  {
    "name": "User 2",
    "email": "user2@test.com",
    "password": "password2"
  }
]
```

### Automated Testing
Use Postman Collection Runner:
1. Select your collection
2. Click "Run"
3. Upload test data file
4. Run all tests automatically

---

## Current Mock Implementation Notes

Since the current app uses localStorage-based mock APIs:

1. **No Real HTTP Calls**: The mock service simulates API calls
2. **Data Persistence**: Uses browser localStorage
3. **JWT Tokens**: Mock tokens generated client-side
4. **No Network Delay**: Simulated 300-500ms delay

To test the real implementation:
1. Replace mock services with actual API calls
2. Update baseUrl to your backend server
3. Ensure CORS is configured on backend
4. Use the Postman collection as-is

---

## Security Best Practices

1. **Never commit tokens**: Keep collection variables local
2. **Use environment variables**: Store sensitive data in environments
3. **HTTPS only**: Use HTTPS in production
4. **Token expiration**: Implement proper token refresh
5. **Rate limiting**: Test rate limits
6. **Input validation**: Test all edge cases

---

## Troubleshooting

### Common Issues:

1. **401 Unauthorized**: Token expired or invalid
   - Solution: Re-login to get new token

2. **CORS Errors**: Cross-origin requests blocked
   - Solution: Configure CORS on backend

3. **Network Errors**: Cannot connect to server
   - Solution: Check if server is running

4. **Validation Errors**: Invalid request data
   - Solution: Check request body format

---

## Export Postman Collection

To share the collection:
1. Click on collection
2. Click "..." → "Export"
3. Choose "Collection v2.1"
4. Save as `react-vite-auth.postman_collection.json`

---

## Additional Resources

- [Postman Documentation](https://learning.postman.com/)
- [JWT.io](https://jwt.io/) - Decode JWT tokens
- [HTTP Status Codes](https://httpstatuses.com/)

---

**Note**: When implementing a real backend API, ensure to:
- Implement proper password hashing (bcrypt)
- Use secure JWT signing
- Implement refresh tokens
- Add rate limiting
- Enable HTTPS
- Validate all inputs server-side
- Implement proper error handling
- Add logging and monitoring
