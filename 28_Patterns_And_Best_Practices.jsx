// ============================================================
// 28 — REACT PATTERNS AND BEST PRACTICES
// ============================================================
// Proven patterns, folder structure, naming conventions,
// and anti-patterns to avoid.
// ============================================================

import React, { useState, useCallback } from 'react';

// ============================================================
// RECOMMENDED FOLDER STRUCTURE
// ============================================================
//
// src/
// ├── assets/                # Images, fonts, SVGs
// ├── components/
// │   ├── common/            # Shared/reusable (Button, Input, Modal)
// │   │   ├── Button.jsx
// │   │   └── Button.css     (or Button.module.css)
// │   ├── layout/            # Layout shells (Header, Footer, Sidebar)
// │   │   ├── Header.jsx
// │   │   └── MainLayout.jsx
// │   └── features/          # Feature-specific components
// │       ├── auth/
// │       │   ├── LoginForm.jsx
// │       │   └── useAuth.js
// │       └── dashboard/
// │           ├── DashboardCard.jsx
// │           └── DashboardStats.jsx
// ├── hooks/                  # Shared custom hooks
// │   ├── useFetch.js
// │   ├── useLocalStorage.js
// │   └── useDebounce.js
// ├── context/                # React Context providers
// │   ├── AuthContext.jsx
// │   └── ThemeContext.jsx
// ├── pages/                  # Route-level page components
// │   ├── Home.jsx
// │   ├── About.jsx
// │   └── NotFound.jsx
// ├── services/               # API call functions
// │   ├── api.js              # Axios/fetch instance
// │   └── userService.js
// ├── utils/                  # Helper/utility functions
// │   ├── formatDate.js
// │   └── validators.js
// ├── constants/              # App-wide constants
// │   └── routes.js
// ├── App.jsx
// ├── App.css
// └── main.jsx

// ============================================================
// PATTERN: CONTAINER / PRESENTATIONAL SPLIT
// ============================================================
// Separate logic from UI for cleaner, testable code.

// Container (handles logic + data)
function UserListContainer() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    // ... fetch data, handle state, etc.
    // Then pass pure data down:
    return <UserListUI users={users} loading={loading} />;
}

// Presentational (pure UI — no logic, no state)
function UserListUI({ users, loading }) {
    if (loading) return <p>Loading...</p>;
    return (
        <ul>
            {users.map((u) => <li key={u.id}>{u.name}</li>)}
        </ul>
    );
}

// ============================================================
// PATTERN: COMPOSITION OVER INHERITANCE
// ============================================================
// React strongly favors composition. Never use class inheritance
// for components. Instead, compose smaller components.

// ❌ DON'T: Inherit from a base component
// class AdminDashboard extends Dashboard { ... }

// ✅ DO: Compose with children and props
function Card({ variant, title, children }) {
    const colors = { info: '#e3f2fd', warning: '#fff3e0', error: '#fbe9e7' };
    return (
        <div style={{ background: colors[variant] || '#fff', padding: 16, borderRadius: 8, marginBottom: 8 }}>
            {title && <h3>{title}</h3>}
            {children}
        </div>
    );
}

function CompositionExample() {
    return (
        <div>
            <Card variant="info" title="Info">General information.</Card>
            <Card variant="warning" title="Warning">Something needs attention.</Card>
            <Card variant="error" title="Error">Something went wrong!</Card>
        </div>
    );
}

// ============================================================
// PATTERN: LIFTING STATE UP
// ============================================================
// When two siblings need the same data, move the state to
// their shared parent and pass it down as props.

function TemperatureConverter() {
    const [celsius, setCelsius] = useState('');

    const fahrenheit = celsius ? (parseFloat(celsius) * 9 / 5 + 32).toFixed(1) : '';

    return (
        <div>
            <label>Celsius: </label>
            <input
                value={celsius}
                onChange={(e) => setCelsius(e.target.value)}
                type="number"
            />
            <p>Fahrenheit: {fahrenheit}</p>
        </div>
    );
}
// The celsius state "lives" in the parent, so both the input
// and the display can access it. This is "lifting state up."

// ============================================================
// ANTI-PATTERNS TO AVOID
// ============================================================

function AntiPatterns() {
    // ❌ 1. Storing derived state — just compute it!
    const [items, setItems] = useState([1, 2, 3, 4, 5]);
    // ❌ const [count, setCount] = useState(items.length);
    const count = items.length; // ✅ Derive it

    // ❌ 2. Deeply nested ternaries
    // {a ? (b ? <X /> : <Y />) : (c ? <Z /> : <W />)}
    // ✅ Use early returns or helper functions

    // ❌ 3. Giant components (500+ lines)
    // ✅ Break into smaller, focused components

    // ❌ 4. Business logic inside JSX
    // ✅ Extract into functions or custom hooks

    // ❌ 5. Prop drilling through 4+ levels
    // ✅ Use Context or state management

    // ❌ 6. Using index as key for dynamic lists
    // ✅ Use unique IDs

    // ❌ 7. Not cleaning up effects (memory leaks!)
    // ✅ Always return cleanup functions

    // ❌ 8. Mutating state directly
    // ✅ Always create new objects/arrays

    return <p>Check comments for anti-patterns</p>;
}

// ============================================================
// NAMING CONVENTIONS
// ============================================================
//
// Components:     PascalCase → UserProfile, ShoppingCart
// Files:          PascalCase → UserProfile.jsx (or kebab)
// Hooks:          camelCase starting with "use" → useAuth, useFetch
// Event handlers: handle + Event → handleClick, handleSubmit
// Boolean props:  is/has/should → isActive, hasError, shouldRender
// Constants:      UPPER_SNAKE → API_URL, MAX_RETRIES
// CSS classes:    kebab-case → .nav-link, .user-card

// ============================================================
// PERFORMANCE RULES OF THUMB
// ============================================================
//
// 1. Don't optimize prematurely — measure first (React DevTools Profiler)
// 2. Keep component trees shallow
// 3. Use React.memo sparingly (only where proven needed)
// 4. Avoid creating objects/functions in render — useMemo/useCallback
// 5. Lazy load routes and heavy components (React.lazy + Suspense)
// 6. Use keys properly in lists (unique, stable IDs)
// 7. Debounce expensive operations (search, resize, scroll)
// 8. Virtualize long lists (react-window, react-virtuoso)
//
// ============================================================

export { UserListContainer, UserListUI, Card, CompositionExample, TemperatureConverter, AntiPatterns };
