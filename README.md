# 🏢 Employee Manager — Angular Advanced

## Week 6 — Assignment 1: HTTP Interceptors, Route Guards & State Management

An **Angular frontend** that consumes REST APIs using HttpClient, implements JWT token handling via interceptors, protects routes with authentication guards, and manages application state with BehaviorSubject.

---

## 📌 About

This application connects to a Spring Boot backend (from Week 4 JWT assignment). Users register/login to get a JWT token, which is automatically attached to every API request by the Auth Interceptor. Routes are protected by guards — unauthenticated users are redirected to login, and admin-only routes reject regular users.

---

## 🚀 Features

| Feature | Description |
|---|---|
| Login / Register | Consumes `/api/auth/login` and `/api/auth/register` APIs |
| JWT Token Handling | Auth Interceptor auto-attaches `Bearer` token to every request |
| Error Handling | Error Interceptor catches 401/403 globally — redirects or alerts |
| Route Protection | Auth Guard blocks unauthenticated access, Admin Guard blocks non-admins |
| Employee CRUD | Consumes REST API — list, create, edit, delete employees |
| State Management | `AuthStateService` with BehaviorSubject — navbar auto-updates on login/logout |

---

## 🧠 Concepts Demonstrated

### 1. Consuming REST APIs with HttpClient
- `HttpClient.get()`, `.post()`, `.put()`, `.delete()` in `AuthService` and `EmployeeService`
- `Observable` responses with `.subscribe()` handling `next` and `error`
- `provideHttpClient()` in app config

### 2. Interceptors for Token Handling
- **Auth Interceptor** (`authInterceptor`) — Clones every request, adds `Authorization: Bearer <token>` header
- **Error Interceptor** (`errorInterceptor`) — Catches HTTP errors globally:
  - 401 → logout + redirect to login
  - 403 → alert "Access Denied" + redirect to dashboard
- Registered via `provideHttpClient(withInterceptors([authInterceptor, errorInterceptor]))`
- Functional interceptors (Angular 17 style)

### 3. Route Guards for Authentication
- **authGuard** — Checks `AuthStateService.isAuthenticated()`. If false → redirect to `/login`
- **adminGuard** — Checks `isAuthenticated() && isAdmin()`. If false → redirect to `/dashboard`
- Applied via `canActivate: [authGuard]` in route config

### 4. Application State Management
- `AuthStateService` — Singleton service managing auth state
- `BehaviorSubject<boolean>` for `isLoggedIn$`
- `BehaviorSubject<User | null>` for `currentUser$`
- Navbar subscribes via `async` pipe — auto-shows/hides links based on auth state
- Token persisted in `localStorage` — survives page refresh

---

## 📁 Project Structure

```
Week6_Assignment1/
├── angular.json, package.json, tsconfig.json
├── README.md
└── src/
    └── app/
        ├── app.component.ts
        ├── app.config.ts                         # Registers interceptors
        ├── app.routes.ts                         # Routes with guards
        ├── models/
        │   └── app.models.ts                     # User, Employee, Auth interfaces
        ├── services/
        │   ├── auth.service.ts                   # Login/Register API calls
        │   └── employee.service.ts               # Employee CRUD API calls
        ├── interceptors/
        │   ├── auth.interceptor.ts               # Attaches JWT token
        │   └── error.interceptor.ts              # Catches 401/403
        ├── guards/
        │   ├── auth.guard.ts                     # Authentication guard
        │   └── admin.guard.ts                    # Admin role guard
        ├── state/
        │   └── auth-state.service.ts             # Auth state management
        └── components/
            ├── navbar/navbar.component.ts         # Auth-aware navbar
            ├── login/login.component.ts
            ├── register/register.component.ts
            ├── dashboard/dashboard.component.ts
            ├── employee-list/employee-list.component.ts
            ├── employee-form/employee-form.component.ts
            └── not-found/not-found.component.ts
```

---

## ⚙️ Setup & Run

### Prerequisites
- Node.js 18+, Angular CLI
- Backend running on `http://localhost:8080` (Week 4 JWT assignment)

### Steps
```bash
cd Week6_Assignment1
npm install
ng serve
# Open http://localhost:4200
```

---

## 🔄 How Interceptors Work (Flow)

```
1. User logs in → AuthService calls POST /api/auth/login
2. Backend returns JWT token → AuthStateService saves to localStorage
3. Navbar auto-updates (BehaviorSubject emits new state)

4. User clicks "Employees" → authGuard checks isAuthenticated()
   ✅ Authenticated → route loads
   ❌ Not authenticated → redirect to /login

5. EmployeeService calls GET /api/employees
   → authInterceptor clones request, adds "Authorization: Bearer <token>"
   → Backend validates token → returns data

6. If token expired → backend returns 401
   → errorInterceptor catches it → logs out → redirects to /login

7. If USER tries admin route → adminGuard blocks → redirects to /dashboard
```

---

## 🧪 Testing Flow

1. Open `http://localhost:4200` → redirected to Login
2. Register a new user (USER role)
3. Login → redirected to Dashboard. Navbar shows name + role
4. View Employees → API called with JWT token (check Network tab)
5. Add/Edit/Delete employees — all API calls carry the token
6. Logout → navbar hides links, routes redirect to login
7. Try accessing `/employees` directly → authGuard redirects to login

---

## 🛠️ Technologies Used

- **Framework:** Angular 17
- **HTTP:** HttpClient, Functional Interceptors
- **Guards:** CanActivateFn
- **State:** BehaviorSubject + localStorage
- **Forms:** Reactive Forms
- **Backend:** Spring Boot JWT API (Week 4)

---

## 👤 Author

**Gonuguntala Jaikar Ramu**

---
