// ============================================================
// 24 — RENDER PROPS PATTERN
// ============================================================
// A "render prop" is a prop whose value is a FUNCTION that
// returns JSX. It lets a component share its internal state/
// logic with whoever renders it, without prescribing the UI.
//
// The component handles LOGIC, the consumer handles RENDERING.
// ============================================================

import React, { useState, useEffect } from 'react';

// ============================================================
// BASIC RENDER PROP — Mouse Tracker
// ============================================================

function MouseTracker({ render }) {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        setPosition({ x: e.clientX, y: e.clientY });
    };

    return (
        <div onMouseMove={handleMouseMove} style={{ height: 200, border: '1px solid #ccc' }}>
            {/* The parent decides HOW to render the position */}
            {render(position)}
        </div>
    );
}

// Usage — different UIs with the same logic:
function MouseTrackerDemo() {
    return (
        <div>
            {/* Simple text */}
            <MouseTracker render={({ x, y }) => <p>Mouse: ({x}, {y})</p>} />

            {/* Visual dot */}
            <MouseTracker
                render={({ x, y }) => (
                    <div
                        style={{
                            width: 20, height: 20, borderRadius: '50%',
                            backgroundColor: 'red', position: 'absolute',
                            left: x - 10, top: y - 10, pointerEvents: 'none',
                        }}
                    />
                )}
            />
        </div>
    );
}

// ============================================================
// "CHILDREN AS A FUNCTION" PATTERN
// ============================================================
// Instead of a named "render" prop, use children as a function.
// This is the more common variant.

function Toggle({ children }) {
    const [isOn, setIsOn] = useState(false);
    const toggle = () => setIsOn((prev) => !prev);

    // Children is a function that receives the state and toggle
    return children({ isOn, toggle });
}

// Usage:
function ToggleDemo() {
    return (
        <Toggle>
            {({ isOn, toggle }) => (
                <div>
                    <p>The toggle is {isOn ? 'ON' : 'OFF'}</p>
                    <button onClick={toggle}>{isOn ? 'Turn Off' : 'Turn On'}</button>
                </div>
            )}
        </Toggle>
    );
}

// ============================================================
// FETCH RENDER PROP COMPONENT
// ============================================================

function Fetch({ url, children }) {
    const [state, setState] = useState({ data: null, loading: true, error: null });

    useEffect(() => {
        setState({ data: null, loading: true, error: null });
        fetch(url)
            .then((res) => res.json())
            .then((data) => setState({ data, loading: false, error: null }))
            .catch((error) => setState({ data: null, loading: false, error: error.message }));
    }, [url]);

    return children(state);
}

// Usage:
function FetchDemo() {
    return (
        <Fetch url="https://jsonplaceholder.typicode.com/users/1">
            {({ data, loading, error }) => {
                if (loading) return <p>Loading...</p>;
                if (error) return <p>Error: {error}</p>;
                return <p>{data.name} — {data.email}</p>;
            }}
        </Fetch>
    );
}

// ============================================================
// RENDER PROPS vs HOOKS vs HOCs
// ============================================================
//
//  Feature           | Render Props   | Hooks          | HOCs
//  ──────────────────|────────────────|────────────────|──────────
//  Logic reuse       | ✅             | ✅             | ✅
//  Wrapper nesting   | ❌ Nested JSX  | ✅ None        | ❌ Wrapped components
//  Readability       | Medium         | ✅ Best        | ❌ Confusing
//  Flexibility       | ✅ Very        | ✅ Very        | Medium
//  Modern standard   | ❌ Legacy      | ✅ Recommended | ❌ Legacy
//
// VERDICT: Use custom hooks for new code.
// Understand render props for libraries that still use them.
//
// ============================================================

export { MouseTracker, MouseTrackerDemo, Toggle, ToggleDemo, Fetch, FetchDemo };
