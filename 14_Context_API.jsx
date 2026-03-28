// ============================================================
// 14 — CONTEXT API
// ============================================================
// Context provides a way to pass data through the component
// tree WITHOUT manually passing props at every level.
// Solves the "prop drilling" problem.
//
// Flow: createContext → Provider (at top) → useContext (anywhere below)
// ============================================================

import React, { createContext, useContext, useState } from 'react';

// ============================================================
// BASIC CONTEXT — THEME EXAMPLE
// ============================================================

// Step 1: CREATE the context (with a default value)
const ThemeContext = createContext('light');

// Step 2: PROVIDE the context value (wrap your tree)
function ThemeApp() {
    const [theme, setTheme] = useState('light');

    return (
        // All children can access the theme value
        <ThemeContext.Provider value={theme}>
            <div className={`app ${theme}`} style={{ background: theme === 'dark' ? '#222' : '#fff', color: theme === 'dark' ? '#fff' : '#000', padding: 20 }}>
                <h1>Theme: {theme}</h1>
                <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
                    Toggle Theme
                </button>
                <Toolbar />
            </div>
        </ThemeContext.Provider>
    );
}

// Step 3: CONSUME the context with useContext
function Toolbar() {
    return (
        <div>
            <ThemedButton />
            <ThemedPanel />
        </div>
    );
}

function ThemedButton() {
    const theme = useContext(ThemeContext); // Reads current theme
    return (
        <button style={{ background: theme === 'dark' ? '#555' : '#ddd', color: theme === 'dark' ? '#fff' : '#000' }}>
            I'm a themed button ({theme})
        </button>
    );
}

function ThemedPanel() {
    const theme = useContext(ThemeContext);
    return <div style={{ border: `2px solid ${theme === 'dark' ? '#fff' : '#000'}`, padding: 10 }}>Panel: {theme} mode</div>;
}

// ============================================================
// PASSING STATE + UPDATER VIA CONTEXT
// ============================================================

const AuthContext = createContext(null);

function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const login = (username) => setUser({ name: username, loggedIn: true });
    const logout = () => setUser(null);

    // Pass both state AND actions
    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

// Custom hook for cleaner context consumption
function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

function AuthApp() {
    return (
        <AuthProvider>
            <NavBar2 />
            <MainContent2 />
        </AuthProvider>
    );
}

function NavBar2() {
    const { user, logout } = useAuth();
    return (
        <nav>
            {user ? (
                <span>Hi, {user.name}! <button onClick={logout}>Logout</button></span>
            ) : (
                <span>Please log in</span>
            )}
        </nav>
    );
}

function MainContent2() {
    const { user, login } = useAuth();
    return (
        <main>
            {user ? (
                <p>Welcome to your dashboard, {user.name}!</p>
            ) : (
                <button onClick={() => login('Alice')}>Login as Alice</button>
            )}
        </main>
    );
}

// ============================================================
// MULTIPLE CONTEXTS
// ============================================================

const UserContext = createContext(null);
const SettingsContext = createContext({ language: 'en' });

function MultiContextApp() {
    return (
        <UserContext.Provider value={{ name: 'Alice' }}>
            <SettingsContext.Provider value={{ language: 'en', fontSize: 16 }}>
                <MultiContextChild />
            </SettingsContext.Provider>
        </UserContext.Provider>
    );
}

function MultiContextChild() {
    const user = useContext(UserContext);
    const settings = useContext(SettingsContext);
    return (
        <p style={{ fontSize: settings.fontSize }}>
            {user.name} — Language: {settings.language}
        </p>
    );
}

// ============================================================
// WHEN TO USE CONTEXT
// ============================================================
//
// ✅ Good use cases:
//   - Theme (dark/light mode)
//   - Authentication (logged-in user)
//   - Locale/Language preferences
//   - Feature flags
//
// ❌ Don't use Context for:
//   - High-frequency updates (it re-renders all consumers!)
//   - All global state (use Redux/Zustand for complex state)
//   - Data that only 1-2 components need (just pass props)
//
// PERFORMANCE NOTE:
//   When a context value changes, ALL components that call
//   useContext(ThatContext) will re-render, even if they only
//   use a small part of the value. Split contexts or use
//   memoization to mitigate this.
//
// ============================================================

export { ThemeApp, AuthApp, MultiContextApp, useAuth };
