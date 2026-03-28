// ============================================================
// 26 — REACT TESTING
// ============================================================
// Testing ensures your React components work correctly.
//
// Tools:
//   Jest — test runner + assertions (built into CRA/Vite)
//   React Testing Library (RTL) — renders components for testing
//   user-event — simulates user interactions
//
// Install: npm install -D @testing-library/react @testing-library/jest-dom @testing-library/user-event
// ============================================================

import React, { useState } from 'react';

// ============================================================
// COMPONENTS TO TEST (below are the test examples in comments)
// ============================================================

function Greeting({ name }) {
    return <h1>Hello, {name}!</h1>;
}

function Counter() {
    const [count, setCount] = useState(0);
    return (
        <div>
            <p data-testid="count">Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    );
}

function LoginForm({ onSubmit }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email) { setError('Email is required'); return; }
        if (!password) { setError('Password is required'); return; }
        setError('');
        onSubmit({ email, password });
    };

    return (
        <form onSubmit={handleSubmit}>
            {error && <p role="alert">{error}</p>}
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="submit">Login</button>
        </form>
    );
}

function ToggleContent({ title, children }) {
    const [visible, setVisible] = useState(false);
    return (
        <div>
            <button onClick={() => setVisible(!visible)}>
                {visible ? 'Hide' : 'Show'} {title}
            </button>
            {visible && <div data-testid="content">{children}</div>}
        </div>
    );
}

// ============================================================
// TEST EXAMPLES (These go in .test.jsx files)
// ============================================================

// --- Greeting.test.jsx ---
//
// import { render, screen } from '@testing-library/react';
// import Greeting from './Greeting';
//
// test('renders greeting with name', () => {
//   render(<Greeting name="Alice" />);
//   const heading = screen.getByText('Hello, Alice!');
//   expect(heading).toBeInTheDocument();
// });
//
// test('renders with different name', () => {
//   render(<Greeting name="Bob" />);
//   expect(screen.getByRole('heading')).toHaveTextContent('Hello, Bob!');
// });

// --- Counter.test.jsx ---
//
// import { render, screen } from '@testing-library/react';
// import userEvent from '@testing-library/user-event';
// import Counter from './Counter';
//
// test('starts at 0', () => {
//   render(<Counter />);
//   expect(screen.getByTestId('count')).toHaveTextContent('Count: 0');
// });
//
// test('increments when button clicked', async () => {
//   render(<Counter />);
//   const user = userEvent.setup();
//   await user.click(screen.getByText('Increment'));
//   expect(screen.getByTestId('count')).toHaveTextContent('Count: 1');
// });
//
// test('decrements when button clicked', async () => {
//   render(<Counter />);
//   const user = userEvent.setup();
//   await user.click(screen.getByText('Decrement'));
//   expect(screen.getByTestId('count')).toHaveTextContent('Count: -1');
// });
//
// test('resets to 0', async () => {
//   render(<Counter />);
//   const user = userEvent.setup();
//   await user.click(screen.getByText('Increment'));
//   await user.click(screen.getByText('Increment'));
//   await user.click(screen.getByText('Reset'));
//   expect(screen.getByTestId('count')).toHaveTextContent('Count: 0');
// });

// --- LoginForm.test.jsx ---
//
// import { render, screen } from '@testing-library/react';
// import userEvent from '@testing-library/user-event';
// import LoginForm from './LoginForm';
//
// test('shows error if email empty', async () => {
//   render(<LoginForm onSubmit={jest.fn()} />);
//   const user = userEvent.setup();
//   await user.click(screen.getByText('Login'));
//   expect(screen.getByRole('alert')).toHaveTextContent('Email is required');
// });
//
// test('calls onSubmit with form data', async () => {
//   const mockSubmit = jest.fn();
//   render(<LoginForm onSubmit={mockSubmit} />);
//   const user = userEvent.setup();
//
//   await user.type(screen.getByLabelText('Email'), 'alice@test.com');
//   await user.type(screen.getByLabelText('Password'), 'secret123');
//   await user.click(screen.getByText('Login'));
//
//   expect(mockSubmit).toHaveBeenCalledWith({
//     email: 'alice@test.com',
//     password: 'secret123',
//   });
// });

// ============================================================
// RTL QUERY PRIORITY (Use top one available)
// ============================================================
//
//  Priority | Query             | Use For
//  ─────────|───────────────────|──────────────────────────
//  1 (best) | getByRole         | Buttons, headings, links
//  2        | getByLabelText    | Form inputs
//  3        | getByPlaceholderText | Inputs without labels
//  4        | getByText         | Non-interactive text
//  5        | getByDisplayValue | Current value of inputs
//  6        | getByAltText      | Images
//  7        | getByTitle        | Title attributes
//  8 (last) | getByTestId       | Last resort, use data-testid
//
// Each query has variants:
//   getBy*     → throws if not found (1 element expected)
//   queryBy*   → returns null if not found (good for asserting absence)
//   findBy*    → returns Promise, waits for element (async)
//   getAllBy*  → returns array (multiple elements)
//
// ============================================================

// ============================================================
// COMMON MATCHERS
// ============================================================
//
// expect(element).toBeInTheDocument()
// expect(element).toHaveTextContent('text')
// expect(element).toBeVisible()
// expect(element).toBeDisabled()
// expect(element).toHaveAttribute('href', '/about')
// expect(element).toHaveClass('active')
// expect(element).toHaveStyle({ color: 'red' })
// expect(element).toHaveValue('input value')
// expect(mockFn).toHaveBeenCalled()
// expect(mockFn).toHaveBeenCalledWith(arg)
// expect(mockFn).toHaveBeenCalledTimes(2)
//
// ============================================================

export { Greeting, Counter, LoginForm, ToggleContent };
