// ============================================================
// 01 — INTRODUCTION TO REACT
// ============================================================
// React is an open-source JavaScript LIBRARY (not framework)
// for building user interfaces. Created by Meta (Facebook).
//
// KEY CONCEPTS:
//   - Component-Based: Build UIs from small, reusable pieces
//   - Declarative: You describe WHAT to render, React handles HOW
//   - Virtual DOM: React keeps a lightweight copy of the DOM in
//     memory and only updates what actually changed (fast!)
//   - Unidirectional Data Flow: Data flows parent → child
//
// ============================================================
// WHY REACT?
// ============================================================
//   1. Reusable components → write once, use everywhere
//   2. Virtual DOM → extremely fast UI updates
//   3. Massive ecosystem → thousands of packages & tools
//   4. React Native → same concepts for mobile apps
//   5. Huge job market → most in-demand frontend library
//
// ============================================================
// SINGLE PAGE APPLICATION (SPA) vs TRADITIONAL WEBSITES
// ============================================================
//
// Traditional Website:
//   Browser → click → server request → FULL page reload (slow!)
//
// SPA (what React builds):
//   Browser loads ONE HTML page + JS bundle
//   Click → JavaScript updates ONLY the changed part
//   No full reload → fast, smooth experience
//
// ============================================================
// THE VIRTUAL DOM — HOW IT WORKS
// ============================================================
//
// Step 1: React creates a lightweight copy of the real DOM
//         (the "Virtual DOM") in memory.
//
// Step 2: When state changes, React creates a NEW Virtual DOM tree.
//
// Step 3: React DIFFS (compares) the old vs new Virtual DOM.
//
// Step 4: React identifies the MINIMUM changes needed.
//
// Step 5: React applies ONLY those changes to the real DOM.
//         This is called "reconciliation."
//
// This is what makes React fast — it avoids expensive full
// DOM re-renders and instead makes surgical updates.
//
// ============================================================
// REACT vs ANGULAR vs VUE
// ============================================================
//
//  Feature        | React       | Angular       | Vue
//  ───────────────|─────────────|───────────────|──────────
//  Type           | Library     | Framework     | Framework
//  Language       | JS / JSX    | TypeScript    | JS
//  DOM            | Virtual DOM | Real DOM      | Virtual DOM
//  Data Binding   | One-way     | Two-way       | Two-way
//  Learning Curve | Moderate    | Steep         | Easy
//  Backed By      | Meta        | Google        | Community
//
// ============================================================
// YOUR FIRST REACT COMPONENT
// ============================================================

import React from 'react';
import { createRoot } from 'react-dom/client';

// A React component is just a JavaScript function
// that returns JSX (HTML-like syntax in JS)
function Welcome() {
  return <h1>Hello, React!</h1>;
}

// To render this on the page:
// 1. Your index.html has a <div id="root"></div>
// 2. createRoot tells React which DOM element to control
// 3. render() puts your component tree into that element
const root = createRoot(document.getElementById('root'));
root.render(<Welcome />);

// ============================================================
// HOW THE RENDERING PIPELINE WORKS
// ============================================================
//
// index.html has:  <div id="root"></div>  (an empty div)
//       ↓
// React's JS bundle loads in the browser
//       ↓
// createRoot(document.getElementById('root'))
//   → React takes control of this div
//       ↓
// root.render(<App />) → React renders your component tree
//       ↓
// The ENTIRE app lives inside that single <div id="root">
//
// ============================================================
// KEY TERMINOLOGY CHEAT SHEET
// ============================================================
//
// Component     → A reusable piece of UI (button, card, form)
// JSX           → JavaScript XML — write HTML-like code in JS
// Props         → Data passed from parent to child component
// State         → Data inside a component that can change
// Virtual DOM   → In-memory representation of the real DOM
// Reconciliation→ Comparing old/new Virtual DOM & patching real DOM
// SPA           → Single Page Application
//
// ============================================================

export default Welcome;
