// ============================================================
// 29 — REACT INTERNALS (Fiber, Reconciliation, Diffing)
// ============================================================
// Understanding React's internals helps you write better code
// and debug performance issues. This is how React works
// "under the hood."
// ============================================================

import React from 'react';

// ============================================================
// THE RENDERING PIPELINE
// ============================================================
//
// When you call setState or change props, React goes through:
//
//   1. TRIGGER  → Something changes (state, props, parent re-render)
//   2. RENDER   → React calls your component function to get new JSX
//   3. COMMIT   → React updates the real DOM with the changes
//
//   Trigger → Render → Commit
//
// IMPORTANT: "Render" does NOT mean updating the DOM!
// "Render" = calling your function to get new JSX.
// "Commit" = actually touching the DOM.

// ============================================================
// RECONCILIATION — THE DIFFING ALGORITHM
// ============================================================
//
// When React "renders," it creates a new Virtual DOM tree.
// It then DIFFS the new tree against the previous tree.
// This is called RECONCILIATION.
//
// React uses two heuristics to make this O(n) instead of O(n³):
//
//   1. DIFFERENT TYPE = destroy and rebuild
//      If the root element type changes (e.g., <div> → <span>),
//      React tears down the entire old subtree and builds a new one.
//
//   2. KEYS identify elements in lists
//      Keys tell React which items are the same across renders,
//      allowing it to reuse and reorder DOM nodes efficiently.

// Example of Rule 1:
function ReconciliationRule1() {
    // If isAdmin changes from true to false:
    //   React sees: <AdminPanel /> → <UserPanel />
    //   Different types → DESTROYS AdminPanel and CREATES UserPanel from scratch
    //   All state inside AdminPanel is LOST!
    const isAdmin = true;
    return isAdmin ? <AdminPanel /> : <UserPanel />;
}

function AdminPanel() { return <div>Admin</div>; }
function UserPanel() { return <div>User</div>; }

// To PRESERVE state, keep the same component type:
function PreserveState({ isAdmin }) {
    // Same component type (Panel) → state is preserved
    return <Panel role={isAdmin ? 'admin' : 'user'} />;
}
function Panel({ role }) { return <div>{role}</div>; }

// ============================================================
// REACT FIBER — THE ENGINE
// ============================================================
//
// Fiber is React's internal reconciliation engine (since React 16).
//
// Before Fiber (Stack Reconciler):
//   React processed the entire tree synchronously.
//   A large tree could block the main thread → frozen UI.
//
// With Fiber:
//   React can PAUSE, RESUME, and PRIORITIZE work.
//   It breaks rendering into small units called "fibers."
//
// Each fiber is a JavaScript object representing a component:
// {
//   type: 'div' or MyComponent,
//   props: { ... },
//   stateNode: DOM element reference,
//   child: first child fiber,
//   sibling: next sibling fiber,
//   return: parent fiber,
//   alternate: previous version (for diffing),
//   effectTag: what to do (PLACEMENT, UPDATE, DELETION),
// }
//
// The fiber tree is a linked list, not a nested tree.
// This allows React to traverse it incrementally.

// ============================================================
// TWO PHASES OF RENDERING
// ============================================================
//
// PHASE 1: RENDER (Reconciliation)
//   - Can be INTERRUPTED and RESTARTED
//   - Calls component functions to get new JSX
//   - Diffs old vs new fiber trees
//   - Creates a list of DOM changes ("effects")
//   - Calls: constructor, render, getDerivedStateFromProps
//   - NO side effects allowed here!
//
// PHASE 2: COMMIT
//   - Cannot be interrupted (synchronous)
//   - Applies DOM changes (insert, update, remove nodes)
//   - Calls: componentDidMount, componentDidUpdate, useEffect
//   - Side effects happen here
//
// This is why useEffect runs AFTER the DOM is painted,
// and why you shouldn't do side effects in the render function.

// ============================================================
// CONCURRENT RENDERING (React 18+)
// ============================================================
//
// Enables React to prepare multiple versions of the UI at once.
//
// Key features:
//   - React can pause rendering to handle urgent updates first
//   - useTransition: mark state updates as non-urgent
//   - useDeferredValue: defer updating a value
//   - Automatic batching: multiple setState → one re-render
//   - Suspense for data fetching: show fallback while loading
//
// Example priority system:
//   HIGH: User input (typing, clicking) → must be instant
//   LOW: Rendering a filtered list → can be deferred
//
// React handles this automatically when you use createRoot.

// ============================================================
// BATCHING — HOW REACT GROUPS STATE UPDATES
// ============================================================
//
// React 17: Only batches inside event handlers
// React 18+: Batches EVERYWHERE (events, promises, timeouts)

function BatchingExample() {
    const [a, setA] = React.useState(0);
    const [b, setB] = React.useState(0);

    const handleClick = () => {
        setA((prev) => prev + 1);
        setB((prev) => prev + 1);
        // React batches these → only ONE re-render, not two
    };

    const handleAsync = async () => {
        await fetch('/api/data');
        setA((prev) => prev + 1);
        setB((prev) => prev + 1);
        // React 18: STILL batched → one re-render ✅
        // React 17: would have been TWO re-renders ❌
    };

    return (
        <div>
            <p>a: {a}, b: {b}</p>
            <button onClick={handleClick}>Sync Update</button>
            <button onClick={handleAsync}>Async Update</button>
        </div>
    );
}

// ============================================================
// THE KEY PROP AND RESETTING STATE
// ============================================================

function ResetWithKey() {
    const [userId, setUserId] = React.useState(1);

    return (
        <div>
            <button onClick={() => setUserId(1)}>User 1</button>
            <button onClick={() => setUserId(2)}>User 2</button>

            {/* Changing key DESTROYS the old instance and creates a new one */}
            {/* All internal state is RESET */}
            <UserProfile key={userId} userId={userId} />
        </div>
    );
}

function UserProfile({ userId }) {
    const [editing, setEditing] = React.useState(false);
    return (
        <div>
            <p>User {userId} — Editing: {editing.toString()}</p>
            <button onClick={() => setEditing(true)}>Edit</button>
        </div>
    );
}

// ============================================================
// STRICT MODE
// ============================================================
//
// <React.StrictMode> is a development-only wrapper that:
//   1. Renders components TWICE to detect impure renders
//   2. Runs effects TWICE to detect missing cleanup
//   3. Warns about deprecated APIs
//
// It does NOT affect production builds.
// If your component breaks in StrictMode, you have a bug.

// ============================================================
// SUMMARY
// ============================================================
//
//  Concept          | Key Takeaway
//  ─────────────────|──────────────────────────────────────────
//  Virtual DOM      | Lightweight copy of DOM, diffed for changes
//  Reconciliation   | Comparing old/new trees to find minimal updates
//  Fiber            | Linked-list engine that enables incremental work
//  Render Phase     | Interruptible — computes changes, no side effects
//  Commit Phase     | Synchronous — applies DOM changes, runs effects
//  Batching         | Multiple setState → single re-render
//  Concurrent       | React can pause/prioritize rendering (React 18+)
//  Key prop         | Controls identity — changing key resets state
//
// ============================================================

export { ReconciliationRule1, PreserveState, BatchingExample, ResetWithKey };
