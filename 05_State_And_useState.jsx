// ============================================================
// 05 — STATE AND useState
// ============================================================
// State is data that BELONGS to a component and can CHANGE
// over time. When state changes, React RE-RENDERS the component
// to reflect the new data.
//
// Props vs State:
//   Props → data passed IN from parent (read-only)
//   State → data managed INSIDE the component (read-write)
//
// The useState hook is the primary way to add state to
// functional components.
// ============================================================

import React, { useState } from 'react';

// ============================================================
// BASIC useState
// ============================================================

function Counter() {
    // useState returns an array with exactly 2 elements:
    //   [0] = the current state value
    //   [1] = a function to update the state
    //
    // useState(0) → the argument (0) is the INITIAL value
    const [count, setCount] = useState(0);

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    );
}

// ============================================================
// HOW useState WORKS UNDER THE HOOD
// ============================================================
//
// const [value, setValue] = useState(initialValue);
//
//   value       → the current state (read this to display data)
//   setValue     → call this to UPDATE the state
//   initialValue→ used ONLY on the FIRST render (ignored after)
//
// When you call setValue(newValue):
//   1. React schedules a re-render of the component
//   2. On re-render, useState returns the NEW value
//   3. The component function runs again with the new state
//   4. React diffs the old vs new Virtual DOM
//   5. React updates only what changed in the real DOM

// ============================================================
// MULTIPLE STATE VARIABLES
// ============================================================
// You can (and should) use multiple useState calls for
// different pieces of state.

function UserForm() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [age, setAge] = useState(0);
    const [agreed, setAgreed] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ name, email, age, agreed });
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
            />
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
            />
            <input
                type="number"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                placeholder="Age"
            />
            <label>
                <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                />
                I agree to terms
            </label>
            <button type="submit">Submit</button>
        </form>
    );
}

// ============================================================
// STATE WITH OBJECTS
// ============================================================
// ⚠️ CRITICAL: When state is an object, you must create a
// NEW object on every update. React uses REFERENCE comparison
// to detect changes — mutating the existing object won't trigger
// a re-render.

function UserProfile() {
    const [user, setUser] = useState({
        name: 'Alice',
        age: 28,
        email: 'alice@example.com',
    });

    const updateName = () => {
        // ❌ WRONG — mutating the existing object
        // user.name = 'Bob';
        // setUser(user);  // React won't detect the change!

        // ✅ CORRECT — spread to create a NEW object
        setUser({ ...user, name: 'Bob' });

        // Equivalent to:
        // setUser({ name: 'Bob', age: user.age, email: user.email });
    };

    const updateAge = () => {
        setUser({ ...user, age: user.age + 1 });
    };

    return (
        <div>
            <p>Name: {user.name}</p>
            <p>Age: {user.age}</p>
            <p>Email: {user.email}</p>
            <button onClick={updateName}>Change Name to Bob</button>
            <button onClick={updateAge}>Increment Age</button>
        </div>
    );
}

// ============================================================
// STATE WITH NESTED OBJECTS
// ============================================================

function NestedObjectState() {
    const [person, setPerson] = useState({
        name: 'Alice',
        address: {
            city: 'New York',
            zip: '10001',
        },
    });

    const updateCity = () => {
        // Must spread at EVERY level of nesting
        setPerson({
            ...person,
            address: {
                ...person.address,
                city: 'Los Angeles',
            },
        });
    };

    return (
        <div>
            <p>{person.name} lives in {person.address.city}, {person.address.zip}</p>
            <button onClick={updateCity}>Move to LA</button>
        </div>
    );
}

// ============================================================
// STATE WITH ARRAYS
// ============================================================

function TodoList() {
    const [todos, setTodos] = useState([
        { id: 1, text: 'Learn React', done: false },
        { id: 2, text: 'Build a project', done: false },
    ]);
    const [input, setInput] = useState('');

    // ADD an item (create new array with the new item)
    const addTodo = () => {
        if (!input.trim()) return;
        const newTodo = { id: Date.now(), text: input, done: false };
        setTodos([...todos, newTodo]);
        setInput('');
    };

    // REMOVE an item (filter creates a new array)
    const removeTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    // UPDATE an item (map creates a new array)
    const toggleTodo = (id) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, done: !todo.done } : todo
            )
        );
    };

    return (
        <div>
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="New todo"
            />
            <button onClick={addTodo}>Add</button>

            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <span
                            style={{ textDecoration: todo.done ? 'line-through' : 'none' }}
                            onClick={() => toggleTodo(todo.id)}
                        >
                            {todo.text}
                        </span>
                        <button onClick={() => removeTodo(todo.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

// ============================================================
// ARRAY STATE OPERATIONS CHEAT SHEET
// ============================================================
//
// ADD:     setItems([...items, newItem])           // append
//          setItems([newItem, ...items])           // prepend
//
// REMOVE:  setItems(items.filter(i => i.id !== id))
//
// UPDATE:  setItems(items.map(i =>
//            i.id === id ? { ...i, name: 'new' } : i
//          ))
//
// REPLACE: setItems(items.map((i, index) =>
//            index === targetIndex ? newItem : i
//          ))
//
// SORT:    setItems([...items].sort((a, b) => a.name.localeCompare(b.name)))
//          Note: .sort() mutates! Must spread first to create a copy.
//
// ❌ NEVER use these (they mutate the original array):
//   items.push()    items.pop()
//   items.splice()  items.reverse()
//   items.sort()    (without spreading first)

// ============================================================
// FUNCTIONAL UPDATES (UPDATER FUNCTION)
// ============================================================
// When the new state depends on the previous state,
// use a function instead of a value.

function FunctionalUpdateCounter() {
    const [count, setCount] = useState(0);

    const incrementThreeTimes = () => {
        // ❌ BUG — all three use the SAME stale "count" value
        // setCount(count + 1);
        // setCount(count + 1);
        // setCount(count + 1);
        // Result: count goes from 0 to 1, NOT 0 to 3

        // ✅ CORRECT — use updater function to get the LATEST value
        setCount((prev) => prev + 1);
        setCount((prev) => prev + 1);
        setCount((prev) => prev + 1);
        // Result: count goes from 0 to 3 ✅
    };

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={incrementThreeTimes}>+3</button>
        </div>
    );
}

// WHY does the first approach fail?
// React BATCHES state updates. Within a single event handler,
// "count" is a snapshot — it doesn't change until the next render.
// All three setCount(count + 1) calls use the same "count" value.
//
// The updater function (prev) => prev + 1 always reads the
// LATEST pending value, so it chains correctly.

// ============================================================
// LAZY INITIALIZATION
// ============================================================
// If your initial state is expensive to compute, pass a
// FUNCTION to useState instead of a value.

function ExpensiveInitialState() {
    // ❌ This runs on EVERY render (wasteful!)
    // const [data, setData] = useState(heavyComputation());

    // ✅ This runs ONLY on the first render
    const [data, setData] = useState(() => {
        console.log('Computing initial state... (runs only once)');
        // Simulate expensive computation
        const result = Array.from({ length: 1000 }, (_, i) => i * 2);
        return result;
    });

    return <p>Data has {data.length} items</p>;
}

// ============================================================
// STATE BATCHING
// ============================================================
// React 18+ automatically batches multiple state updates into
// a single re-render, even in async code.

function BatchingDemo() {
    const [count, setCount] = useState(0);
    const [flag, setFlag] = useState(false);
    const [text, setText] = useState('Hello');

    const handleClick = () => {
        // All three updates are BATCHED into ONE re-render
        setCount((c) => c + 1);
        setFlag((f) => !f);
        setText('Updated');
        // Component re-renders only ONCE after this handler
    };

    console.log('Rendered!'); // This logs ONCE per click

    return (
        <div>
            <p>Count: {count} | Flag: {flag.toString()} | Text: {text}</p>
            <button onClick={handleClick}>Update All</button>
        </div>
    );
}

// ============================================================
// COMMON MISTAKES WITH STATE
// ============================================================

function CommonMistakes() {
    const [items, setItems] = useState(['Apple', 'Banana']);

    // ❌ MISTAKE 1: Mutating state directly
    const addItemWrong = () => {
        items.push('Cherry'); // Directly mutates the array!
        setItems(items);       // Same reference — React won't re-render
    };

    // ✅ FIX: Create a new array
    const addItemCorrect = () => {
        setItems([...items, 'Cherry']);
    };

    // ❌ MISTAKE 2: Using state right after setting it
    const handleClick = () => {
        setItems([...items, 'Date']);
        console.log(items); // Still shows OLD array!
        // State updates are ASYNC — new value available on NEXT render
    };

    // ❌ MISTAKE 3: Forgetting that state updates are async
    // setItems([...items, 'A']);
    // setItems([...items, 'B']); // This uses the ORIGINAL items, not items+A
    // Fix: use updater function
    // setItems(prev => [...prev, 'A']);
    // setItems(prev => [...prev, 'B']);

    return (
        <div>
            <p>Items: {items.join(', ')}</p>
            <button onClick={addItemCorrect}>Add Cherry</button>
        </div>
    );
}

// ============================================================
// STATE vs LOCAL VARIABLES
// ============================================================

function StateVsVariable() {
    // ❌ Regular variable — changes won't trigger re-render
    let regularVar = 0;

    // ✅ State variable — changes trigger re-render
    const [stateVar, setStateVar] = useState(0);

    return (
        <div>
            <p>Regular variable: {regularVar}</p>
            <button onClick={() => { regularVar++; console.log(regularVar); }}>
                Increment Regular (won't update UI)
            </button>

            <p>State variable: {stateVar}</p>
            <button onClick={() => setStateVar(stateVar + 1)}>
                Increment State (updates UI)
            </button>
        </div>
    );
}

// ============================================================
// SUMMARY
// ============================================================
//
//  Concept              | Key Takeaway
//  ─────────────────────|──────────────────────────────────────
//  useState             | Returns [value, setter]
//  Initial value        | Used ONLY on first render
//  Updater function     | setX(prev => ...) for safe chaining
//  Immutability         | Always create NEW objects/arrays
//  Batching             | Multiple updates = one re-render
//  Lazy init            | Pass function to useState for expensive init
//  State vs variable    | Only state triggers re-renders
//
// ============================================================

export {
    Counter,
    UserForm,
    UserProfile,
    NestedObjectState,
    TodoList,
    FunctionalUpdateCounter,
    ExpensiveInitialState,
    BatchingDemo,
    CommonMistakes,
    StateVsVariable,
};
