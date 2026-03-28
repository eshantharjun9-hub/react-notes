// ============================================================
// 27 — SERVER SIDE RENDERING (SSR) & NEXT.JS
// ============================================================
// By default, React apps are Client-Side Rendered (CSR):
//   Browser downloads JS → JS runs → UI appears
//   Problem: blank page until JS loads (bad for SEO & slow networks)
//
// Server-Side Rendering (SSR):
//   Server runs React → sends fully rendered HTML → browser shows it instantly
//   Then JS loads and makes it interactive ("hydration")
// ============================================================

import React from 'react';

// ============================================================
// CSR vs SSR vs SSG vs ISR
// ============================================================
//
//  Strategy | Full Name                | When HTML is Generated
//  ─────────|──────────────────────────|──────────────────────
//  CSR      | Client-Side Rendering    | In the browser (after JS loads)
//  SSR      | Server-Side Rendering    | On each request (on the server)
//  SSG      | Static Site Generation   | At build time (pre-rendered)
//  ISR      | Incremental Static Regen | At build time + regenerated periodically
//
// CSR: Fast interactions, bad SEO, slow initial load
// SSR: Good SEO, slower per-request, full dynamic content
// SSG: Fastest load, great SEO, content fixed at build time
// ISR: Best of SSG + SSR, revalidates periodically

// ============================================================
// NEXT.JS — THE REACT FRAMEWORK FOR SSR/SSG
// ============================================================
// Next.js is the most popular React framework. It provides:
//   - File-based routing
//   - SSR, SSG, ISR out of the box
//   - API routes (backend endpoints)
//   - Image optimization
//   - Built-in CSS/Sass support
//
// Create: npx create-next-app@latest my-app

// ============================================================
// NEXT.JS APP ROUTER (Next.js 13+)
// ============================================================

// File-based routing:
// app/
// ├── layout.jsx        → Root layout (wraps all pages)
// ├── page.jsx          → Home page (/)
// ├── about/
// │   └── page.jsx      → /about
// ├── blog/
// │   ├── page.jsx      → /blog
// │   └── [slug]/
// │       └── page.jsx  → /blog/:slug (dynamic route)
// └── api/
//     └── hello/
//         └── route.js  → API route /api/hello

// --- Root Layout (app/layout.jsx) ---
// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body>{children}</body>
//     </html>
//   );
// }

// --- Home Page (app/page.jsx) ---
// This is a SERVER COMPONENT by default (no "use client")
// export default function HomePage() {
//   return <h1>Welcome to Next.js!</h1>;
// }

// --- Client Component (needs interactivity) ---
// 'use client'; // ← Add this directive at the top
//
// import { useState } from 'react';
//
// export default function Counter() {
//   const [count, setCount] = useState(0);
//   return <button onClick={() => setCount(count + 1)}>{count}</button>;
// }

// ============================================================
// DATA FETCHING IN NEXT.JS
// ============================================================

// --- Server Component (async — fetches on the server) ---
// export default async function UsersPage() {
//   const res = await fetch('https://jsonplaceholder.typicode.com/users');
//   const users = await res.json();
//
//   return (
//     <ul>
//       {users.map(user => <li key={user.id}>{user.name}</li>)}
//     </ul>
//   );
// }
// No useEffect needed! Fetch runs on the server before HTML is sent.

// --- Static Generation (cached by default) ---
// export default async function BlogPage() {
//   const res = await fetch('https://api.example.com/posts');
//   // This fetch is cached at build time by default (SSG behavior)
//   const posts = await res.json();
//   return <div>{/* ... */}</div>;
// }

// --- Revalidation (ISR — regenerate every N seconds) ---
// export default async function ProductsPage() {
//   const res = await fetch('https://api.example.com/products', {
//     next: { revalidate: 60 }, // Regenerate every 60 seconds
//   });
//   const products = await res.json();
//   return <div>{/* ... */}</div>;
// }

// --- Dynamic (SSR — no caching, fresh on every request) ---
// export default async function DashboardPage() {
//   const res = await fetch('https://api.example.com/dashboard', {
//     cache: 'no-store', // Always fetch fresh data
//   });
//   const data = await res.json();
//   return <div>{/* ... */}</div>;
// }

// ============================================================
// SERVER vs CLIENT COMPONENTS
// ============================================================
//
//  Feature              | Server Component     | Client Component
//  ─────────────────────|──────────────────────|──────────────────
//  Directive            | (default)            | 'use client'
//  Runs on              | Server only          | Server + Client
//  Can use useState     | ❌ No                | ✅ Yes
//  Can use useEffect    | ❌ No                | ✅ Yes
//  Can use onClick      | ❌ No                | ✅ Yes
//  Can fetch data       | ✅ async/await       | ✅ useEffect
//  Access backend       | ✅ Direct DB/fs      | ❌ Via API only
//  Bundle size impact   | ✅ Zero (not sent)   | ❌ Added to bundle
//
// Rule of thumb:
//   Keep components as SERVER by default.
//   Add 'use client' ONLY when you need interactivity.
//
// ============================================================

// ============================================================
// API ROUTES (app/api/hello/route.js)
// ============================================================
//
// export async function GET(request) {
//   return Response.json({ message: 'Hello from API!' });
// }
//
// export async function POST(request) {
//   const body = await request.json();
//   return Response.json({ received: body });
// }

// ============================================================
// SUMMARY
// ============================================================
//
// - CSR: default React (client renders everything)
// - SSR: server renders HTML per request (good SEO)
// - SSG: pre-rendered at build time (fastest)
// - ISR: SSG + periodic revalidation
// - Next.js: the go-to framework for SSR/SSG React apps
// - Server Components: run on server, zero client JS
// - Client Components: 'use client' for interactivity
// - App Router: file-based routing (app/ directory)
//
// ============================================================

function SSRNotes() {
    return (
        <div>
            <h1>SSR / Next.js Notes</h1>
            <p>See the detailed comments above for Next.js code patterns.</p>
        </div>
    );
}

export { SSRNotes };
