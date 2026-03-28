// ============================================================
// 22 — CUSTOM HOOKS
// ============================================================
// Custom hooks let you extract and reuse stateful logic
// between components. They are regular JS functions that
// use built-in hooks (useState, useEffect, etc.).
//
// Rules:
//   1. Name must start with "use" (useToggle, useFetch, etc.)
//   2. Can call other hooks (useState, useEffect, etc.)
//   3. Each call to a custom hook gets its own isolated state
// ============================================================

import React, { useState, useEffect, useRef, useCallback } from 'react';

// ============================================================
// useToggle — Boolean toggle
// ============================================================

function useToggle(initialValue = false) {
    const [value, setValue] = useState(initialValue);
    const toggle = useCallback(() => setValue((v) => !v), []);
    const setTrue = useCallback(() => setValue(true), []);
    const setFalse = useCallback(() => setValue(false), []);
    return { value, toggle, setTrue, setFalse };
}

// Usage:
function ToggleDemo() {
    const { value: isOpen, toggle } = useToggle(false);
    return (
        <div>
            <button onClick={toggle}>{isOpen ? 'Close' : 'Open'}</button>
            {isOpen && <p>Panel is open!</p>}
        </div>
    );
}

// ============================================================
// useLocalStorage — Sync state with localStorage
// ============================================================

function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const stored = localStorage.getItem(key);
            return stored ? JSON.parse(stored) : initialValue;
        } catch {
            return initialValue;
        }
    });

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue];
}

// Usage:
function LocalStorageDemo() {
    const [name, setName] = useLocalStorage('userName', '');
    return (
        <div>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Persisted name" />
            <p>Stored: {name} (survives page refresh!)</p>
        </div>
    );
}

// ============================================================
// useFetch — Reusable Data Fetching
// ============================================================

function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);

        fetch(url, { signal: controller.signal })
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((json) => { setData(json); setError(null); })
            .catch((err) => { if (err.name !== 'AbortError') setError(err.message); })
            .finally(() => setLoading(false));

        return () => controller.abort();
    }, [url]);

    return { data, loading, error };
}

// Usage:
function FetchDemo() {
    const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users/1');
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;
    return <p>{data.name} — {data.email}</p>;
}

// ============================================================
// useDebounce — Debounce a value
// ============================================================

function useDebounce(value, delay = 500) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);

    return debouncedValue;
}

// Usage:
function SearchWithDebounce() {
    const [query, setQuery] = useState('');
    const debouncedQuery = useDebounce(query, 300);

    useEffect(() => {
        if (debouncedQuery) {
            console.log('Searching for:', debouncedQuery);
            // fetch(`/api/search?q=${debouncedQuery}`)
        }
    }, [debouncedQuery]);

    return <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." />;
}

// ============================================================
// useWindowSize — Track window dimensions
// ============================================================

function useWindowSize() {
    const [size, setSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight,
    });

    useEffect(() => {
        const handleResize = () => {
            setSize({ width: window.innerWidth, height: window.innerHeight });
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return size;
}

// Usage:
function ResponsiveComponent() {
    const { width, height } = useWindowSize();
    return <p>Window: {width} x {height} | {width < 768 ? 'Mobile' : 'Desktop'}</p>;
}

// ============================================================
// useClickOutside — Detect clicks outside an element
// ============================================================

function useClickOutside(ref, handler) {
    useEffect(() => {
        const listener = (e) => {
            if (!ref.current || ref.current.contains(e.target)) return;
            handler(e);
        };
        document.addEventListener('mousedown', listener);
        return () => document.removeEventListener('mousedown', listener);
    }, [ref, handler]);
}

// Usage:
function Dropdown() {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useClickOutside(dropdownRef, () => setIsOpen(false));

    return (
        <div ref={dropdownRef}>
            <button onClick={() => setIsOpen(!isOpen)}>Menu</button>
            {isOpen && (
                <ul style={{ border: '1px solid #ccc', padding: 10 }}>
                    <li>Option 1</li>
                    <li>Option 2</li>
                    <li>Option 3</li>
                </ul>
            )}
        </div>
    );
}

// ============================================================
// usePrevious — Get the previous render's value
// ============================================================

function usePrevious(value) {
    const ref = useRef();
    useEffect(() => { ref.current = value; }, [value]);
    return ref.current;
}

// Usage:
function CounterWithPrevious() {
    const [count, setCount] = useState(0);
    const prevCount = usePrevious(count);
    return (
        <div>
            <p>Now: {count} | Was: {prevCount}</p>
            <button onClick={() => setCount(count + 1)}>+1</button>
        </div>
    );
}

// ============================================================
// useInterval — Declarative setInterval
// ============================================================

function useInterval(callback, delay) {
    const savedCallback = useRef(callback);

    useEffect(() => { savedCallback.current = callback; }, [callback]);

    useEffect(() => {
        if (delay === null) return; // null delay = paused
        const id = setInterval(() => savedCallback.current(), delay);
        return () => clearInterval(id);
    }, [delay]);
}

// Usage:
function AutoCounter() {
    const [count, setCount] = useState(0);
    const [running, setRunning] = useState(true);

    useInterval(() => setCount((c) => c + 1), running ? 1000 : null);

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Resume'}</button>
        </div>
    );
}

// ============================================================
// SUMMARY — CUSTOM HOOK GUIDELINES
// ============================================================
//
// 1. Name starts with "use" → useToggle, useFetch, etc.
// 2. Each component calling the hook gets its OWN state
// 3. Extract when logic is shared by 2+ components
// 4. Keep hooks focused on one responsibility
// 5. Return values: [value, setter] or { value, actions }
// 6. Can compose hooks (custom hooks can call other custom hooks)
//
// ============================================================

export {
    useToggle, ToggleDemo,
    useLocalStorage, LocalStorageDemo,
    useFetch, FetchDemo,
    useDebounce, SearchWithDebounce,
    useWindowSize, ResponsiveComponent,
    useClickOutside, Dropdown,
    usePrevious, CounterWithPrevious,
    useInterval, AutoCounter,
};
