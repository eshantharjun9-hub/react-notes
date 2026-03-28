// ============================================================
// 04 — PROPS (Properties)
// ============================================================
// Props are how you pass data from a PARENT component to a
// CHILD component. Think of props like function arguments.
//
// KEY RULES:
//   1. Props flow ONE WAY: Parent → Child (never child → parent)
//   2. Props are READ-ONLY — a child cannot modify its props
//   3. Any JavaScript value can be a prop (string, number,
//      object, array, function, even another component)
// ============================================================

import React from 'react';
import PropTypes from 'prop-types'; // for runtime type checking

// ============================================================
// BASIC PROPS — PASSING DATA TO COMPONENTS
// ============================================================

// The component receives props as a single object parameter
function Welcome(props) {
    return <h1>Hello, {props.name}!</h1>;
}

// Usage (parent passes props as attributes):
function App() {
    return (
        <div>
            <Welcome name="Alice" />
            <Welcome name="Bob" />
            <Welcome name="Charlie" />
        </div>
    );
}
// Each <Welcome /> receives a different "name" prop

// ============================================================
// DESTRUCTURING PROPS (PREFERRED STYLE)
// ============================================================
// Instead of writing props.name, props.age everywhere,
// destructure directly in the parameter list:

function UserCard({ name, age, email }) {
    return (
        <div className="user-card">
            <h2>{name}</h2>
            <p>Age: {age}</p>
            <p>Email: {email}</p>
        </div>
    );
}

// Usage:
function UserList() {
    return (
        <div>
            <UserCard name="Alice" age={28} email="alice@example.com" />
            <UserCard name="Bob" age={34} email="bob@example.com" />
        </div>
    );
}

// ============================================================
// DIFFERENT PROP TYPES
// ============================================================

function PropTypesDemo({
    // String
    title,
    // Number
    count,
    // Boolean
    isActive,
    // Array
    tags,
    // Object
    user,
    // Function
    onClick,
}) {
    return (
        <div>
            <h1>{title}</h1>
            <p>Count: {count}</p>
            <p>Active: {isActive ? 'Yes' : 'No'}</p>
            <p>Tags: {tags.join(', ')}</p>
            <p>User: {user.name} ({user.role})</p>
            <button onClick={onClick}>Click Me</button>
        </div>
    );
}

// Usage:
function PropTypesUsage() {
    return (
        <PropTypesDemo
            title="Dashboard"                          // string
            count={42}                                  // number
            isActive={true}                             // boolean
            tags={['react', 'javascript', 'frontend']}  // array
            user={{ name: 'Alice', role: 'Admin' }}     // object
            onClick={() => alert('Clicked!')}           // function
        />
    );
}

// ============================================================
// BOOLEAN PROP SHORTHAND
// ============================================================

// These two are equivalent:
// <Button disabled={true} />
// <Button disabled />         ← shorthand (presence = true)

// And these are equivalent:
// <Button disabled={false} />
// (just don't include the prop at all)

function Button({ label, disabled, primary }) {
    return (
        <button
            disabled={disabled}
            className={primary ? 'btn-primary' : 'btn-secondary'}
        >
            {label}
        </button>
    );
}

function ButtonExamples() {
    return (
        <div>
            <Button label="Submit" disabled primary />
            {/* disabled=true, primary=true */}

            <Button label="Cancel" />
            {/* disabled=undefined (falsy), primary=undefined (falsy) */}
        </div>
    );
}

// ============================================================
// DEFAULT PROPS
// ============================================================
// You can set default values for props using default parameters.

function Notification({ message, type = 'info', duration = 3000 }) {
    const colors = {
        info: 'blue',
        success: 'green',
        warning: 'orange',
        error: 'red',
    };

    return (
        <div style={{ color: colors[type], padding: '10px', border: `1px solid ${colors[type]}` }}>
            <p>{message}</p>
            <small>Disappears in {duration / 1000}s</small>
        </div>
    );
}

// Usage:
function NotificationExamples() {
    return (
        <div>
            {/* Uses defaults: type="info", duration=3000 */}
            <Notification message="This is an info message" />

            {/* Override type */}
            <Notification message="Success!" type="success" />

            {/* Override both */}
            <Notification message="Error!" type="error" duration={5000} />
        </div>
    );
}

// ============================================================
// THE "children" PROP
// ============================================================
// Anything you place BETWEEN a component's opening and closing
// tags is passed as props.children — this is how you make
// "wrapper" or "layout" components.

function Card({ title, children }) {
    return (
        <div className="card" style={{ border: '1px solid #ccc', padding: '16px', borderRadius: '8px' }}>
            <h2>{title}</h2>
            <div className="card-body">
                {children}
                {/* Whatever is placed between <Card> and </Card> renders here */}
            </div>
        </div>
    );
}

function CardUsage() {
    return (
        <div>
            <Card title="User Info">
                <p>Name: Alice</p>
                <p>Email: alice@example.com</p>
            </Card>

            <Card title="Settings">
                <label>Theme: </label>
                <select>
                    <option>Light</option>
                    <option>Dark</option>
                </select>
            </Card>

            <Card title="Empty Card">
                {/* children is undefined here — that's fine */}
            </Card>
        </div>
    );
}

// ============================================================
// PASSING COMPONENTS AS PROPS
// ============================================================
// You can pass entire components (or JSX elements) as props.

function Layout({ header, sidebar, content, footer }) {
    return (
        <div className="layout">
            <header>{header}</header>
            <div className="main">
                <aside>{sidebar}</aside>
                <main>{content}</main>
            </div>
            <footer>{footer}</footer>
        </div>
    );
}

function LayoutUsage() {
    return (
        <Layout
            header={<h1>My Website</h1>}
            sidebar={<nav><a href="/">Home</a></nav>}
            content={<p>Welcome to my website!</p>}
            footer={<p>&copy; 2024</p>}
        />
    );
}

// ============================================================
// PROP DRILLING (AND WHY IT'S A PROBLEM)
// ============================================================
// "Prop drilling" = passing props through many levels of
// components that don't need them, just to reach a deeply
// nested child.

function GrandParent() {
    const user = { name: 'Alice', theme: 'dark' };

    // GrandParent passes user to Parent...
    return <Parent user={user} />;
}

function Parent({ user }) {
    // Parent doesn't use user, just passes it down...
    return <Child user={user} />;
}

function Child({ user }) {
    // Child finally uses user
    return <p>Hello, {user.name}! Theme: {user.theme}</p>;
}

// This works but gets messy with many levels.
// Solutions: Context API (file 14) or State Management (file 21)

// ============================================================
// SPREADING PROPS
// ============================================================
// If you have an object whose keys match prop names,
// you can spread it:

function UserProfile({ name, age, email, role }) {
    return (
        <div>
            <h2>{name}</h2>
            <p>Age: {age} | Email: {email} | Role: {role}</p>
        </div>
    );
}

function SpreadPropsExample() {
    const userData = {
        name: 'Alice',
        age: 28,
        email: 'alice@example.com',
        role: 'Developer',
    };

    // Instead of: <UserProfile name={userData.name} age={userData.age} ... />
    return <UserProfile {...userData} />;
    // Spreads all keys of userData as individual props
}

// ============================================================
// PROPTYPES — RUNTIME TYPE CHECKING
// ============================================================
// PropTypes let you validate the types of props at runtime
// (development only). They don't affect production builds.
//
// Install: npm install prop-types

function ProductCard({ name, price, inStock, tags }) {
    return (
        <div className="product">
            <h3>{name}</h3>
            <p>Price: ${price.toFixed(2)}</p>
            <p>In Stock: {inStock ? 'Yes' : 'No'}</p>
            <p>Tags: {tags.join(', ')}</p>
        </div>
    );
}

// Define expected prop types
ProductCard.propTypes = {
    name: PropTypes.string.isRequired,     // must be a string, required
    price: PropTypes.number.isRequired,    // must be a number, required
    inStock: PropTypes.bool,               // must be a boolean, optional
    tags: PropTypes.arrayOf(PropTypes.string), // array of strings
};

// Define default values
ProductCard.defaultProps = {
    inStock: true,
    tags: [],
};

// ============================================================
// COMMON PROPTYPES REFERENCE
// ============================================================
//
// PropTypes.string          → string
// PropTypes.number          → number
// PropTypes.bool            → boolean
// PropTypes.func            → function
// PropTypes.array           → any array
// PropTypes.object          → any object
// PropTypes.node            → anything renderable (string, number, element)
// PropTypes.element         → a React element (<Component />)
// PropTypes.any             → any type
//
// PropTypes.arrayOf(type)   → array of specific type
// PropTypes.objectOf(type)  → object with values of specific type
// PropTypes.shape({})       → object with specific shape
// PropTypes.oneOf([])       → one of specific values (enum)
// PropTypes.oneOfType([])   → one of specific types
//
// Append .isRequired to make any prop required:
//   PropTypes.string.isRequired

// ============================================================
// PROPS ARE IMMUTABLE (READ-ONLY)
// ============================================================

function Immutable({ name }) {
    // ❌ This would be an error / bad practice:
    // name = 'New Name';  // NEVER modify props!

    // ✅ If you need to change something, use STATE (file 05)
    return <h1>Hello, {name}!</h1>;
}

// WHY? Because React's rendering model depends on predictability.
// If a child could change its props, the parent wouldn't know,
// and the UI could get out of sync.

// ============================================================
// SUMMARY
// ============================================================
//
// 1. Props = data passed from parent to child (like function args)
// 2. Always destructure props for clean code
// 3. Props are READ-ONLY — never modify them
// 4. Use default parameters for default prop values
// 5. children prop = content between opening/closing tags
// 6. PropTypes provide runtime validation (dev only)
// 7. Avoid prop drilling — use Context or state management
//
// ============================================================

export {
    Welcome,
    App,
    UserCard,
    PropTypesDemo,
    Button,
    Notification,
    Card,
    CardUsage,
    Layout,
    GrandParent,
    SpreadPropsExample,
    ProductCard,
};
