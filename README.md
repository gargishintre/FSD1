# React + Vite Template

A modern, professional full-stack template built with React, Vite, and Tailwind CSS. Features authentication, dark/light theme toggle, responsive design, and protected routes.

## 🚀 Features

- ⚡ **Vite** - Lightning-fast development server and optimized builds
- ⚛️ **React 18** - Latest React with hooks and concurrent features
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🔐 **JWT Authentication** - Secure authentication with mock API (no MongoDB)
- 🌓 **Dark/Light Mode** - Theme toggle with persistent preferences
- 🛡️ **Protected Routes** - Route protection with Redux state management
- 📱 **Responsive Design** - Mobile-first, works on all devices
- 🎯 **Redux Toolkit** - Efficient state management
- 🧭 **React Router** - Declarative routing
- 🎣 **Custom Hooks** - Reusable logic with useAuth, useLocalStorage
- ✅ **Form Validation** - Client-side validation for all forms

## 📦 Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit + Context API
- **Routing**: React Router v6
- **Authentication**: JWT (Mock Implementation)

## 📄 Pages

1. **Home** - Landing page with features showcase
2. **About** - About the application and tech stack
3. **Contact** - Contact form with validation
4. **Login** - User login with validation
5. **Sign Up** - User registration with validation
6. **Profile** - Protected user profile page (requires authentication)

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and visit: `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
```

The build output will be in the `dist` folder.

## 📂 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx      # Navigation bar with theme toggle
│   ├── Footer.jsx      # Footer component
│   └── ProtectedRoute.jsx  # Route protection wrapper
├── context/            # Context providers
│   └── ThemeContext.jsx    # Theme management
├── hooks/              # Custom hooks
│   ├── useAuth.js      # Authentication hook
│   └── useLocalStorage.js  # Local storage hook
├── pages/              # Page components
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Login.jsx
│   ├── SignUp.jsx
│   └── Profile.jsx
├── services/           # API services
│   └── authService.js  # Mock authentication API
├── store/              # Redux store
│   ├── store.js        # Store configuration
│   └── slices/
│       └── authSlice.js    # Authentication slice
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 🔑 Authentication

The application uses a **mock authentication system** that stores user data in `localStorage` (no MongoDB required). This is perfect for development and can be easily replaced with a real backend API.

### Features:
- User registration with validation
- User login with JWT tokens
- Protected routes
- Persistent sessions
- User profile management

## 🎨 Theming

The application supports dark and light themes with:
- Persistent theme preference (stored in localStorage)
- Smooth transitions between themes
- Theme toggle in navbar
- All components styled for both themes

## 🧩 Custom Hooks

### `useAuth`
Provides authentication state and user information:
```jsx
const { user, token, isAuthenticated, loading, error } = useAuth()
```

### `useLocalStorage`
Manages localStorage with React state:
```jsx
const [value, setValue] = useLocalStorage('key', initialValue)
```

## 🔒 Protected Routes

Use the `ProtectedRoute` component to protect routes:
```jsx
<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>
```

## 🎯 State Management

- **Redux Toolkit**: Used for global authentication state
- **Context API**: Used for theme management
- Combines both for optimal performance

## 📱 Responsive Design

Built with a mobile-first approach using Tailwind CSS breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🧪 Testing with Postman

The mock authentication API can be tested with these endpoints:

1. **Register User**
   - Stored in localStorage
   - Returns JWT token

2. **Login User**
   - Validates credentials
   - Returns JWT token

3. **Get Current User**
   - Requires valid token
   - Returns user data

## 🚀 Deployment

This application can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## 📝 License

This is a template project. Feel free to use it for your own projects.

## 🤝 Contributing

This is a template project for learning and development. Feel free to fork and customize!

## 💡 Tips

- The authentication uses localStorage, so data persists between sessions
- To reset the mock database, clear your browser's localStorage
- All forms include validation
- The app is fully responsive - test on different screen sizes
- Dark mode preference is saved automatically

---

Built with ❤️ using React + Vite
