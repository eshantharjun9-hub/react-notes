// ============================================================
// 12 — CORE HOOKS (useState, useEffect, useRef, useMemo, useCallback)
// ============================================================
// Hooks are functions that let you "hook into" React features
// from functional components.
//
// RULES OF HOOKS:
//   1. Only call hooks at the TOP LEVEL (not inside loops,
//      conditions, or nested functions)
//   2. Only call hooks from React function components or
//      custom hooks (not from regular JS functions)
// ============================================================

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';

// ============================================================
// useRef — PERSIST VALUES WITHOUT RE-RENDERING
// ============================================================
// useRef returns a mutable object { current: value }
// Changing .current does NOT cause a re-render.
//
// Two main use cases:
//   1. Access DOM elements directly
//   2. Store mutable values that persist across renders

// --- USE CASE 1: DOM Access ---
function FocusInput() {
    const inputRef = useRef(null);

    const handleClick = () => {
        inputRef.current.focus(); // Directly access the DOM element
        inputRef.current.style.borderColor = 'blue';
    };

    return (
        <div>
            <input ref={inputRef} placeholder="Click button to focus me" />
            <button onClick={handleClick}>Focus Input</button>
        </div>
    );
}

// --- USE CASE 2: Persisting values across renders ---
function RenderCounter() {
    const [count, setCount] = useState(0);
    const renderCount = useRef(0);

    // This runs every render, but changing ref doesn't cause re-render
    renderCount.current += 1;

    return (
        <div>
            <p>Count: {count}</p>
            <p>This component has rendered {renderCount.current} times</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
}

// --- USE CASE 3: Storing previous state ---
function PreviousValue() {
    const [count, setCount] = useState(0);
    const prevCountRef = useRef(0);

    useEffect(() => {
        prevCountRef.current = count; // Update after render
    }, [count]);

    return (
        <div>
            <p>Current: {count} | Previous: {prevCountRef.current}</p>
            <button onClick={() => setCount(count + 1)}>+1</button>
        </div>
    );
}

// --- USE CASE 4: Storing interval/timeout IDs ---
function StopWatch() {
    const [time, setTime] = useState(0);
    const [running, setRunning] = useState(false);
    const intervalRef = useRef(null);

    const start = () => {
        if (running) return;
        setRunning(true);
        intervalRef.current = setInterval(() => {
            setTime((prev) => prev + 10);
        }, 10);
    };

    const stop = () => {
        clearInterval(intervalRef.current);
        setRunning(false);
    };

    const reset = () => {
        clearInterval(intervalRef.current);
        setRunning(false);
        setTime(0);
    };

    return (
        <div>
            <p>{(time / 1000).toFixed(2)}s</p>
            <button onClick={start}>Start</button>
            <button onClick={stop}>Stop</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}

// ============================================================
// useRef vs useState COMPARISON
// ============================================================
//
//  Feature          | useState          | useRef
//  ─────────────────|───────────────────|──────────────────
//  Triggers render? | ✅ Yes            | ❌ No
//  Persists?        | ✅ Across renders | ✅ Across renders
//  Access pattern   | [val, setVal]     | ref.current
//  Use for          | UI data           | DOM refs, timers, etc.
//
// ============================================================

// ============================================================
// useMemo — MEMOIZE EXPENSIVE COMPUTATIONS
// ============================================================
// Returns a MEMOIZED VALUE. Only recomputes when dependencies change.
// Use for expensive calculations that don't need to run every render.

function ExpensiveCalculation() {
    const [count, setCount] = useState(0);
    const [query, setQuery] = useState('');

    // ❌ Without useMemo: runs EVERY render (even when typing in query)
    // const result = slowCalculation(count);

    // ✅ With useMemo: only recalculates when count changes
    const result = useMemo(() => {
        console.log('Running expensive calculation...');
        return slowCalculation(count);
    }, [count]); // Only re-runs when count changes

    return (
        <div>
            <p>Calculation result: {result}</p>
            <button onClick={() => setCount(count + 1)}>Increment ({count})</button>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type here (no recalc)" />
        </div>
    );
}

// Simulates an expensive computation
function slowCalculation(num) {
    let result = 0;
    for (let i = 0; i < 100000000; i++) {
        result += num;
    }
    return result;
}

// --- useMemo for referential equality ---
function MemoizedObject() {
    const [name, setName] = useState('Alice');
    const [age, setAge] = useState(25);

    // Without useMemo: new object every render → child may re-render
    // const user = { name, age };

    // With useMemo: same reference unless name or age changes
    const user = useMemo(() => ({ name, age }), [name, age]);

    return (
        <div>
            <UserDisplay user={user} />
            <button onClick={() => setAge(age + 1)}>Birthday!</button>
        </div>
    );
}

function UserDisplay({ user }) {
    console.log('UserDisplay rendered');
    return <p>{user.name}, {user.age}</p>;
}

// ============================================================
// useCallback — MEMOIZE FUNCTIONS
// ============================================================
// Returns a MEMOIZED FUNCTION. Only creates a new function
// when dependencies change. Prevents unnecessary child re-renders
// when passing callbacks as props.

function ParentWithCallback() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState('');

    // ❌ Without useCallback: new function every render
    // const handleClick = () => setCount(c => c + 1);

    // ✅ With useCallback: same function reference between renders
    const handleClick = useCallback(() => {
        setCount((c) => c + 1);
    }, []); // No deps needed since we use updater function

    const handleReset = useCallback(() => {
        setCount(0);
    }, []);

    return (
        <div>
            <p>Count: {count}</p>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type..." />
            {/* These won't cause ExpensiveChild to re-render when text changes */}
            <ExpensiveChild onClick={handleClick} onReset={handleReset} />
        </div>
    );
}

// React.memo prevents re-render if props haven't changed
const ExpensiveChild = React.memo(function ExpensiveChild({ onClick, onReset }) {
    console.log('ExpensiveChild rendered');
    return (
        <div>
            <button onClick={onClick}>Increment</button>
            <button onClick={onReset}>Reset</button>
        </div>
    );
});

// ============================================================
// useMemo vs useCallback
// ============================================================
//
//  Hook         | Memoizes | Returns          | Use For
//  ─────────────|──────────|──────────────────|──────────────
//  useMemo      | Value    | The computed val | Expensive calcs
//  useCallback  | Function | The function     | Callback props
//
// useMemo(() => fn, [deps])      ← returns the RESULT of fn
// useCallback(fn, [deps])        ← returns fn itself
//
// useCallback(fn, deps) is equivalent to useMemo(() => fn, deps)

// ============================================================
// WHEN NOT TO OPTIMIZE
// ============================================================
//
// Don't prematurely optimize! useMemo and useCallback add
// complexity. Only use them when:
//
//   1. You have measurably slow calculations (useMemo)
//   2. You pass callbacks to memoized children (useCallback)
//   3. A value is used as a dependency in another hook
//
// Most components are fast enough WITHOUT optimization.
// "Premature optimization is the root of all evil" — Knuth

// ============================================================

export {
    FocusInput,
    RenderCounter,
    PreviousValue,
    StopWatch,
    ExpensiveCalculation,
    MemoizedObject,
    ParentWithCallback,
    ExpensiveChild,
};
