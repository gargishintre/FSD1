// Mock API for authentication (no MongoDB)
// Simulates backend API calls with JWT

const MOCK_USERS_KEY = 'mock_users_db'

// Initialize mock users database
const initMockDB = () => {
  if (!localStorage.getItem(MOCK_USERS_KEY)) {
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify([]))
  }
}

// Generate mock JWT token
const generateToken = (user) => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const payload = btoa(JSON.stringify({
    id: user.id,
    email: user.email,
    name: user.name,
    exp: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
  }))
  const signature = btoa('mock_signature')
  return `${header}.${payload}.${signature}`
}

// Decode JWT token
export const decodeToken = (token) => {
  try {
    const payload = token.split('.')[1]
    return JSON.parse(atob(payload))
  } catch (error) {
    return null
  }
}

// Validate token
export const validateToken = (token) => {
  const decoded = decodeToken(token)
  if (!decoded) return false
  return decoded.exp > Date.now()
}

// Register new user
export const registerUser = async (userData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      initMockDB()
      const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY))
      
      // Check if user already exists
      const existingUser = users.find(u => u.email === userData.email)
      if (existingUser) {
        reject({ message: 'User with this email already exists' })
        return
      }

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        password: userData.password, // In real app, this would be hashed
        createdAt: new Date().toISOString()
      }

      users.push(newUser)
      localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users))

      // Generate token
      const token = generateToken(newUser)
      const { password, ...userWithoutPassword } = newUser

      resolve({
        user: userWithoutPassword,
        token
      })
    }, 500) // Simulate network delay
  })
}

// Login user
export const loginUser = async (credentials) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      initMockDB()
      const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY))
      
      const user = users.find(
        u => u.email === credentials.email && u.password === credentials.password
      )

      if (!user) {
        reject({ message: 'Invalid email or password' })
        return
      }

      const token = generateToken(user)
      const { password, ...userWithoutPassword } = user

      resolve({
        user: userWithoutPassword,
        token
      })
    }, 500)
  })
}

// Get current user from token
export const getCurrentUser = async (token) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!validateToken(token)) {
        reject({ message: 'Invalid or expired token' })
        return
      }

      const decoded = decodeToken(token)
      initMockDB()
      const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY))
      const user = users.find(u => u.id === decoded.id)

      if (!user) {
        reject({ message: 'User not found' })
        return
      }

      const { password, ...userWithoutPassword } = user
      resolve(userWithoutPassword)
    }, 300)
  })
}

// Update user profile
export const updateUserProfile = async (userId, updates) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      initMockDB()
      const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY))
      const userIndex = users.findIndex(u => u.id === userId)

      if (userIndex === -1) {
        reject({ message: 'User not found' })
        return
      }

      users[userIndex] = { ...users[userIndex], ...updates }
      localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users))

      const { password, ...userWithoutPassword } = users[userIndex]
      resolve(userWithoutPassword)
    }, 500)
  })
}
