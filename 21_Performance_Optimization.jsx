// ============================================================
// 21 — PERFORMANCE OPTIMIZATION
// ============================================================
// React is fast by default, but large apps can have perf issues.
// These tools help you optimize rendering.
// ============================================================

import React, { useState, useMemo, useCallback, memo, lazy, Suspense } from 'react';

// ============================================================
// React.memo — PREVENT UNNECESSARY RE-RENDERS
// ============================================================
// Wraps a component so it only re-renders when its PROPS change.
// Uses shallow comparison by default.

const ExpensiveList = memo(function ExpensiveList({ items }) {
    console.log('ExpensiveList rendered');
    return (
        <ul>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
    );
});
// If parent re-renders but items hasn't changed (same reference),
// ExpensiveList will NOT re-render.

// --- Custom comparison function ---
const UserCard = memo(
    function UserCard({ user, onClick }) {
        console.log('UserCard rendered for', user.name);
        return (
            <div>
                <h3>{user.name}</h3>
                <button onClick={onClick}>Click</button>
            </div>
        );
    },
    (prevProps, nextProps) => {
        // Return true if props are "equal" (skip re-render)
        // Return false if props changed (re-render)
        return prevProps.user.id === nextProps.user.id;
    }
);

// ============================================================
// useMemo — MEMOIZE EXPENSIVE VALUES
// ============================================================

function FilteredList() {
    const [query, setQuery] = useState('');
    const [count, setCount] = useState(0);

    const allItems = Array.from({ length: 5000 }, (_, i) => `Item ${i + 1}`);

    // ❌ Without useMemo: filters on EVERY render (even when count changes)
    // const filtered = allItems.filter(i => i.includes(query));

    // ✅ With useMemo: only filters when query changes
    const filtered = useMemo(() => {
        console.log('Filtering...');
        return allItems.filter((item) => item.toLowerCase().includes(query.toLowerCase()));
    }, [query]); // Only recomputes when query changes

    return (
        <div>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter..." />
            <button onClick={() => setCount(count + 1)}>Count: {count} (doesn't re-filter)</button>
            <p>{filtered.length} results</p>
        </div>
    );
}

// ============================================================
// useCallback — MEMOIZE FUNCTIONS
// ============================================================

function ParentComponent() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState('');

    // Without useCallback: new function on every render
    // → MemoizedChild re-renders even when only text changes
    // const handleClick = () => setCount(c => c + 1);

    // With useCallback: same function reference between renders
    const handleClick = useCallback(() => {
        setCount((c) => c + 1);
    }, []);

    return (
        <div>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type..." />
            <p>Count: {count}</p>
            <MemoizedChild onClick={handleClick} />
            {/* MemoizedChild won't re-render when text changes */}
        </div>
    );
}

const MemoizedChild = memo(function MemoizedChild({ onClick }) {
    console.log('MemoizedChild rendered');
    return <button onClick={onClick}>Increment from child</button>;
});

// ============================================================
// CODE SPLITTING WITH React.lazy + Suspense
// ============================================================
// Split your bundle so users only download the code they need.

// Instead of: import HeavyComponent from './HeavyComponent';
// Use lazy loading:
const HeavyComponent = lazy(() => import('./HeavyComponent'));

function LazyLoadExample() {
    const [show, setShow] = useState(false);

    return (
        <div>
            <button onClick={() => setShow(true)}>Load Heavy Component</button>
            {show && (
                <Suspense fallback={<p>Loading component...</p>}>
                    <HeavyComponent />
                    {/* Component's JS bundle is downloaded only when shown */}
                </Suspense>
            )}
        </div>
    );
}

// Route-based code splitting:
// const Home = lazy(() => import('./pages/Home'));
// const About = lazy(() => import('./pages/About'));
//
// <Suspense fallback={<Loading />}>
//   <Routes>
//     <Route path="/" element={<Home />} />
//     <Route path="/about" element={<About />} />
//   </Routes>
// </Suspense>

// ============================================================
// AVOIDING COMMON PERFORMANCE PITFALLS
// ============================================================

function CommonPitfalls() {
    const [count, setCount] = useState(0);

    // ❌ PITFALL 1: Creating new objects/arrays in render
    // This creates a NEW array reference every render
    // const style = { color: 'red' }; // new object each time!
    // <Child style={style} />  // Child sees new prop → re-renders

    // ✅ FIX: useMemo or move outside component
    const style = useMemo(() => ({ color: 'red' }), []);

    // ❌ PITFALL 2: Inline function in render
    // <Child onClick={() => doSomething()} />
    // New function every render → memo'd child still re-renders

    // ✅ FIX: useCallback
    const handleClick = useCallback(() => {
        console.log('clicked');
    }, []);

    // ❌ PITFALL 3: Unnecessary state
    // Don't put derived data in state
    // const [firstName, setFirstName] = useState('John');
    // const [fullName, setFullName] = useState('John Doe'); // ❌ derive it!

    // ✅ FIX: Derive from existing state
    // const fullName = `${firstName} ${lastName}`; // computed, not stored

    return <div>Check comments for pitfalls</div>;
}

// ============================================================
// OPTIMIZATION DECISION TREE
// ============================================================
//
// Is the app slow? → NO → Don't optimize!
//                  → YES →
//   Is a component re-rendering too often?
//     → Wrap with React.memo()
//     → Use useCallback for function props
//     → Use useMemo for object/array props
//
//   Is a computation slow?
//     → Use useMemo to cache the result
//
//   Is the bundle too large?
//     → Use React.lazy + Suspense for code splitting
//
//   Is a list very long?
//     → Use virtualization (react-window or react-virtuoso)
//
// GOLDEN RULE: Measure first, optimize second.
// Use React DevTools Profiler to identify actual bottlenecks.
//
// ============================================================

export {
    ExpensiveList,
    UserCard,
    FilteredList,
    ParentComponent,
    MemoizedChild,
    LazyLoadExample,
    CommonPitfalls,
};
