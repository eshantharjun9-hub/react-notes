// ============================================================
// 30 — REACT 19 NEW FEATURES
// ============================================================
// React 19 introduces major new features including Server
// Components, Actions, the use() hook, and more.
// ============================================================

import React, { useState, useOptimistic, useActionState, use, Suspense } from 'react';

// ============================================================
// SERVER COMPONENTS (React Server Components — RSC)
// ============================================================
//
// Server Components run ONLY on the server. They are NOT
// sent to the client bundle. This means:
//   ✅ Zero impact on client bundle size
//   ✅ Direct access to databases, file system, etc.
//   ✅ Async/await for data fetching (no useEffect!)
//   ❌ Cannot use hooks (useState, useEffect, etc.)
//   ❌ Cannot use event handlers (onClick, etc.)
//
// By default in Next.js App Router, all components are Server Components.
// Add 'use client' directive to make a Client Component.
//
// --- Server Component Example ---
// async function UserProfile({ userId }) {
//   // Direct database access on the server!
//   const user = await db.users.findById(userId);
//   return <h1>{user.name}</h1>;
// }
//
// --- Client Component ---
// 'use client';
// function LikeButton() {
//   const [liked, setLiked] = useState(false);
//   return <button onClick={() => setLiked(!liked)}>{liked ? '❤️' : '🤍'}</button>;
// }
//
// You can nest Client inside Server (and vice versa):
// Server → Client ✅
// Client → Server ✅ (as children prop)

// ============================================================
// ACTIONS (Form Actions)
// ============================================================
// Actions let you pass async functions to form elements.
// React handles pending states, errors, and optimistic updates.

// Server Action (runs on the server):
// 'use server';
// async function submitForm(formData) {
//   const name = formData.get('name');
//   await db.users.create({ name });
// }

// In the component:
// <form action={submitForm}>
//   <input name="name" />
//   <button type="submit">Submit</button>
// </form>
// No onSubmit handler, no e.preventDefault()!

// Client-side action:
function ClientFormAction() {
    const handleSubmit = async (formData) => {
        const name = formData.get('name');
        console.log('Submitted:', name);
        // await fetch('/api/submit', { method: 'POST', body: formData });
    };

    return (
        <form action={handleSubmit}>
            <input name="name" placeholder="Your name" />
            <button type="submit">Submit</button>
        </form>
    );
}

// ============================================================
// useActionState — TRACK ACTION STATUS
// ============================================================
// Replaces the old useFormState. Tracks pending/error state
// of an action automatically.

function FormWithActionState() {
    // useActionState(actionFn, initialState) → [state, formAction, isPending]
    const [state, formAction, isPending] = useActionState(
        async (previousState, formData) => {
            const name = formData.get('name');
            if (!name) return { error: 'Name is required' };
            // await saveToDatabase(name);
            return { success: true, message: `Saved: ${name}` };
        },
        { error: null, success: false, message: '' }
    );

    return (
        <form action={formAction}>
            <input name="name" placeholder="Name" />
            <button type="submit" disabled={isPending}>
                {isPending ? 'Saving...' : 'Save'}
            </button>
            {state.error && <p style={{ color: 'red' }}>{state.error}</p>}
            {state.success && <p style={{ color: 'green' }}>{state.message}</p>}
        </form>
    );
}

// ============================================================
// useOptimistic — OPTIMISTIC UI UPDATES
// ============================================================
// Show the expected result immediately while the action is pending.
// If the action fails, React reverts to the previous state.

function OptimisticTodoList() {
    const [todos, setTodos] = useState([
        { id: 1, text: 'Learn React', sending: false },
    ]);

    const [optimisticTodos, addOptimisticTodo] = useOptimistic(
        todos,
        (currentTodos, newTodoText) => [
            ...currentTodos,
            { id: Date.now(), text: newTodoText, sending: true },
        ]
    );

    const handleSubmit = async (formData) => {
        const text = formData.get('todo');
        addOptimisticTodo(text); // Show immediately

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setTodos((prev) => [...prev, { id: Date.now(), text, sending: false }]);
    };

    return (
        <div>
            <form action={handleSubmit}>
                <input name="todo" placeholder="New todo" />
                <button type="submit">Add</button>
            </form>
            <ul>
                {optimisticTodos.map((todo) => (
                    <li key={todo.id} style={{ opacity: todo.sending ? 0.5 : 1 }}>
                        {todo.text} {todo.sending && '(saving...)'}
                    </li>
                ))}
            </ul>
        </div>
    );
}

// ============================================================
// use() HOOK — READ PROMISES AND CONTEXT
// ============================================================
// The use() hook can read a Promise or Context value.
// Unlike other hooks, use() CAN be called inside conditions and loops.

// --- Reading a Promise ---
function UserData({ userPromise }) {
    // use() suspends the component until the Promise resolves
    const user = use(userPromise);
    return <p>{user.name} — {user.email}</p>;
}

function UserPage() {
    const userPromise = fetch('https://jsonplaceholder.typicode.com/users/1')
        .then((res) => res.json());

    return (
        <Suspense fallback={<p>Loading user...</p>}>
            <UserData userPromise={userPromise} />
        </Suspense>
    );
}

// --- use() can be called conditionally (unlike other hooks!) ---
// function ConditionalUse({ shouldLoad, dataPromise }) {
//   if (shouldLoad) {
//     const data = use(dataPromise); // ✅ OK inside a condition!
//     return <p>{data.title}</p>;
//   }
//   return <p>Not loading</p>;
// }

// ============================================================
// OTHER REACT 19 IMPROVEMENTS
// ============================================================
//
// 1. ref as a prop (no more forwardRef needed!)
//    function Input({ ref, ...props }) {
//      return <input ref={ref} {...props} />;
//    }
//
// 2. Document Metadata in Components:
//    function BlogPost({ title }) {
//      return (
//        <>
//          <title>{title}</title>
//          <meta name="description" content={title} />
//          <h1>{title}</h1>
//        </>
//      );
//    }
//    React hoists <title> and <meta> to <head> automatically!
//
// 3. Improved error reporting:
//    Better error messages with component stacks
//
// 4. Cleanup functions in refs:
//    <div ref={(node) => {
//      // setup
//      return () => { /* cleanup */ };
//    }} />
//
// ============================================================
// SUMMARY
// ============================================================
//
//  Feature           | What It Does
//  ──────────────────|──────────────────────────────────────────
//  Server Components | Run on server only, zero client JS
//  Actions           | Async functions for form handling
//  useActionState    | Track pending/error state of actions
//  useOptimistic     | Optimistic UI updates during async work
//  use()             | Read promises/context, works in conditions
//  ref as prop       | No forwardRef needed anymore
//  Document metadata | <title>, <meta> anywhere in component tree
//
// ============================================================

export { ClientFormAction, FormWithActionState, OptimisticTodoList, UserPage };
