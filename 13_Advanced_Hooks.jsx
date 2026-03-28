// ============================================================
// 13 — ADVANCED HOOKS
// ============================================================
// useReducer, useContext, useId, useDeferredValue, useTransition
// ============================================================

import React, { useReducer, useContext, createContext, useId, useDeferredValue, useTransition, useState, useMemo } from 'react';

// ============================================================
// useReducer — COMPLEX STATE LOGIC
// ============================================================
// Like useState but for complex state with multiple sub-values
// or when next state depends on the previous state.
//
// Syntax: const [state, dispatch] = useReducer(reducer, initialState);
// reducer(state, action) → returns new state

// Step 1: Define the initial state
const initialTodoState = {
    todos: [],
    filter: 'all', // 'all' | 'active' | 'completed'
};

// Step 2: Define the reducer function
function todoReducer(state, action) {
    switch (action.type) {
        case 'ADD_TODO':
            return {
                ...state,
                todos: [...state.todos, { id: Date.now(), text: action.payload, done: false }],
            };

        case 'TOGGLE_TODO':
            return {
                ...state,
                todos: state.todos.map((t) =>
                    t.id === action.payload ? { ...t, done: !t.done } : t
                ),
            };

        case 'DELETE_TODO':
            return {
                ...state,
                todos: state.todos.filter((t) => t.id !== action.payload),
            };

        case 'SET_FILTER':
            return { ...state, filter: action.payload };

        case 'CLEAR_COMPLETED':
            return { ...state, todos: state.todos.filter((t) => !t.done) };

        default:
            throw new Error(`Unknown action: ${action.type}`);
    }
}

// Step 3: Use it in a component
function TodoApp() {
    const [state, dispatch] = useReducer(todoReducer, initialTodoState);
    const [input, setInput] = useState('');

    const filteredTodos = state.todos.filter((t) => {
        if (state.filter === 'active') return !t.done;
        if (state.filter === 'completed') return t.done;
        return true;
    });

    const addTodo = () => {
        if (!input.trim()) return;
        dispatch({ type: 'ADD_TODO', payload: input });
        setInput('');
    };

    return (
        <div>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="New todo" />
            <button onClick={addTodo}>Add</button>

            <div>
                <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'all' })}>All</button>
                <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'active' })}>Active</button>
                <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'completed' })}>Done</button>
                <button onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}>Clear Done</button>
            </div>

            <ul>
                {filteredTodos.map((todo) => (
                    <li key={todo.id}>
                        <span
                            style={{ textDecoration: todo.done ? 'line-through' : 'none', cursor: 'pointer' }}
                            onClick={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
                        >
                            {todo.text}
                        </span>
                        <button onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}>✕</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

// ============================================================
// useState vs useReducer
// ============================================================
//
//  Feature        | useState            | useReducer
//  ───────────────|─────────────────────|─────────────────────
//  Best for       | Simple state        | Complex state logic
//  Update method  | setValue(newValue)   | dispatch({ type, payload })
//  Logic location | Inline in component | Centralized in reducer
//  Testing        | Harder              | Easy (pure function)
//  Multiple vals  | Multiple useStates  | Single state object

// ============================================================
// useId — GENERATE UNIQUE IDs
// ============================================================
// Generates a unique ID stable across server/client rendering.
// Perfect for htmlFor/id pairs in forms.

function FormWithUseId() {
    const nameId = useId();
    const emailId = useId();

    return (
        <form>
            <div>
                <label htmlFor={nameId}>Name:</label>
                <input id={nameId} type="text" />
            </div>
            <div>
                <label htmlFor={emailId}>Email:</label>
                <input id={emailId} type="email" />
            </div>
        </form>
    );
}
// Each instance of this component gets different IDs
// IDs look like: :r0:, :r1:, :r2: etc.
// ❌ Don't use useId for list keys — it's for accessibility IDs.

// ============================================================
// useTransition — MARK STATE UPDATES AS NON-URGENT
// ============================================================
// Lets you mark some state updates as "transitions" (low priority).
// React will keep the UI responsive for high-priority updates
// (like typing) while deferring the transition.

function SearchWithTransition() {
    const [query, setQuery] = useState('');
    const [isPending, startTransition] = useTransition();
    const [results, setResults] = useState([]);

    const handleChange = (e) => {
        const value = e.target.value;
        setQuery(value); // HIGH priority — update input immediately

        // LOW priority — can be interrupted/deferred
        startTransition(() => {
            // Simulate expensive filtering
            const filtered = generateHugeList().filter((item) =>
                item.toLowerCase().includes(value.toLowerCase())
            );
            setResults(filtered);
        });
    };

    return (
        <div>
            <input value={query} onChange={handleChange} placeholder="Search..." />
            {isPending && <p>Updating results...</p>}
            <ul>
                {results.slice(0, 20).map((item, i) => (
                    <li key={i}>{item}</li>
                ))}
            </ul>
        </div>
    );
}

function generateHugeList() {
    return Array.from({ length: 10000 }, (_, i) => `Item number ${i + 1}`);
}

// ============================================================
// useDeferredValue — DEFER A VALUE
// ============================================================
// Similar to useTransition, but for VALUES rather than state setters.
// Shows the old value while the new one is computing.

function DeferredSearch() {
    const [query, setQuery] = useState('');
    const deferredQuery = useDeferredValue(query);

    // This expensive computation uses the DEFERRED value
    const results = useMemo(() => {
        return generateHugeList().filter((item) =>
            item.toLowerCase().includes(deferredQuery.toLowerCase())
        );
    }, [deferredQuery]);

    const isStale = query !== deferredQuery;

    return (
        <div>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." />
            <div style={{ opacity: isStale ? 0.5 : 1 }}>
                <p>{results.length} results</p>
                <ul>
                    {results.slice(0, 20).map((item, i) => <li key={i}>{item}</li>)}
                </ul>
            </div>
        </div>
    );
}

// useTransition vs useDeferredValue:
//   useTransition → you control WHEN to mark an update as transition
//   useDeferredValue → you defer the VALUE itself, React decides timing

// ============================================================
// SUMMARY
// ============================================================
//
//  Hook              | Purpose
//  ──────────────────|──────────────────────────────────
//  useReducer        | Complex state with actions/dispatch
//  useId             | Generate unique IDs for accessibility
//  useTransition     | Mark updates as low-priority
//  useDeferredValue  | Defer a value to keep UI responsive
//
// ============================================================

export {
    TodoApp,
    FormWithUseId,
    SearchWithTransition,
    DeferredSearch,
};
