// ============================================================
// 11 — COMPONENT LIFECYCLE AND useEffect
// ============================================================
// "Lifecycle" = the stages a component goes through:
//   1. MOUNTING    — component is created & inserted into DOM
//   2. UPDATING    — component re-renders due to state/prop changes
//   3. UNMOUNTING  — component is removed from the DOM
//
// In functional components, useEffect handles all lifecycle needs.
// ============================================================

import React, { useState, useEffect } from 'react';

// ============================================================
// BASIC useEffect — RUNS AFTER EVERY RENDER
// ============================================================
function EveryRenderEffect() {
    const [count, setCount] = useState(0);

    // No dependency array → runs after EVERY render
    useEffect(() => {
        console.log('Effect ran! Count is:', count);
        document.title = `Count: ${count}`;
    });

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
}

// ============================================================
// useEffect WITH EMPTY DEPENDENCY ARRAY — MOUNT ONLY
// ============================================================
// Runs ONCE after the first render (like componentDidMount).

function MountOnlyEffect() {
    const [data, setData] = useState(null);

    useEffect(() => {
        console.log('Component mounted! This runs only once.');

        // Simulate fetching data
        setTimeout(() => {
            setData({ name: 'Alice', role: 'Developer' });
        }, 1000);
    }, []); // ← Empty array = run only on mount

    if (!data) return <p>Loading...</p>;
    return <p>{data.name} — {data.role}</p>;
}

// ============================================================
// useEffect WITH DEPENDENCIES — RUNS WHEN DEPS CHANGE
// ============================================================
// Runs on mount AND whenever any dependency value changes.

function DependencyEffect() {
    const [userId, setUserId] = useState(1);
    const [user, setUser] = useState(null);

    useEffect(() => {
        console.log(`Fetching user ${userId}...`);
        // Runs whenever userId changes
        fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
            .then((res) => res.json())
            .then((data) => setUser(data));
    }, [userId]); // ← Re-runs when userId changes

    return (
        <div>
            <div>
                <button onClick={() => setUserId(1)}>User 1</button>
                <button onClick={() => setUserId(2)}>User 2</button>
                <button onClick={() => setUserId(3)}>User 3</button>
            </div>
            {user && <p>{user.name} — {user.email}</p>}
        </div>
    );
}

// ============================================================
// DEPENDENCY ARRAY REFERENCE
// ============================================================
//
//  Dependency Array       | When It Runs
//  ───────────────────────|───────────────────────────────
//  (no array)             | After EVERY render
//  []                     | ONLY once on mount
//  [a, b]                 | On mount + when a or b changes
//
// RULES:
//   1. Include ALL variables from the component scope that
//      the effect reads (props, state, functions)
//   2. React's ESLint plugin warns you about missing deps
//   3. Never lie about dependencies — it causes bugs

// ============================================================
// CLEANUP FUNCTION — RUNS ON UNMOUNT
// ============================================================
// Return a function from useEffect to clean up resources.
// This prevents memory leaks.

function CleanupExample() {
    const [isVisible, setIsVisible] = useState(true);

    return (
        <div>
            <button onClick={() => setIsVisible(!isVisible)}>
                {isVisible ? 'Hide' : 'Show'} Timer
            </button>
            {isVisible && <Timer />}
        </div>
    );
}

function Timer() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        console.log('Timer mounted — starting interval');

        const intervalId = setInterval(() => {
            setSeconds((prev) => prev + 1);
        }, 1000);

        // CLEANUP: Runs when component unmounts
        return () => {
            console.log('Timer unmounting — clearing interval');
            clearInterval(intervalId);
        };
    }, []); // Runs once on mount, cleanup on unmount

    return <p>Seconds: {seconds}</p>;
}

// ============================================================
// CLEANUP ON RE-RUN (Dependency Change)
// ============================================================
// When deps change, cleanup runs FIRST (for the old effect),
// then the new effect runs.

function WindowResize() {
    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth);

        window.addEventListener('resize', handleResize);

        // Cleanup: remove the old listener before adding a new one
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []); // Only one event listener, set up on mount

    return <p>Window width: {width}px</p>;
}

// The cleanup execution order:
//   1. Component mounts → effect runs
//   2. Deps change → CLEANUP runs (old effect) → new effect runs
//   3. Component unmounts → CLEANUP runs (final)

// ============================================================
// COMMON useEffect PATTERNS
// ============================================================

// --- Pattern 1: Fetching Data ---
function DataFetcher({ url }) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isCancelled = false; // Prevents setting state on unmounted component

        setLoading(true);
        fetch(url)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((json) => {
                if (!isCancelled) {
                    setData(json);
                    setLoading(false);
                }
            })
            .catch((err) => {
                if (!isCancelled) {
                    setError(err.message);
                    setLoading(false);
                }
            });

        return () => { isCancelled = true; }; // Cleanup
    }, [url]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;
    return <pre>{JSON.stringify(data, null, 2)}</pre>;
}

// --- Pattern 2: Document Title ---
function DynamicTitle() {
    const [title, setTitle] = useState('React App');

    useEffect(() => {
        document.title = title;
    }, [title]);

    return (
        <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Page title..."
        />
    );
}

// --- Pattern 3: Local Storage ---
function LocalStorageSync() {
    const [name, setName] = useState(() => {
        return localStorage.getItem('name') || '';
    });

    useEffect(() => {
        localStorage.setItem('name', name);
    }, [name]);

    return (
        <div>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
            <p>Saved to localStorage: {name}</p>
        </div>
    );
}

// --- Pattern 4: Debounced Search ---
function DebouncedSearch() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);

    useEffect(() => {
        if (!query) { setResults([]); return; }

        const timerId = setTimeout(() => {
            console.log('Searching for:', query);
            // Simulate search results
            setResults([`Result for "${query}" #1`, `Result for "${query}" #2`]);
        }, 500); // Wait 500ms after user stops typing

        return () => clearTimeout(timerId); // Cancel if user types again
    }, [query]);

    return (
        <div>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." />
            <ul>
                {results.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
        </div>
    );
}

// ============================================================
// COMMON MISTAKES WITH useEffect
// ============================================================

// ❌ MISTAKE 1: Infinite loop (missing/wrong deps)
function InfiniteLoopBad() {
    const [data, setData] = useState([]);
    // useEffect(() => {
    //   fetch('/api/data').then(r => r.json()).then(setData);
    // }); // No dep array → runs after EVERY render → setData triggers re-render → infinite loop!
    return <p>Don't do this</p>;
}

// ❌ MISTAKE 2: Object/array in dependency array
function ObjectDepBad() {
    const [count, setCount] = useState(0);
    const options = { page: 1 }; // NEW object every render

    // useEffect(() => {
    //   console.log('This runs every render because options is a new object');
    // }, [options]); // ← options is recreated each render (new reference)

    // ✅ FIX: useMemo or put primitive values in deps
    // const options = useMemo(() => ({ page: 1 }), []);
    return <p>Count: {count}</p>;
}

// ============================================================
// CLASS LIFECYCLE → HOOKS MAPPING (for reference)
// ============================================================
//
//  Class Lifecycle        | Hooks Equivalent
//  ───────────────────────|──────────────────────────────────
//  componentDidMount      | useEffect(() => { ... }, [])
//  componentDidUpdate     | useEffect(() => { ... }, [deps])
//  componentWillUnmount   | useEffect(() => { return () => { cleanup }; }, [])
//  shouldComponentUpdate  | React.memo()
//
// ============================================================

export {
    EveryRenderEffect,
    MountOnlyEffect,
    DependencyEffect,
    CleanupExample,
    Timer,
    WindowResize,
    DataFetcher,
    DynamicTitle,
    LocalStorageSync,
    DebouncedSearch,
};
