// ============================================================
// 10 — STYLING IN REACT
// ============================================================
// React supports multiple styling approaches. Each has pros/cons.
// ============================================================

import React, { useState } from 'react';

// ============================================================
// METHOD 1: INLINE STYLES
// ============================================================
// Pass a JS object to the style prop.
// Property names are camelCase, values are strings.

function InlineStyleExample() {
    const headingStyle = {
        color: '#333',
        fontSize: '2rem',
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: '1rem',
    };

    return (
        <div>
            <h1 style={headingStyle}>Styled Heading</h1>

            {/* Inline directly */}
            <p style={{ color: 'blue', fontSize: '1.2rem' }}>
                Inline styled paragraph
            </p>

            {/* Dynamic styles */}
            <DynamicButton />
        </div>
    );
}

function DynamicButton() {
    const [isHovered, setIsHovered] = useState(false);

    const buttonStyle = {
        padding: '10px 20px',
        backgroundColor: isHovered ? '#0056b3' : '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        transition: 'background-color 0.3s',
    };

    return (
        <button
            style={buttonStyle}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            Hover me!
        </button>
    );
}

// Inline styles PROS:
//   ✅ Scoped by default (no class conflicts)
//   ✅ Dynamic (can change based on props/state)
//   ✅ No separate CSS file needed
//
// Inline styles CONS:
//   ❌ No pseudo-classes (:hover, :focus, :active)
//   ❌ No media queries
//   ❌ No animations (@keyframes)
//   ❌ Verbose for many styles
//   ❌ Not performant for large apps

// ============================================================
// METHOD 2: REGULAR CSS FILES
// ============================================================
// Import a .css file at the top of your component file.
// Styles are GLOBAL — they apply everywhere.

// In your file: import './MyComponent.css';
// In MyComponent.css:
//   .card { border: 1px solid #ccc; padding: 15px; }
//   .card-title { font-size: 1.5rem; font-weight: bold; }

function CSSFileExample() {
    return (
        // Use className to apply CSS classes
        <div className="card">
            <h2 className="card-title">CSS File Styling</h2>
            <p className="card-body">This uses regular CSS classes.</p>
        </div>
    );
}

// Regular CSS PROS:
//   ✅ Full CSS features (pseudo-classes, media queries, animations)
//   ✅ Familiar syntax
//   ✅ Easy to start with
//
// Regular CSS CONS:
//   ❌ Global scope — class names can conflict
//   ❌ Hard to maintain in large apps
//   ❌ Need naming conventions (BEM) to avoid conflicts

// ============================================================
// METHOD 3: CSS MODULES
// ============================================================
// Name your CSS file: Component.module.css
// Imports as a JS object with locally-scoped class names.

// In Button.module.css:
//   .button { padding: 10px 20px; border-radius: 5px; }
//   .primary { background-color: #007bff; color: white; }
//   .secondary { background-color: #6c757d; color: white; }

// import styles from './Button.module.css';
// Each class gets a unique generated name like: Button_primary__x3j2k

function CSSModuleExample() {
    // Simulating CSS Modules (normally you'd import the module)
    // import styles from './Card.module.css';
    // <div className={styles.card}>
    // <h2 className={styles.title}>

    return (
        <div>
            <p>/* CSS Modules give each class a unique hash */</p>
            <p>/* import styles from "./Card.module.css" */</p>
            <p>/* className=styles.card → "Card_card__x3j2k" */</p>
        </div>
    );
}

// Multiple classes with CSS Modules:
// className={`${styles.button} ${styles.primary}`}
// or use the 'classnames' library:
// className={classNames(styles.button, { [styles.active]: isActive })}

// CSS Modules PROS:
//   ✅ Locally scoped (no class conflicts!)
//   ✅ Full CSS features
//   ✅ No runtime cost (compiled at build time)
//   ✅ Works out of the box with Vite/CRA
//
// CSS Modules CONS:
//   ❌ Slightly different import syntax
//   ❌ Dynamic styles require combining with inline styles

// ============================================================
// METHOD 4: CSS-IN-JS (styled-components)
// ============================================================
// Write CSS directly in your JavaScript using template literals.
// npm install styled-components
//
// import styled from 'styled-components';
//
// const StyledButton = styled.button`
//   padding: 10px 20px;
//   background-color: ${(props) => (props.primary ? '#007bff' : '#6c757d')};
//   color: white;
//   border: none;
//   border-radius: 5px;
//   cursor: pointer;
//
//   &:hover {
//     opacity: 0.8;
//   }
//
//   @media (max-width: 768px) {
//     width: 100%;
//   }
// `;

// Usage:
// <StyledButton primary>Primary</StyledButton>
// <StyledButton>Secondary</StyledButton>

// styled-components PROS:
//   ✅ Scoped by default
//   ✅ Dynamic styles via props
//   ✅ Full CSS features (pseudo-classes, media queries)
//   ✅ No class name conflicts
//
// styled-components CONS:
//   ❌ Runtime cost (generates CSS at runtime)
//   ❌ Bundle size increase
//   ❌ Different mental model

// ============================================================
// METHOD 5: CONDITIONAL / DYNAMIC CLASS NAMES
// ============================================================

function DynamicClasses() {
    const [isActive, setIsActive] = useState(false);
    const [theme, setTheme] = useState('light');

    return (
        <div>
            {/* String concatenation */}
            <div className={'card ' + (isActive ? 'active' : '')}>
                Concatenated classes
            </div>

            {/* Template literal (cleaner) */}
            <div className={`card ${isActive ? 'active' : ''} theme-${theme}`}>
                Template literal classes
            </div>

            {/* Array join */}
            <div
                className={[
                    'card',
                    isActive && 'active',
                    theme === 'dark' && 'dark-mode',
                ]
                    .filter(Boolean)
                    .join(' ')}
            >
                Array join classes
            </div>

            <button onClick={() => setIsActive(!isActive)}>Toggle Active</button>
            <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>Toggle Theme</button>
        </div>
    );
}

// For complex class logic, use the 'classnames' (or 'clsx') library:
// npm install classnames
//
// import classNames from 'classnames';
//
// className={classNames('btn', {
//   'btn-primary': isPrimary,
//   'btn-large': size === 'lg',
//   'btn-disabled': disabled,
// })}

// ============================================================
// COMPARISON TABLE
// ============================================================
//
//  Method            | Scoped | Dynamic | Full CSS | Perf
//  ──────────────────|────────|─────────|──────────|──────
//  Inline Styles     | ✅     | ✅      | ❌       | Medium
//  Regular CSS       | ❌     | ❌      | ✅       | Best
//  CSS Modules       | ✅     | ❌      | ✅       | Best
//  styled-components | ✅     | ✅      | ✅       | Good
//  Tailwind CSS      | ✅     | ✅      | ✅       | Best
//
// RECOMMENDATION:
//   Small projects → Regular CSS or Inline Styles
//   Medium projects → CSS Modules
//   Large projects → CSS Modules or styled-components
//   Rapid prototyping → Tailwind CSS
//
// ============================================================

export {
    InlineStyleExample,
    DynamicButton,
    CSSFileExample,
    CSSModuleExample,
    DynamicClasses,
};
