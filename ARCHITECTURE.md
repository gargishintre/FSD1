# Project Architecture

## 📐 System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         BROWSER (Client)                         │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    React Application                        │ │
│  │                                                             │ │
│  │  ┌──────────────────────────────────────────────────────┐  │ │
│  │  │                   App.jsx (Root)                      │  │ │
│  │  │                 React Router (Routes)                 │  │ │
│  │  └──────────────────────────────────────────────────────┘  │ │
│  │                            │                                │ │
│  │         ┌──────────────────┴──────────────────┐            │ │
│  │         │                                      │            │ │
│  │         ▼                                      ▼            │ │
│  │  ┌─────────────┐                      ┌──────────────┐     │ │
│  │  │   Public    │                      │  Protected   │     │ │
│  │  │   Routes    │                      │    Routes    │     │ │
│  │  │             │                      │              │     │ │
│  │  │  - Home     │                      │  - Profile   │     │ │
│  │  │  - About    │                      │              │     │ │
│  │  │  - Contact  │                      └──────────────┘     │ │
│  │  │  - Login    │                              │            │ │
│  │  │  - Sign Up  │                              │            │ │
│  │  └─────────────┘                      ProtectedRoute       │ │
│  │                                        (Auth Check)         │ │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                   State Management Layer                    │ │
│  │                                                             │ │
│  │  ┌─────────────────────┐      ┌──────────────────────┐    │ │
│  │  │   Redux Store       │      │   Context API         │    │ │
│  │  │                     │      │                       │    │ │
│  │  │  ┌───────────────┐  │      │  ┌────────────────┐  │    │ │
│  │  │  │  Auth Slice   │  │      │  │ Theme Context  │  │    │ │
│  │  │  │               │  │      │  │                │  │    │ │
│  │  │  │ - user        │  │      │  │ - theme        │  │    │ │
│  │  │  │ - token       │  │      │  │ - toggleTheme  │  │    │ │
│  │  │  │ - isAuth      │  │      │  └────────────────┘  │    │ │
│  │  │  │ - loading     │  │      │                       │    │ │
│  │  │  │ - error       │  │      └──────────────────────┘    │ │
│  │  │  └───────────────┘  │                                   │ │
│  │  └─────────────────────┘                                   │ │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    Custom Hooks Layer                       │ │
│  │                                                             │ │
│  │  ┌──────────────┐         ┌───────────────────┐           │ │
│  │  │   useAuth    │         │ useLocalStorage   │           │ │
│  │  │              │         │                   │           │ │
│  │  │ - user       │         │ - storedValue     │           │ │
│  │  │ - isAuth     │         │ - setValue        │           │ │
│  │  │ - loading    │         └───────────────────┘           │ │
│  │  └──────────────┘                                          │ │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    Service Layer (Mock API)                 │ │
│  │                                                             │ │
│  │  ┌──────────────────────────────────────────────────────┐  │ │
│  │  │              authService.js                           │  │ │
│  │  │                                                       │  │ │
│  │  │  ┌────────────┐  ┌────────────┐  ┌──────────────┐   │  │ │
│  │  │  │ register() │  │  login()   │  │ getUser()    │   │  │ │
│  │  │  └────────────┘  └────────────┘  └──────────────┘   │  │ │
│  │  │                                                       │  │ │
│  │  │  ┌────────────────────────────────────────────────┐  │  │ │
│  │  │  │      Mock JWT Token Generation                 │  │  │ │
│  │  │  │      - generateToken()                         │  │  │ │
│  │  │  │      - decodeToken()                          │  │  │ │
│  │  │  │      - validateToken()                        │  │  │ │
│  │  │  └────────────────────────────────────────────────┘  │  │ │
│  │  └──────────────────────────────────────────────────────┘  │ │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    Data Persistence                         │ │
│  │                                                             │ │
│  │  ┌──────────────────────────────────────────────────────┐  │ │
│  │  │               localStorage (Browser)                  │  │ │
│  │  │                                                       │  │ │
│  │  │  - mock_users_db  (User accounts database)           │  │ │
│  │  │  - token          (JWT authentication token)         │  │ │
│  │  │  - user           (Current user object)              │  │ │
│  │  │  - theme          (Light/Dark preference)            │  │ │
│  │  └──────────────────────────────────────────────────────┘  │ │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow Diagram

### Authentication Flow (Login)

```
┌──────────┐
│  User    │
│  enters  │
│  creds   │
└────┬─────┘
     │
     ▼
┌─────────────────┐
│  Login.jsx      │
│  (Form Submit)  │
└────┬────────────┘
     │
     ▼
┌─────────────────────────┐
│  dispatch(loginStart()) │
│  Redux Action           │
└────┬────────────────────┘
     │
     ▼
┌──────────────────────┐
│  authService.js      │
│  loginUser()         │
│                      │
│  1. Check user DB    │
│  2. Validate creds   │
│  3. Generate token   │
│  4. Return user+token│
└────┬─────────────────┘
     │
     ├─── Success ──────┐
     │                  │
     ▼                  ▼
┌─────────────────┐   ┌──────────────────┐
│ dispatch(       │   │  Save to         │
│  loginSuccess() │   │  localStorage:   │
│ )               │   │  - token         │
└────┬────────────┘   │  - user          │
     │                └──────────────────┘
     ▼
┌──────────────────┐
│  Update Redux    │
│  State:          │
│  - user          │
│  - token         │
│  - isAuth: true  │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│  Navigate to     │
│  /profile        │
└──────────────────┘
```

### Theme Toggle Flow

```
┌──────────────┐
│   User       │
│   clicks     │
│   theme btn  │
└──────┬───────┘
       │
       ▼
┌────────────────────┐
│  Navbar.jsx        │
│  toggleTheme()     │
└──────┬─────────────┘
       │
       ▼
┌────────────────────────┐
│  ThemeContext          │
│  setTheme(newTheme)    │
│                        │
│  newTheme = theme ===  │
│    'light' ? 'dark'    │
│             : 'light'  │
└──────┬─────────────────┘
       │
       ├─── Update ───────┐
       │                  │
       ▼                  ▼
┌──────────────┐   ┌─────────────────┐
│  Add/Remove  │   │  Save to        │
│  'dark'      │   │  localStorage   │
│  class on    │   │  ('theme')      │
│  <html>      │   │                 │
└──────────────┘   └─────────────────┘
       │
       ▼
┌──────────────────┐
│  CSS applies     │
│  dark: classes   │
│  throughout app  │
└──────────────────┘
```

### Protected Route Flow

```
┌──────────────┐
│  User tries  │
│  to access   │
│  /profile    │
└──────┬───────┘
       │
       ▼
┌─────────────────────┐
│  ProtectedRoute.jsx │
│  Component          │
└──────┬──────────────┘
       │
       ▼
┌──────────────────────┐
│  useAuth() hook      │
│  Check isAuth status │
└──────┬───────────────┘
       │
       ├─── isAuth? ────┐
       │                │
   YES │            NO  │
       │                │
       ▼                ▼
┌────────────┐   ┌────────────────┐
│  Render    │   │  <Navigate to  │
│  Profile   │   │   "/login" />  │
│  Page      │   │                │
└────────────┘   └────────────────┘
```

---

## 📦 Component Hierarchy

```
App
│
├── ThemeProvider (Context)
│   │
│   └── Redux Provider (Store)
│       │
│       └── BrowserRouter
│           │
│           ├── Navbar
│           │   ├── Logo
│           │   ├── Navigation Links
│           │   ├── Theme Toggle Button
│           │   └── Auth Buttons
│           │
│           ├── Routes
│           │   │
│           │   ├── Route: / (Home)
│           │   │   └── Home.jsx
│           │   │       ├── Hero Section
│           │   │       ├── Features Grid
│           │   │       └── CTA Section
│           │   │
│           │   ├── Route: /about (About)
│           │   │   └── About.jsx
│           │   │       ├── Mission Section
│           │   │       ├── Tech Stack Grid
│           │   │       └── Stats Section
│           │   │
│           │   ├── Route: /contact (Contact)
│           │   │   └── Contact.jsx
│           │   │       ├── Contact Form
│           │   │       └── Contact Info
│           │   │
│           │   ├── Route: /login (Login)
│           │   │   └── Login.jsx
│           │   │       └── Login Form
│           │   │
│           │   ├── Route: /signup (Sign Up)
│           │   │   └── SignUp.jsx
│           │   │       └── Registration Form
│           │   │
│           │   └── Route: /profile (Protected)
│           │       └── ProtectedRoute
│           │           └── Profile.jsx
│           │               ├── User Info
│           │               ├── Edit Form
│           │               ├── Stats Cards
│           │               └── Settings
│           │
│           └── Footer
│               ├── About Section
│               ├── Quick Links
│               └── Copyright
```

---

## 🔐 Authentication State Flow

```
┌─────────────────────────────────────────────┐
│           Initial App Load                  │
└──────────────────┬──────────────────────────┘
                   │
                   ▼
          ┌────────────────────┐
          │ Check localStorage │
          │ for 'token'        │
          └────────┬───────────┘
                   │
         ┌─────────┴─────────┐
         │                   │
    Token Exists      No Token
         │                   │
         ▼                   ▼
┌─────────────────┐   ┌──────────────┐
│ Validate Token  │   │ Guest State  │
│                 │   │              │
│ Valid?          │   │ isAuth=false │
└────┬────────────┘   └──────────────┘
     │
     ├─── Valid ────────┐
     │                  │
     ▼                  ▼
┌──────────────┐   ┌────────────────┐
│ Load User    │   │ Set Auth State │
│ from         │   │ isAuth: true   │
│ localStorage │   │ user: {...}    │
└──────────────┘   └────────────────┘
```

---

## 🎨 Styling Architecture

```
┌────────────────────────────────────────┐
│        Tailwind CSS Framework          │
└────────────────┬───────────────────────┘
                 │
      ┌──────────┴──────────┐
      │                     │
      ▼                     ▼
┌─────────────┐      ┌─────────────┐
│   Base      │      │  Custom     │
│   Styles    │      │  Config     │
│             │      │             │
│ - Reset     │      │ - Primary   │
│ - Typography│      │   Colors    │
│ - Forms     │      │ - Extended  │
└─────────────┘      │   Theme     │
                     └─────────────┘
                           │
              ┌────────────┴──────────┐
              │                       │
              ▼                       ▼
      ┌───────────────┐      ┌────────────────┐
      │ Components    │      │  Utilities     │
      │               │      │                │
      │ - .card       │      │ - Responsive   │
      │ - .btn-*      │      │ - Dark mode    │
      │ - .input-*    │      │ - Spacing      │
      └───────────────┘      └────────────────┘
```

---

## 🗄️ Data Model

### User Object
```javascript
{
  id: "1699012345678",
  name: "John Doe",
  email: "john@example.com",
  password: "hashed_password",
  createdAt: "2025-11-03T10:30:00.000Z"
}
```

### JWT Token Structure
```javascript
{
  header: {
    alg: "HS256",
    typ: "JWT"
  },
  payload: {
    id: "1699012345678",
    email: "john@example.com",
    name: "John Doe",
    exp: 1699098745678
  },
  signature: "mock_signature"
}
```

### Redux Auth State
```javascript
{
  user: {
    id: "...",
    name: "...",
    email: "...",
    createdAt: "..."
  },
  token: "eyJhbGciOi...",
  isAuthenticated: true,
  loading: false,
  error: null
}
```

---

## 📱 Responsive Design Breakpoints

```
Mobile First Approach
═══════════════════════════════════════

┌────────────────────────────────────┐
│         Base (Mobile)              │
│         < 768px                    │
│  - Single column                   │
│  - Hamburger menu                  │
│  - Stacked layout                  │
└────────────────────────────────────┘
              │
              ▼
┌────────────────────────────────────┐
│      Tablet (md:)                  │
│      768px - 1024px                │
│  - Two columns                     │
│  - Horizontal menu                 │
│  - Grid layouts                    │
└────────────────────────────────────┘
              │
              ▼
┌────────────────────────────────────┐
│      Desktop (lg:)                 │
│      > 1024px                      │
│  - Multi-column                    │
│  - Full navigation                 │
│  - Expanded layouts                │
└────────────────────────────────────┘
```

---

This architecture provides:
- ✅ Separation of concerns
- ✅ Scalable structure
- ✅ Reusable components
- ✅ Clear data flow
- ✅ Easy to maintain
- ✅ Ready for expansion
