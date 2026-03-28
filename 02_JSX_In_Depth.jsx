// ============================================================
// 02 — JSX IN DEPTH
// ============================================================
// JSX (JavaScript XML) is a syntax extension that lets you
// write HTML-like code inside JavaScript.
//
// JSX is NOT HTML. It gets compiled (by Babel/SWC) into
// React.createElement() calls — plain JavaScript objects.
// ============================================================

import React, { Fragment } from 'react';

// ============================================================
// HOW JSX COMPILES UNDER THE HOOD
// ============================================================

// When you write this:
const element = <h1 className="title">Hello</h1>;

// The compiler transforms it into:
// React.createElement('h1', { className: 'title' }, 'Hello')
//
// Which returns a plain JS object (a "React Element"):
// {
//   type: 'h1',
//   props: {
//     className: 'title',
//     children: 'Hello'
//   }
// }

// ============================================================
// RULE 1: ALWAYS RETURN A SINGLE ROOT ELEMENT
// ============================================================

// ❌ ERROR — Multiple sibling elements with no wrapper
// function Bad() {
//   return (
//     <h1>Title</h1>
//     <p>Paragraph</p>
//   );
// }

// ✅ OPTION A — Wrap in a <div>
function WrappedInDiv() {
    return (
        <div>
            <h1>Title</h1>
            <p>Paragraph</p>
        </div>
    );
}

// ✅ OPTION B (BETTER) — Use Fragment (no extra DOM node)
function WrappedInFragment() {
    return (
        <>
            <h1>Title</h1>
            <p>Paragraph</p>
        </>
    );
}

// ============================================================
// RULE 2: CLOSE ALL TAGS
// ============================================================

// In JSX, every tag MUST be closed — including self-closing tags.
function SelfClosingTags() {
    return (
        <div>
            {/* ❌ These would be errors: */}
            {/* <img src="photo.jpg">   */}
            {/* <input type="text">     */}
            {/* <br>                    */}

            {/* ✅ Correct — self-close with /> */}
            <img src="photo.jpg" alt="A photo" />
            <input type="text" />
            <br />
        </div>
    );
}

// ============================================================
// RULE 3: USE camelCase FOR ATTRIBUTES
// ============================================================
// HTML attribute  →  JSX attribute
// class           →  className       (class is reserved in JS)
// for             →  htmlFor
// tabindex        →  tabIndex
// onclick         →  onClick
// onchange        →  onChange
// maxlength       →  maxLength
// readonly        →  readOnly

function CamelCaseAttributes() {
    return (
        <div className="container">
            <label htmlFor="name">Name:</label>
            <input id="name" tabIndex={1} className="input-field" />
        </div>
    );
}

// ============================================================
// RULE 4: INLINE STYLES USE AN OBJECT
// ============================================================

// ❌ Wrong — can't use a CSS string like in HTML
// <div style="color: red; font-size: 20px;">

// ✅ Correct — pass a JS object with camelCase properties
function InlineStyleExample() {
    // The outer {} is JSX expression syntax
    // The inner {} is the JavaScript object literal
    return (
        <div style={{ color: 'red', fontSize: '20px', backgroundColor: '#f0f0f0' }}>
            Styled with inline styles
        </div>
    );
}

// You can also extract styles into a variable:
function StyledWithVariable() {
    const headingStyle = {
        color: '#333',
        fontSize: '2rem',
        fontWeight: 'bold',
        textDecoration: 'underline',
    };

    return <h1 style={headingStyle}>Styled Heading</h1>;
}

// ============================================================
// EMBEDDING JAVASCRIPT EXPRESSIONS IN JSX
// ============================================================
// Use curly braces {} to embed any valid JS expression.

// --- Variables ---
function VariablesInJSX() {
    const name = 'React';
    const year = 2024;

    return (
        <div>
            <h1>Hello, {name}!</h1>
            <p>Year: {year}</p>
        </div>
    );
}

// --- Calculations & Expressions ---
function MathInJSX() {
    const a = 10;
    const b = 20;

    return (
        <div>
            <p>Sum: {a + b}</p>
            <p>Product: {a * b}</p>
            <p>Is A greater? {a > b ? 'Yes' : 'No'}</p>
            <p>Random: {Math.floor(Math.random() * 100)}</p>
        </div>
    );
}

// --- Function Calls ---
function formatName(first, last) {
    return `${first} ${last}`;
}

function FunctionCallInJSX() {
    return <h1>Welcome, {formatName('John', 'Doe')}!</h1>;
}

// --- Template Literals ---
function TemplateLiteralInJSX() {
    const name = 'World';
    return <h1>{`Hello, ${name}!`}</h1>;
}

// ============================================================
// WHAT YOU CANNOT PUT IN CURLY BRACES
// ============================================================
//
// Statements (if, for, while, switch) are NOT expressions
// and CANNOT be used directly inside JSX curly braces.
//
// ❌ These would be errors:
// <p>{if (true) 'Hello'}</p>
// <p>{for (let i=0; i<5; i++) { ... }}</p>
//
// ✅ Use expressions instead:
// <p>{true ? 'Hello' : 'Bye'}</p>   (ternary operator)
// <p>{items.map(i => <span>{i}</span>)}</p>  (.map() returns array)

// ============================================================
// FRAGMENTS — GROUPING WITHOUT EXTRA DOM NODES
// ============================================================

// Short syntax (cannot pass key prop)
function FragmentShort() {
    return (
        <>
            <h1>Title</h1>
            <p>Paragraph</p>
        </>
    );
}

// Long syntax (CAN pass key prop — needed in lists)
function GlossaryList({ items }) {
    return (
        <dl>
            {items.map((item) => (
                <Fragment key={item.id}>
                    <dt>{item.term}</dt>
                    <dd>{item.definition}</dd>
                </Fragment>
            ))}
        </dl>
    );
}

// ============================================================
// CONDITIONAL RENDERING IN JSX
// ============================================================

// --- Ternary Operator ---
function TernaryExample({ isLoggedIn }) {
    return (
        <div>
            {isLoggedIn ? <h1>Welcome back!</h1> : <h1>Please sign in.</h1>}
        </div>
    );
}

// --- Logical AND (&&) ---
function AndOperatorExample({ count }) {
    return (
        <div>
            <h1>Dashboard</h1>
            {count > 0 && <p>You have {count} new messages.</p>}
        </div>
    );
}
// ⚠️ GOTCHA: Don't use a number as the left operand directly!
//   {count && <p>...</p>}  → renders "0" on screen when count is 0
//   {count > 0 && <p>...</p>}  → correct, renders nothing when 0

// --- Variable-based conditional ---
function VariableConditional({ status }) {
    let message;

    if (status === 'loading') {
        message = <p>Loading...</p>;
    } else if (status === 'error') {
        message = <p>Something went wrong!</p>;
    } else {
        message = <p>Data loaded successfully.</p>;
    }

    return <div>{message}</div>;
}

// ============================================================
// RENDERING LISTS WITH .map()
// ============================================================

function FruitList() {
    const fruits = ['Apple', 'Banana', 'Cherry', 'Mango'];

    return (
        <ul>
            {fruits.map((fruit, index) => (
                <li key={index}>{fruit}</li>
            ))}
        </ul>
    );
}
// ⚠️ Using index as key is an anti-pattern in most cases.
// Use unique IDs when possible. See file 08 for details.

// ============================================================
// JSX SPREAD ATTRIBUTES
// ============================================================
// You can spread an object's properties as JSX attributes:

function SpreadButton(props) {
    return <button {...props} />;
}

// Usage:
// const btnProps = { className: 'btn', onClick: () => alert('Hi'), disabled: false };
// <SpreadButton {...btnProps}>Click</SpreadButton>

// ============================================================
// COMMENTS IN JSX
// ============================================================

function CommentsExample() {
    // Regular JS comments work OUTSIDE JSX
    const name = 'React';

    return (
        <div>
            {/* This is a comment INSIDE JSX */}
            <h1>{name}</h1>

            {/*
        Multi-line comments
        inside JSX look like this
      */}
            <p>Hello</p>
        </div>
    );
}

// ============================================================
// JSX PREVENTS INJECTION ATTACKS (XSS Protection)
// ============================================================

function XSSProtection() {
    const userInput = '<script>alert("hacked!")</script>';

    // React escapes this automatically — renders as plain text
    return <p>{userInput}</p>;
    // Displays: <script>alert("hacked!")</script>  (as text, NOT executed)
}

// If you INTENTIONALLY want to render raw HTML (DANGEROUS):
function DangerousHTML() {
    const htmlString = '<strong>Bold Text</strong>';
    return <div dangerouslySetInnerHTML={{ __html: htmlString }} />;
}
// ⚠️ NEVER use dangerouslySetInnerHTML with user-provided content!

// ============================================================
// SUMMARY
// ============================================================
//
//  Concept        | Key Takeaway
//  ────────────---|──────────────────────────────────────
//  JSX            | HTML-like syntax, compiled to createElement()
//  Single Root    | Must return one parent element or Fragment
//  Curly Braces   | Embed any JS expression inside {}
//  className      | Use instead of "class"
//  Fragments <>   | Group elements without extra DOM nodes
//  Self-closing   | All tags must be closed: <img />, <br />
//  Auto-escaping  | JSX prevents XSS attacks by default
//
// ============================================================

export {
    WrappedInDiv,
    WrappedInFragment,
    SelfClosingTags,
    CamelCaseAttributes,
    InlineStyleExample,
    StyledWithVariable,
    VariablesInJSX,
    MathInJSX,
    FunctionCallInJSX,
    TemplateLiteralInJSX,
    FragmentShort,
    GlossaryList,
    TernaryExample,
    AndOperatorExample,
    VariableConditional,
    FruitList,
    SpreadButton,
    CommentsExample,
    XSSProtection,
    DangerousHTML,
};
