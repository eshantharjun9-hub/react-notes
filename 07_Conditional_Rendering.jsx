// ============================================================
// 07 — CONDITIONAL RENDERING
// ============================================================
// In React, you can conditionally render different UI elements
// based on state, props, or any JavaScript expression.
// There is NO special template syntax — you use plain JavaScript.
// ============================================================

import React, { useState } from 'react';

// ============================================================
// METHOD 1: IF / ELSE (Before the return)
// ============================================================
// Use regular if/else OUTSIDE the JSX return.
// You cannot use if/else directly inside JSX.

function IfElseExample({ isLoggedIn }) {
    if (isLoggedIn) {
        return (
            <div>
                <h1>Welcome back!</h1>
                <button>Logout</button>
            </div>
        );
    } else {
        return (
            <div>
                <h1>Please sign in</h1>
                <button>Login</button>
            </div>
        );
    }
}
// Usage: <IfElseExample isLoggedIn={true} />

// ============================================================
// METHOD 2: VARIABLE ASSIGNMENT
// ============================================================
// Store JSX in a variable based on conditions, then render it.

function VariableAssignment({ status }) {
    let content;
    let icon;

    if (status === 'loading') {
        icon = '⏳';
        content = <p>Loading data...</p>;
    } else if (status === 'success') {
        icon = '✅';
        content = <p>Data loaded successfully!</p>;
    } else if (status === 'error') {
        icon = '❌';
        content = <p>Something went wrong. Please try again.</p>;
    } else {
        icon = '💤';
        content = <p>Idle — no request made yet.</p>;
    }

    return (
        <div>
            <span>{icon}</span>
            {content}
        </div>
    );
}
// Usage: <VariableAssignment status="success" />

// ============================================================
// METHOD 3: TERNARY OPERATOR (Inline)
// ============================================================
// condition ? <TrueJSX /> : <FalseJSX />
// Best for simple either/or choices inside JSX.

function TernaryExample({ isAdmin }) {
    return (
        <div>
            <h1>Dashboard</h1>
            {isAdmin ? (
                <div>
                    <p>Welcome, Admin! You have full access.</p>
                    <button>Manage Users</button>
                    <button>View Reports</button>
                </div>
            ) : (
                <div>
                    <p>Welcome, User! You have limited access.</p>
                    <button>View Profile</button>
                </div>
            )}
        </div>
    );
}

// ============================================================
// METHOD 4: LOGICAL AND (&&)
// ============================================================
// condition && <JSX />
// Renders the JSX only if the condition is truthy.
// If condition is false, React renders nothing.

function LogicalAndExample({ unreadCount, isPremium }) {
    return (
        <div>
            <h1>Dashboard</h1>

            {/* Show only if there are unread messages */}
            {unreadCount > 0 && (
                <div className="notification">
                    You have {unreadCount} unread messages
                </div>
            )}

            {/* Show premium badge only for premium users */}
            {isPremium && <span className="badge">⭐ Premium</span>}
        </div>
    );
}

// ⚠️ GOTCHA WITH &&
// The && operator returns the LEFT side if it's falsy,
// which can lead to unexpected rendering:

function AndGotcha() {
    const count = 0;

    return (
        <div>
            {/* ❌ BUG: This renders "0" on the screen */}
            {count && <p>You have {count} items</p>}
            {/* JavaScript evaluates: 0 && <p>...</p> → returns 0 */}
            {/* React renders the number 0 as text */}

            {/* ✅ FIX: Use explicit boolean comparison */}
            {count > 0 && <p>You have {count} items</p>}

            {/* Other falsy values and their behavior: */}
            {/* false    → renders nothing ✅ */}
            {/* null     → renders nothing ✅ */}
            {/* undefined→ renders nothing ✅ */}
            {/* 0        → renders "0"     ❌ unexpected */}
            {/* ""       → renders nothing ✅ */}
            {/* NaN      → renders "NaN"   ❌ unexpected */}
        </div>
    );
}

// ============================================================
// METHOD 5: LOGICAL OR (||)
// ============================================================
// value || <FallbackJSX />
// Renders the fallback if value is falsy.

function OrExample({ username }) {
    return (
        <div>
            <h1>Hello, {username || 'Guest'}!</h1>
            {/* If username is empty/null/undefined, shows "Guest" */}
        </div>
    );
}

// ============================================================
// METHOD 6: NULLISH COALESCING (??)
// ============================================================
// value ?? fallback
// Unlike ||, this only triggers for null or undefined
// (not for 0, "", or false)

function NullishExample({ score }) {
    return (
        <div>
            {/* Using || would show "N/A" when score is 0 */}
            <p>Score (||): {score || 'N/A'}</p>  {/* 0 → "N/A" ❌ */}

            {/* Using ?? correctly shows 0 */}
            <p>Score (??): {score ?? 'N/A'}</p>  {/* 0 → 0 ✅ */}
        </div>
    );
}

// ============================================================
// METHOD 7: SWITCH-CASE
// ============================================================
// For multiple distinct states, a switch is cleaner than if/else.

function SwitchExample({ role }) {
    const renderDashboard = () => {
        switch (role) {
            case 'admin':
                return (
                    <div>
                        <h2>Admin Dashboard</h2>
                        <p>Full control: users, settings, reports</p>
                    </div>
                );
            case 'editor':
                return (
                    <div>
                        <h2>Editor Dashboard</h2>
                        <p>Create and edit content</p>
                    </div>
                );
            case 'viewer':
                return (
                    <div>
                        <h2>Viewer Dashboard</h2>
                        <p>Read-only access</p>
                    </div>
                );
            default:
                return (
                    <div>
                        <h2>Unknown Role</h2>
                        <p>Please contact support</p>
                    </div>
                );
        }
    };

    return <div>{renderDashboard()}</div>;
}

// ============================================================
// METHOD 8: OBJECT LOOKUP (MAP-BASED RENDERING)
// ============================================================
// An elegant alternative to switch — map conditions to components.

function ObjectLookupExample({ status }) {
    const statusConfig = {
        idle: { icon: '💤', text: 'Waiting for input...', color: 'gray' },
        loading: { icon: '⏳', text: 'Loading data...', color: 'blue' },
        success: { icon: '✅', text: 'Data loaded!', color: 'green' },
        error: { icon: '❌', text: 'Something went wrong', color: 'red' },
    };

    const config = statusConfig[status] || statusConfig.idle;

    return (
        <div style={{ color: config.color }}>
            <span>{config.icon}</span>
            <p>{config.text}</p>
        </div>
    );
}
// Usage: <ObjectLookupExample status="loading" />

// ============================================================
// RETURNING NULL (Render Nothing)
// ============================================================
// Return null to render absolutely nothing.

function ConditionalNull({ shouldShow }) {
    if (!shouldShow) {
        return null; // Nothing is rendered in the DOM
    }

    return <p>Now you see me!</p>;
}

// ============================================================
// TOGGLE PATTERN (Show/Hide with State)
// ============================================================

function ToggleExample() {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div>
            <button onClick={() => setIsVisible(!isVisible)}>
                {isVisible ? 'Hide' : 'Show'} Details
            </button>

            {isVisible && (
                <div className="details">
                    <p>Here are the hidden details!</p>
                    <p>Click the button again to hide me.</p>
                </div>
            )}
        </div>
    );
}

// ============================================================
// COMBINING MULTIPLE CONDITIONS
// ============================================================

function MultiConditionExample({ user }) {
    const { isLoggedIn, isAdmin, hasNotifications, notificationCount } = user;

    return (
        <div>
            {/* Nested conditions */}
            {isLoggedIn ? (
                <div>
                    <p>Welcome!</p>
                    {isAdmin && <button>Admin Panel</button>}
                    {hasNotifications && notificationCount > 0 && (
                        <span className="badge">{notificationCount}</span>
                    )}
                </div>
            ) : (
                <button>Login</button>
            )}
        </div>
    );
}

// ============================================================
// IIFE PATTERN (Immediately Invoked Function Expression)
// ============================================================
// For complex logic inside JSX, use an IIFE:

function IIFEExample({ score }) {
    return (
        <div>
            <h2>Score: {score}</h2>
            <p>
                Grade:{' '}
                {(() => {
                    if (score >= 90) return 'A';
                    if (score >= 80) return 'B';
                    if (score >= 70) return 'C';
                    if (score >= 60) return 'D';
                    return 'F';
                })()}
            </p>
        </div>
    );
}

// ============================================================
// WHEN TO USE WHICH METHOD
// ============================================================
//
//  Scenario                        | Method
//  ────────────────────────────────|──────────────
//  Two outcomes (either/or)        | Ternary ? :
//  Show or hide something          | && operator
//  Multiple distinct states        | switch/case or object lookup
//  Complex logic                   | if/else before return
//  Render nothing                  | return null
//  Default/fallback values         | || or ??
//
// ============================================================

export {
    IfElseExample,
    VariableAssignment,
    TernaryExample,
    LogicalAndExample,
    AndGotcha,
    OrExample,
    NullishExample,
    SwitchExample,
    ObjectLookupExample,
    ConditionalNull,
    ToggleExample,
    MultiConditionExample,
    IIFEExample,
};
