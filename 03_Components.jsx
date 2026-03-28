// ============================================================
// 03 — COMPONENTS IN REACT
// ============================================================
// Components are the building blocks of any React application.
// A component is a reusable, self-contained piece of UI.
//
// Think of components like LEGO bricks:
//   - Each brick is a component (Button, Header, Card)
//   - You combine bricks to build complex structures (pages)
//   - You can reuse the same brick in different places
//
// There are TWO types of components:
//   1. Functional Components (modern, recommended)
//   2. Class Components (legacy, still seen in older codebases)
// ============================================================

import React, { Component } from 'react';

// ============================================================
// FUNCTIONAL COMPONENTS (THE STANDARD)
// ============================================================
// A functional component is just a JavaScript function that
// returns JSX. That's it!

// --- Simplest possible component ---
function Greeting() {
    return <h1>Hello, World!</h1>;
}

// --- Arrow function syntax (also common) ---
const GreetingArrow = () => {
    return <h1>Hello from arrow function!</h1>;
};

// --- Implicit return (for short components) ---
const GreetingShort = () => <h1>Hello, short syntax!</h1>;

// ============================================================
// COMPONENT NAMING RULES
// ============================================================
//
// 1. Component names MUST start with an UPPERCASE letter
//    ✅ function MyButton()   → React treats it as a component
//    ❌ function myButton()   → React treats it as an HTML tag
//
// 2. Use PascalCase (capitalize each word)
//    ✅ UserProfile, NavBar, ShoppingCart
//    ❌ userProfile, nav_bar, shoppingcart
//
// 3. File naming conventions (common patterns):
//    - MyComponent.jsx (PascalCase — most popular)
//    - my-component.jsx (kebab-case — also used)

// ============================================================
// RENDERING A COMPONENT
// ============================================================
// You use components like custom HTML tags: <ComponentName />

function App() {
    return (
        <div>
            {/* Using the Greeting component */}
            <Greeting />
            <Greeting />
            <Greeting />
            {/* ^ Same component rendered 3 times! Reusability! */}
        </div>
    );
}

// ============================================================
// COMPONENT COMPOSITION (Nesting Components)
// ============================================================
// Components can contain other components — this is called
// "composition." It's how you build complex UIs from simple parts.

function Header() {
    return (
        <header>
            <h1>My Website</h1>
            <NavBar />
        </header>
    );
}

function NavBar() {
    return (
        <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
        </nav>
    );
}

function Sidebar() {
    return (
        <aside>
            <h2>Sidebar</h2>
            <p>Some sidebar content</p>
        </aside>
    );
}

function MainContent() {
    return (
        <main>
            <h2>Main Content</h2>
            <p>This is the main section of the page.</p>
        </main>
    );
}

function Footer() {
    return (
        <footer>
            <p>&copy; 2024 My Website</p>
        </footer>
    );
}

// --- Full page using composition ---
function PageLayout() {
    return (
        <div className="page">
            <Header />
            <div className="content">
                <Sidebar />
                <MainContent />
            </div>
            <Footer />
        </div>
    );
}
// The component tree looks like:
//
//   PageLayout
//     ├── Header
//     │     └── NavBar
//     ├── content (div)
//     │     ├── Sidebar
//     │     └── MainContent
//     └── Footer

// ============================================================
// CLASS COMPONENTS (LEGACY — for understanding older code)
// ============================================================
// Before React 16.8 (hooks), class components were the only
// way to use state and lifecycle methods.
//
// You will see these in older codebases. New code should use
// functional components with hooks.

class GreetingClass extends Component {
    // The render() method is REQUIRED in class components
    render() {
        return <h1>Hello from a Class Component!</h1>;
    }
}

// --- Class component with state (old way) ---
class Counter extends Component {
    constructor(props) {
        super(props); // MUST call super(props) first
        this.state = {
            count: 0,
        };
    }

    increment = () => {
        this.setState({ count: this.state.count + 1 });
    };

    render() {
        return (
            <div>
                <p>Count: {this.state.count}</p>
                <button onClick={this.increment}>Increment</button>
            </div>
        );
    }
}

// ============================================================
// FUNCTIONAL vs CLASS — COMPARISON
// ============================================================
//
//  Feature            | Functional          | Class
//  ────────────────── |─────────────────────|──────────────────
//  Syntax             | Function            | Class extends Component
//  State              | useState hook       | this.state / setState
//  Lifecycle          | useEffect hook      | componentDidMount etc.
//  Performance        | Slightly better     | Slightly heavier
//  Code Length        | Shorter             | More boilerplate
//  "this" keyword     | Not needed          | Needed everywhere
//  Modern Standard    | ✅ Yes              | ❌ Legacy
//
// VERDICT: Always use functional components for new code.

// ============================================================
// COMPONENT WITH LOGIC (Functional)
// ============================================================

function UserCard() {
    // You can have any JavaScript logic before the return
    const firstName = 'John';
    const lastName = 'Doe';
    const fullName = `${firstName} ${lastName}`;
    const currentYear = new Date().getFullYear();
    const birthYear = 1995;
    const age = currentYear - birthYear;

    // Helper function inside the component
    function getAgeCategory(age) {
        if (age < 18) return 'Minor';
        if (age < 65) return 'Adult';
        return 'Senior';
    }

    return (
        <div className="user-card">
            <h2>{fullName}</h2>
            <p>Age: {age}</p>
            <p>Category: {getAgeCategory(age)}</p>
        </div>
    );
}

// ============================================================
// EXPORTING AND IMPORTING COMPONENTS
// ============================================================

// --- Default Export (one per file) ---
// In UserCard.jsx:
// export default function UserCard() { ... }
//
// Import (can use any name):
// import UserCard from './UserCard';
// import MyCard from './UserCard';  // also works, same component

// --- Named Export (multiple per file) ---
// In components.jsx:
// export function Button() { ... }
// export function Input() { ... }
//
// Import (must use exact name, curly braces):
// import { Button, Input } from './components';

// --- Mixed (one default + named exports) ---
// export default function App() { ... }
// export function Helper() { ... }
//
// import App, { Helper } from './App';

// ============================================================
// COMPONENT FILE ORGANIZATION
// ============================================================
//
// Recommended folder structure:
//
// src/
// ├── components/
// │   ├── common/           # Shared/reusable components
// │   │   ├── Button.jsx
// │   │   ├── Input.jsx
// │   │   └── Modal.jsx
// │   ├── layout/           # Layout components
// │   │   ├── Header.jsx
// │   │   ├── Footer.jsx
// │   │   └── Sidebar.jsx
// │   └── features/         # Feature-specific components
// │       ├── UserCard.jsx
// │       └── ProductList.jsx
// ├── pages/                # Page-level components
// │   ├── Home.jsx
// │   ├── About.jsx
// │   └── Contact.jsx
// ├── App.jsx
// └── main.jsx

// ============================================================
// PURE COMPONENTS
// ============================================================
// A "pure" component always returns the same output for the
// same input (props). No side effects, no randomness.

// ✅ Pure — same props = same output
function PureGreeting({ name }) {
    return <h1>Hello, {name}!</h1>;
}

// ❌ Not pure — different output each time
function ImpureGreeting({ name }) {
    return <h1>Hello, {name}! Time: {new Date().toLocaleTimeString()}</h1>;
}
// (The time changes every render, making the output unpredictable)

// React assumes your components are pure during rendering.
// Side effects (API calls, timers, etc.) should go in useEffect.

// ============================================================
// SUMMARY
// ============================================================
//
// 1. Components = reusable UI building blocks
// 2. Use Functional components (not Class) for all new code
// 3. Component names must be PascalCase (start with uppercase)
// 4. Components can be nested (composition)
// 5. Export: default (one per file) or named (multiple per file)
// 6. Keep components pure — same input → same output
//
// ============================================================

export {
    Greeting,
    GreetingArrow,
    GreetingShort,
    App,
    Header,
    NavBar,
    Sidebar,
    MainContent,
    Footer,
    PageLayout,
    GreetingClass,
    Counter,
    UserCard,
    PureGreeting,
    ImpureGreeting,
};
