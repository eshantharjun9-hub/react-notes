// ============================================================
// 17 — ERROR BOUNDARIES
// ============================================================
// Error Boundaries catch JavaScript errors in their child
// component tree, log them, and display a fallback UI.
//
// WITHOUT error boundaries: one error crashes your entire app.
// WITH error boundaries: the error is contained to a section.
//
// ⚠️ Error boundaries MUST be class components (as of React 19).
// There is no hook equivalent yet for componentDidCatch.
// ============================================================

import React, { Component, useState } from 'react';

// ============================================================
// CREATING AN ERROR BOUNDARY (Class Component)
// ============================================================

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    // Called when a child component throws an error during rendering
    static getDerivedStateFromError(error) {
        // Update state so the next render shows the fallback UI
        return { hasError: true, error };
    }

    // Called after an error is thrown — use for logging
    componentDidCatch(error, errorInfo) {
        console.error('Error caught by boundary:', error);
        console.error('Component stack:', errorInfo.componentStack);
        // You could send this to an error reporting service:
        // logErrorToService(error, errorInfo);
        this.setState({ errorInfo });
    }

    render() {
        if (this.state.hasError) {
            // Fallback UI
            return (
                this.props.fallback || (
                    <div style={{ padding: 20, border: '2px solid red', borderRadius: 8, margin: 10 }}>
                        <h2>⚠️ Something went wrong</h2>
                        <p>{this.state.error?.message}</p>
                        <button onClick={() => this.setState({ hasError: false, error: null })}>
                            Try Again
                        </button>
                    </div>
                )
            );
        }
        return this.props.children;
    }
}

// ============================================================
// USING ERROR BOUNDARIES
// ============================================================

function BuggyComponent() {
    const [shouldError, setShouldError] = useState(false);

    if (shouldError) {
        throw new Error('💥 This component crashed!');
    }

    return (
        <div>
            <p>BuggyComponent is working fine</p>
            <button onClick={() => setShouldError(true)}>
                Trigger Error
            </button>
        </div>
    );
}

function AppWithErrorBoundary() {
    return (
        <div>
            <h1>My App</h1>

            {/* This section is protected by an error boundary */}
            <ErrorBoundary>
                <BuggyComponent />
            </ErrorBoundary>

            {/* This section is NOT affected if BuggyComponent crashes */}
            <p>This part of the app keeps working!</p>
        </div>
    );
}

// ============================================================
// CUSTOM FALLBACK UI
// ============================================================

function AppWithCustomFallback() {
    return (
        <ErrorBoundary
            fallback={
                <div style={{ textAlign: 'center', padding: 40 }}>
                    <h2>😵 Oops! Something broke.</h2>
                    <p>We're working on fixing it.</p>
                    <button onClick={() => window.location.reload()}>
                        Reload Page
                    </button>
                </div>
            }
        >
            <BuggyComponent />
        </ErrorBoundary>
    );
}

// ============================================================
// GRANULAR ERROR BOUNDARIES
// ============================================================
// Wrap different sections separately so errors don't
// cascade across unrelated parts of your app.

function GranularApp() {
    return (
        <div>
            <ErrorBoundary fallback={<p>Header error</p>}>
                <Header />
            </ErrorBoundary>

            <ErrorBoundary fallback={<p>Sidebar error</p>}>
                <Sidebar />
            </ErrorBoundary>

            <ErrorBoundary fallback={<p>Content error</p>}>
                <MainContent />
            </ErrorBoundary>
        </div>
    );
}

function Header() { return <header><h1>App Header</h1></header>; }
function Sidebar() { return <aside>Sidebar</aside>; }
function MainContent() { return <main>Content</main>; }

// ============================================================
// WHAT ERROR BOUNDARIES DON'T CATCH
// ============================================================
//
// ❌ Event handlers — use try/catch inside the handler
// ❌ Async code (setTimeout, promises, fetch)
// ❌ Server-side rendering (SSR)
// ❌ Errors thrown in the error boundary itself
//
// For event handler errors, use regular try/catch:
function EventErrorHandling() {
    const handleClick = () => {
        try {
            throw new Error('Event handler error');
        } catch (err) {
            console.error('Caught in handler:', err.message);
            // Show a toast notification, etc.
        }
    };

    return <button onClick={handleClick}>Click (error caught in handler)</button>;
}

// ============================================================
// SUMMARY
// ============================================================
//
// - Error Boundaries catch render-time errors in children
// - Must be CLASS components (no hook equivalent yet)
// - getDerivedStateFromError → update state to show fallback
// - componentDidCatch → log errors
// - Don't catch: event handlers, async code, SSR errors
// - Wrap different sections for granular error handling
//
// ============================================================

export {
    ErrorBoundary,
    BuggyComponent,
    AppWithErrorBoundary,
    AppWithCustomFallback,
    GranularApp,
    EventErrorHandling,
};
