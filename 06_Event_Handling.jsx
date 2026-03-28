// ============================================================
// 06 — EVENT HANDLING IN REACT
// ============================================================
// Events in React work similarly to DOM events but with
// some key differences:
//   1. Event names use camelCase (onClick, not onclick)
//   2. You pass a FUNCTION reference, not a string
//   3. React uses "Synthetic Events" — a cross-browser wrapper
//   4. You can't return false to prevent default (use e.preventDefault())
// ============================================================

import React, { useState } from 'react';

// ============================================================
// BASIC CLICK EVENTS
// ============================================================

function ClickExamples() {
    // --- Simple click handler ---
    const handleClick = () => {
        alert('Button clicked!');
    };

    // --- With the event object ---
    const handleClickWithEvent = (e) => {
        // "e" is a SyntheticEvent (React's cross-browser wrapper)
        console.log('Event type:', e.type);           // "click"
        console.log('Target:', e.target);              // the <button> element
        console.log('Current target:', e.currentTarget); // element the handler is on
    };

    return (
        <div>
            {/* ✅ Pass a function REFERENCE */}
            <button onClick={handleClick}>Click Me</button>

            {/* ❌ WRONG — this CALLS the function immediately on render */}
            {/* <button onClick={handleClick()}>Don't do this</button> */}

            {/* ✅ Inline handler */}
            <button onClick={() => alert('Inline click!')}>Inline</button>

            {/* ✅ With event object */}
            <button onClick={handleClickWithEvent}>Log Event</button>
        </div>
    );
}

// ============================================================
// PASSING ARGUMENTS TO EVENT HANDLERS
// ============================================================

function ArgumentExamples() {
    const handleGreet = (name) => {
        alert(`Hello, ${name}!`);
    };

    const handleItemClick = (id, name, e) => {
        console.log(`Clicked item ${id}: ${name}`);
        console.log('Event:', e.type);
    };

    const users = ['Alice', 'Bob', 'Charlie'];

    return (
        <div>
            {/* ✅ Use arrow function to pass arguments */}
            <button onClick={() => handleGreet('Alice')}>Greet Alice</button>
            <button onClick={() => handleGreet('Bob')}>Greet Bob</button>

            {/* ✅ Passing multiple arguments + event */}
            {users.map((user, index) => (
                <button key={index} onClick={(e) => handleItemClick(index, user, e)}>
                    {user}
                </button>
            ))}

            {/* ❌ WRONG — calls immediately, doesn't wait for click */}
            {/* <button onClick={handleGreet('Alice')}>Broken</button> */}
        </div>
    );
}

// ============================================================
// COMMON EVENT TYPES
// ============================================================

function AllEventTypes() {
    return (
        <div>
            {/* --- Mouse Events --- */}
            <button onClick={() => console.log('clicked')}>onClick</button>
            <button onDoubleClick={() => console.log('double clicked')}>onDoubleClick</button>
            <div
                onMouseEnter={() => console.log('mouse entered')}
                onMouseLeave={() => console.log('mouse left')}
                onMouseMove={(e) => console.log(`Mouse at: ${e.clientX}, ${e.clientY}`)}
                style={{ width: 200, height: 100, backgroundColor: '#eee', marginBottom: 10 }}
            >
                Hover me (check console)
            </div>

            {/* --- Keyboard Events --- */}
            <input
                onKeyDown={(e) => console.log('Key down:', e.key)}
                onKeyUp={(e) => console.log('Key up:', e.key)}
                onKeyPress={(e) => console.log('Key press:', e.key)} // deprecated
                placeholder="Type here (check console)"
            />

            {/* --- Focus Events --- */}
            <input
                onFocus={() => console.log('Input focused')}
                onBlur={() => console.log('Input blurred')}
                placeholder="Focus/blur me"
            />

            {/* --- Form Events --- */}
            <input
                onChange={(e) => console.log('Changed:', e.target.value)}
                placeholder="onChange fires on every keystroke"
            />

            <form onSubmit={(e) => { e.preventDefault(); console.log('Form submitted'); }}>
                <button type="submit">Submit Form</button>
            </form>

            {/* --- Clipboard Events --- */}
            <input
                onCopy={() => console.log('Copied!')}
                onPaste={() => console.log('Pasted!')}
                onCut={() => console.log('Cut!')}
                placeholder="Copy/Paste/Cut me"
            />

            {/* --- Scroll Event --- */}
            <div
                onScroll={(e) => console.log('Scrolled:', e.target.scrollTop)}
                style={{ height: 100, overflow: 'auto' }}
            >
                <div style={{ height: 300 }}>Scroll me (check console)</div>
            </div>
        </div>
    );
}

// ============================================================
// EVENT REFERENCE TABLE
// ============================================================
//
//  Category   | Events
//  ───────────|──────────────────────────────────────────
//  Mouse      | onClick, onDoubleClick, onMouseEnter,
//             | onMouseLeave, onMouseMove, onMouseDown,
//             | onMouseUp, onContextMenu
//  Keyboard   | onKeyDown, onKeyUp
//  Focus      | onFocus, onBlur
//  Form       | onChange, onSubmit, onReset, onInput
//  Clipboard  | onCopy, onCut, onPaste
//  Touch      | onTouchStart, onTouchMove, onTouchEnd
//  Scroll     | onScroll
//  Drag       | onDrag, onDragStart, onDragEnd,
//             | onDragEnter, onDragLeave, onDrop
//  Media      | onPlay, onPause, onEnded, onVolumeChange

// ============================================================
// SYNTHETIC EVENTS
// ============================================================
// React wraps native browser events in a "SyntheticEvent" for
// cross-browser compatibility. The API is the same as native events.

function SyntheticEventDemo() {
    const handleClick = (e) => {
        // SyntheticEvent properties:
        console.log(e.type);           // 'click'
        console.log(e.target);         // the DOM element that triggered
        console.log(e.currentTarget);  // the DOM element with the handler
        console.log(e.bubbles);        // true
        console.log(e.defaultPrevented); // false

        // Access the native browser event:
        console.log(e.nativeEvent);    // the original DOM event

        // ⚠️ SyntheticEvents are POOLED (reused) in React <17
        // After the handler, all properties are nullified.
        // To use the event asynchronously: e.persist()
        // (Not needed in React 17+)
    };

    return <button onClick={handleClick}>Check Console</button>;
}

// ============================================================
// PREVENT DEFAULT BEHAVIOR
// ============================================================

function PreventDefaultExample() {
    const handleSubmit = (e) => {
        e.preventDefault(); // Prevents the form from refreshing the page
        console.log('Form submitted without page reload!');
    };

    const handleLinkClick = (e) => {
        e.preventDefault(); // Prevents navigation
        console.log('Link click intercepted!');
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input placeholder="Type something" />
                <button type="submit">Submit (no reload)</button>
            </form>

            <a href="https://google.com" onClick={handleLinkClick}>
                Click me (won't navigate)
            </a>
        </div>
    );
}

// ============================================================
// STOP PROPAGATION (EVENT BUBBLING)
// ============================================================
// Events "bubble up" from child to parent. Use e.stopPropagation()
// to prevent the event from reaching parent handlers.

function PropagationExample() {
    const handleOuterClick = () => {
        console.log('Outer div clicked');
    };

    const handleInnerClick = (e) => {
        e.stopPropagation(); // Prevents the event from bubbling to outer div
        console.log('Inner button clicked (outer div NOT notified)');
    };

    return (
        <div onClick={handleOuterClick} style={{ padding: 20, backgroundColor: '#eee' }}>
            <p>Click the outer area → outer handler fires</p>
            <button onClick={handleInnerClick}>
                Click me → ONLY inner handler fires (stopPropagation)
            </button>
        </div>
    );
}

// ============================================================
// EVENT HANDLER PATTERNS
// ============================================================

function EventPatterns() {
    const [count, setCount] = useState(0);

    // Pattern 1: Named handler function (best for readability)
    const handleIncrement = () => {
        setCount((prev) => prev + 1);
    };

    // Pattern 2: Handler factory (for dynamic handlers)
    const createHandler = (amount) => {
        return () => {
            setCount((prev) => prev + amount);
        };
    };

    // Pattern 3: Generic handler for multiple inputs
    const [form, setForm] = useState({ name: '', email: '' });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        // Uses computed property name [name] to update the right field
    };

    return (
        <div>
            <p>Count: {count}</p>

            {/* Pattern 1 */}
            <button onClick={handleIncrement}>+1</button>

            {/* Pattern 2 */}
            <button onClick={createHandler(5)}>+5</button>
            <button onClick={createHandler(10)}>+10</button>

            {/* Pattern 3 */}
            <input name="name" value={form.name} onChange={handleInputChange} placeholder="Name" />
            <input name="email" value={form.email} onChange={handleInputChange} placeholder="Email" />
            <p>Name: {form.name}, Email: {form.email}</p>
        </div>
    );
}

// ============================================================
// EVENT DELEGATION IN REACT
// ============================================================
// Instead of attaching handlers to each list item, attach one
// handler to the parent and use event.target to identify which
// child was clicked.

function EventDelegation() {
    const items = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];

    const handleListClick = (e) => {
        // Check which <li> was clicked
        if (e.target.tagName === 'LI') {
            console.log('Clicked:', e.target.textContent);
        }
    };

    return (
        // One handler on the parent <ul> instead of one per <li>
        <ul onClick={handleListClick}>
            {items.map((item, i) => (
                <li key={i} style={{ cursor: 'pointer' }}>{item}</li>
            ))}
        </ul>
    );
}

// ============================================================
// SUMMARY
// ============================================================
//
//  Concept          | Key Takeaway
//  ─────────────────|──────────────────────────────────────
//  camelCase        | onClick not onclick, onChange not onchange
//  Function ref     | Pass the function, don't call it: onClick={fn}
//  Arguments        | Wrap in arrow: onClick={() => fn(arg)}
//  SyntheticEvent   | React's cross-browser event wrapper
//  preventDefault   | e.preventDefault() stops default behavior
//  stopPropagation  | e.stopPropagation() stops event bubbling
//  Batching         | Multiple setState in one handler = one render
//
// ============================================================

export {
    ClickExamples,
    ArgumentExamples,
    AllEventTypes,
    SyntheticEventDemo,
    PreventDefaultExample,
    PropagationExample,
    EventPatterns,
    EventDelegation,
};
