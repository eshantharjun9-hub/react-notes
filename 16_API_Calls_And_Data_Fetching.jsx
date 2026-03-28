// ============================================================
// 16 — API CALLS AND DATA FETCHING
// ============================================================
// Fetching data from APIs is one of the most common tasks.
// React doesn't have a built-in data fetching solution —
// you use fetch(), axios, or libraries like TanStack Query.
// ============================================================

import React, { useState, useEffect } from 'react';

// ============================================================
// BASIC FETCH WITH useEffect
// ============================================================

function BasicFetch() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => {
                setUsers(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []); // Empty deps = run once on mount

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <ul>
            {users.map((user) => (
                <li key={user.id}>{user.name} — {user.email}</li>
            ))}
        </ul>
    );
}

// ============================================================
// ASYNC/AWAIT PATTERN
// ============================================================
// You can't make useEffect itself async, but you CAN define
// an async function inside it and call it.

function AsyncFetch() {
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                setPost(data);
            } catch (err) {
                console.error('Fetch error:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (!post) return <p>No data</p>;
    return <div><h2>{post.title}</h2><p>{post.body}</p></div>;
}
// ❌ DON'T DO: useEffect(async () => { ... })
// ❌ Because useEffect expects cleanup function or undefined, not a Promise

// ============================================================
// CLEANUP — AVOIDING STATE UPDATES ON UNMOUNTED COMPONENTS
// ============================================================

function FetchWithCleanup({ userId }) {
    const [user, setUser] = useState(null);

    useEffect(() => {
        let isCancelled = false;

        const fetchUser = async () => {
            const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
            const data = await res.json();

            if (!isCancelled) {
                setUser(data); // Only update if component is still mounted
            }
        };

        fetchUser();

        return () => {
            isCancelled = true; // Prevents state update after unmount
        };
    }, [userId]);

    return user ? <p>{user.name}</p> : <p>Loading...</p>;
}

// ============================================================
// ABORT CONTROLLER (Better cancellation)
// ============================================================

function FetchWithAbort({ url }) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();

        const fetchData = async () => {
            try {
                const res = await fetch(url, { signal: controller.signal });
                const json = await res.json();
                setData(json);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    console.error('Fetch error:', err);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchData();

        return () => controller.abort(); // Cancels the request on cleanup
    }, [url]);

    if (loading) return <p>Loading...</p>;
    return <pre>{JSON.stringify(data, null, 2)}</pre>;
}

// ============================================================
// POST / PUT / DELETE REQUESTS
// ============================================================

function CRUDOperations() {
    const [title, setTitle] = useState('');

    // POST (Create)
    const createPost = async () => {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, body: 'Content', userId: 1 }),
        });
        const data = await res.json();
        console.log('Created:', data);
    };

    // PUT (Update entire resource)
    const updatePost = async () => {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: 1, title: 'Updated', body: 'New body', userId: 1 }),
        });
        const data = await res.json();
        console.log('Updated:', data);
    };

    // PATCH (Partial update)
    const patchPost = async () => {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: 'Patched title' }),
        });
        const data = await res.json();
        console.log('Patched:', data);
    };

    // DELETE
    const deletePost = async () => {
        await fetch('https://jsonplaceholder.typicode.com/posts/1', { method: 'DELETE' });
        console.log('Deleted');
    };

    return (
        <div>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
            <button onClick={createPost}>POST</button>
            <button onClick={updatePost}>PUT</button>
            <button onClick={patchPost}>PATCH</button>
            <button onClick={deletePost}>DELETE</button>
        </div>
    );
}

// ============================================================
// CUSTOM HOOK FOR DATA FETCHING (Reusable)
// ============================================================

function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        const fetchData = async () => {
            try {
                setLoading(true);
                const res = await fetch(url, { signal: controller.signal });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const json = await res.json();
                setData(json);
                setError(null);
            } catch (err) {
                if (err.name !== 'AbortError') setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        return () => controller.abort();
    }, [url]);

    return { data, loading, error };
}

// Usage of the custom hook:
function UserWithCustomHook() {
    const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users/1');

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;
    return <p>{data.name} — {data.email}</p>;
}

// ============================================================
// LOADING / ERROR / DATA STATES PATTERN
// ============================================================
//
// Every fetch should manage 3 states:
//   1. loading (boolean) — show spinner/skeleton
//   2. error (string|null) — show error message
//   3. data (any|null) — show the content
//
// Render flow:
//   if (loading) → show spinner
//   if (error) → show error message
//   if (data) → show content
//
// ============================================================

export {
    BasicFetch,
    AsyncFetch,
    FetchWithCleanup,
    FetchWithAbort,
    CRUDOperations,
    useFetch,
    UserWithCustomHook,
};
