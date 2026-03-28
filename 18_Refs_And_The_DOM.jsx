// ============================================================
// 18 — REFS AND THE DOM
// ============================================================
// Refs give you direct access to DOM elements and let you
// store mutable values that don't cause re-renders.
// ============================================================

import React, { useRef, useState, forwardRef, useImperativeHandle, useEffect } from 'react';

// ============================================================
// useRef FOR DOM ACCESS
// ============================================================

function DOMAccessExamples() {
    const inputRef = useRef(null);
    const divRef = useRef(null);

    const focusInput = () => inputRef.current.focus();
    const scrollToDiv = () => divRef.current.scrollIntoView({ behavior: 'smooth' });
    const getInputValue = () => alert(`Input value: ${inputRef.current.value}`);

    return (
        <div>
            <input ref={inputRef} placeholder="I can be focused" />
            <button onClick={focusInput}>Focus Input</button>
            <button onClick={getInputValue}>Get Value</button>
            <div style={{ height: 1000 }} />
            <div ref={divRef} style={{ padding: 20, background: '#eee' }}>
                Scroll target
            </div>
            <button onClick={scrollToDiv}>Scroll to div</button>
        </div>
    );
}

// ============================================================
// CALLBACK REFS
// ============================================================
// Instead of useRef, pass a callback function to the ref prop.
// React calls it with the DOM element when attached, and
// null when detached.

function CallbackRefExample() {
    const [height, setHeight] = useState(0);

    // Called when the element is mounted/unmounted
    const measuredRef = (node) => {
        if (node !== null) {
            setHeight(node.getBoundingClientRect().height);
        }
    };

    return (
        <div>
            <div ref={measuredRef} style={{ padding: 20, background: '#f0f0f0' }}>
                <p>This div's height is being measured</p>
                <p>Some more content</p>
            </div>
            <p>Measured height: {height}px</p>
        </div>
    );
}

// ============================================================
// forwardRef — PASSING REF TO CHILD COMPONENTS
// ============================================================
// By default, refs don't pass through to custom components.
// Use forwardRef to forward a ref to a DOM element inside
// a child component.

const FancyInput = forwardRef(function FancyInput(props, ref) {
    return (
        <input
            ref={ref}  // Forward the ref to the actual <input> DOM element
            className="fancy-input"
            style={{ padding: 10, border: '2px solid purple', borderRadius: 8 }}
            {...props}
        />
    );
});

function ParentWithForwardRef() {
    const inputRef = useRef(null);

    return (
        <div>
            {/* Parent can now directly access the <input> DOM element inside FancyInput */}
            <FancyInput ref={inputRef} placeholder="Fancy input" />
            <button onClick={() => inputRef.current.focus()}>Focus Fancy Input</button>
        </div>
    );
}

// ============================================================
// useImperativeHandle — EXPOSE CUSTOM API VIA REF
// ============================================================
// Lets you customize what value is exposed via ref.
// Use with forwardRef to expose methods instead of DOM nodes.

const CustomInput = forwardRef(function CustomInput(props, ref) {
    const inputRef = useRef(null);

    // Expose only specific methods to the parent
    useImperativeHandle(ref, () => ({
        focus: () => inputRef.current.focus(),
        clear: () => { inputRef.current.value = ''; },
        getValue: () => inputRef.current.value,
        shake: () => {
            inputRef.current.style.animation = 'shake 0.5s';
            setTimeout(() => { inputRef.current.style.animation = ''; }, 500);
        },
    }));

    return <input ref={inputRef} {...props} />;
});

function ParentWithImperativeHandle() {
    const inputRef = useRef(null);

    return (
        <div>
            <CustomInput ref={inputRef} placeholder="Custom input" />
            <button onClick={() => inputRef.current.focus()}>Focus</button>
            <button onClick={() => inputRef.current.clear()}>Clear</button>
            <button onClick={() => alert(inputRef.current.getValue())}>Get Value</button>
        </div>
    );
}

// ============================================================
// REF WITH useEffect — MEASURING AFTER RENDER
// ============================================================

function MeasureOnRender() {
    const boxRef = useRef(null);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    useEffect(() => {
        if (boxRef.current) {
            const rect = boxRef.current.getBoundingClientRect();
            setDimensions({ width: rect.width, height: rect.height });
        }
    }, []);

    return (
        <div>
            <div ref={boxRef} style={{ width: '50%', padding: 20, background: '#ddd' }}>
                Resizable box
            </div>
            <p>Width: {dimensions.width}px, Height: {dimensions.height}px</p>
        </div>
    );
}

// ============================================================
// MANAGING A LIST OF REFS
// ============================================================

function ScrollToItem() {
    const items = ['Section A', 'Section B', 'Section C', 'Section D'];
    const refs = useRef({}); // Store refs in an object

    const scrollTo = (key) => {
        refs.current[key]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <div>
            <nav>
                {items.map((item) => (
                    <button key={item} onClick={() => scrollTo(item)}>{item}</button>
                ))}
            </nav>
            {items.map((item) => (
                <div
                    key={item}
                    ref={(el) => { refs.current[item] = el; }}
                    style={{ height: 300, margin: 10, padding: 20, background: '#f5f5f5' }}
                >
                    <h2>{item}</h2>
                </div>
            ))}
        </div>
    );
}

// ============================================================
// SUMMARY
// ============================================================
//
//  Concept                | Use Case
//  ───────────────────────|──────────────────────────────────
//  useRef                 | Access DOM elements, store mutable values
//  Callback refs          | Measure elements on attach/detach
//  forwardRef             | Pass ref from parent to child's DOM element
//  useImperativeHandle    | Expose custom methods via ref
//  Ref + useEffect        | Measure after render
//  Object of refs         | Manage refs for dynamic lists
//
// ============================================================

export {
    DOMAccessExamples,
    CallbackRefExample,
    FancyInput,
    ParentWithForwardRef,
    CustomInput,
    ParentWithImperativeHandle,
    MeasureOnRender,
    ScrollToItem,
};
