// ============================================================
// 23 — HIGHER ORDER COMPONENTS (HOC)
// ============================================================
// A Higher Order Component is a FUNCTION that takes a component
// and returns a NEW enhanced component with additional behavior.
//
// Pattern: const Enhanced = withSomething(OriginalComponent)
//
// HOCs were the main pattern before hooks. You'll still see
// them in older codebases and some libraries (e.g., Redux connect).
// ============================================================

import React, { useState, useEffect } from 'react';

// ============================================================
// BASIC HOC — withLogging
// ============================================================
// Logs when the component mounts/unmounts and whenever it renders.

function withLogging(WrappedComponent) {
    return function WithLogging(props) {
        useEffect(() => {
            console.log(`[${WrappedComponent.name}] Mounted`);
            return () => console.log(`[${WrappedComponent.name}] Unmounted`);
        }, []);

        console.log(`[${WrappedComponent.name}] Rendered with props:`, props);

        // Render the original component with all its props
        return <WrappedComponent {...props} />;
    };
}

// Usage:
function HelloWorld({ name }) {
    return <h1>Hello, {name}!</h1>;
}
const HelloWorldWithLogging = withLogging(HelloWorld);
// <HelloWorldWithLogging name="Alice" />

// ============================================================
// withAuth — AUTHENTICATION HOC
// ============================================================
// Renders the component only if user is authenticated.

function withAuth(WrappedComponent) {
    return function WithAuth(props) {
        const [isAuthenticated] = useState(true); // Simulate auth check

        if (!isAuthenticated) {
            return (
                <div>
                    <h2>Access Denied</h2>
                    <p>Please log in to view this content.</p>
                </div>
            );
        }

        return <WrappedComponent {...props} />;
    };
}

// Usage:
function Dashboard({ user }) {
    return <h1>Welcome to Dashboard, {user}!</h1>;
}
const ProtectedDashboard = withAuth(Dashboard);
// <ProtectedDashboard user="Alice" />

// ============================================================
// withData — DATA FETCHING HOC
// ============================================================

function withData(WrappedComponent, url) {
    return function WithData(props) {
        const [data, setData] = useState(null);
        const [loading, setLoading] = useState(true);

        useEffect(() => {
            fetch(url)
                .then((res) => res.json())
                .then((json) => { setData(json); setLoading(false); })
                .catch(() => setLoading(false));
        }, []);

        if (loading) return <p>Loading...</p>;
        return <WrappedComponent {...props} data={data} />;
    };
}

// Usage:
function UserList({ data }) {
    return (
        <ul>{data.map((user) => <li key={user.id}>{user.name}</li>)}</ul>
    );
}
const UserListWithData = withData(UserList, 'https://jsonplaceholder.typicode.com/users');

// ============================================================
// HOC vs HOOKS COMPARISON
// ============================================================
//
//  Feature          | HOC                    | Custom Hook
//  ─────────────────|────────────────────────|──────────────────
//  Reuse logic      | ✅                     | ✅
//  Props conflict   | ❌ Can overwrite props | ✅ No conflict
//  Wrapper hell     | ❌ Nested wrappers     | ✅ No wrappers
//  Debugging        | ❌ Hard (extra layers) | ✅ Easy
//  TypeScript       | ❌ Complex types       | ✅ Simple types
//  Modern standard  | ❌ Legacy pattern      | ✅ Recommended
//
// VERDICT: Use custom hooks for new code. Understand HOCs
// for legacy code and libraries that use them.
//
// ============================================================

export { withLogging, HelloWorldWithLogging, withAuth, ProtectedDashboard, withData, UserListWithData };
