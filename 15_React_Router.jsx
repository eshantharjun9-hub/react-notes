// ============================================================
// 15 — REACT ROUTER
// ============================================================
// React Router is the standard library for routing in React.
// It enables navigation between different "pages" (views)
// without full page reloads — it's a client-side router.
//
// Install: npm install react-router-dom
// ============================================================

import React from 'react';
import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    NavLink,
    useParams,
    useNavigate,
    useSearchParams,
    useLocation,
    Navigate,
    Outlet,
} from 'react-router-dom';

// ============================================================
// BASIC ROUTING SETUP
// ============================================================

function App() {
    return (
        // BrowserRouter wraps the entire app to enable routing
        <BrowserRouter>
            <nav>
                {/* Link replaces <a> tags — no full page reload */}
                <Link to="/">Home</Link> | <Link to="/about">About</Link> | <Link to="/contact">Contact</Link>
            </nav>

            {/* Routes defines the URL → Component mapping */}
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />  {/* 404 catch-all */}
            </Routes>
        </BrowserRouter>
    );
}

function Home() { return <h1>Home Page</h1>; }
function About() { return <h1>About Page</h1>; }
function Contact() { return <h1>Contact Page</h1>; }
function NotFound() { return <h1>404 — Page Not Found</h1>; }

// ============================================================
// NAVLINK — ACTIVE LINK STYLING
// ============================================================

function NavBarWithActiveLinks() {
    return (
        <nav>
            {/* NavLink adds "active" class automatically when the route matches */}
            <NavLink to="/" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal', color: isActive ? 'blue' : 'gray' })}>
                Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-active' : ''}>
                About
            </NavLink>
        </nav>
    );
}

// ============================================================
// DYNAMIC ROUTES (URL PARAMETERS)
// ============================================================

function DynamicRouteApp() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/users" element={<UsersList />} />
                <Route path="/users/:userId" element={<UserDetail />} />
                {/* :userId is a dynamic segment — matches any value */}
            </Routes>
        </BrowserRouter>
    );
}

function UsersList() {
    const users = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
        { id: 3, name: 'Charlie' },
    ];

    return (
        <div>
            <h1>Users</h1>
            {users.map((user) => (
                <p key={user.id}>
                    <Link to={`/users/${user.id}`}>{user.name}</Link>
                </p>
            ))}
        </div>
    );
}

function UserDetail() {
    const { userId } = useParams(); // Reads the :userId from the URL
    return <h1>User Detail — ID: {userId}</h1>;
}

// ============================================================
// NESTED ROUTES & OUTLET
// ============================================================

function NestedRouteApp() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/dashboard" element={<DashboardLayout />}>
                    {/* These render inside <Outlet /> of DashboardLayout */}
                    <Route index element={<DashboardHome />} />     {/* /dashboard */}
                    <Route path="profile" element={<Profile />} />  {/* /dashboard/profile */}
                    <Route path="settings" element={<Settings />} /> {/* /dashboard/settings */}
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

function DashboardLayout() {
    return (
        <div>
            <h1>Dashboard</h1>
            <nav>
                <Link to="/dashboard">Home</Link> |
                <Link to="/dashboard/profile">Profile</Link> |
                <Link to="/dashboard/settings">Settings</Link>
            </nav>
            <hr />
            <Outlet />  {/* Child routes render here */}
        </div>
    );
}

function DashboardHome() { return <p>Dashboard Home</p>; }
function Profile() { return <p>Profile Page</p>; }
function Settings() { return <p>Settings Page</p>; }

// ============================================================
// PROGRAMMATIC NAVIGATION (useNavigate)
// ============================================================

function LoginPage() {
    const navigate = useNavigate();

    const handleLogin = () => {
        // ... do login logic
        navigate('/dashboard');           // Go to dashboard
        // navigate('/dashboard', { replace: true }); // Replace history entry
        // navigate(-1);                  // Go back one page
        // navigate(-2);                  // Go back two pages
    };

    return <button onClick={handleLogin}>Login → Go to Dashboard</button>;
}

// ============================================================
// SEARCH PARAMS (Query Strings)
// ============================================================

function SearchPage() {
    const [searchParams, setSearchParams] = useSearchParams();

    const query = searchParams.get('q') || '';
    const page = parseInt(searchParams.get('page') || '1');

    const updateSearch = (newQuery) => {
        setSearchParams({ q: newQuery, page: '1' });
        // URL: /search?q=newQuery&page=1
    };

    return (
        <div>
            <input
                value={query}
                onChange={(e) => updateSearch(e.target.value)}
                placeholder="Search..."
            />
            <p>Query: {query} | Page: {page}</p>
            <button onClick={() => setSearchParams({ q: query, page: String(page + 1) })}>
                Next Page
            </button>
        </div>
    );
}

// ============================================================
// PROTECTED ROUTES
// ============================================================

function ProtectedRoute({ isAuthenticated, children }) {
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
        // Redirects unauthorized users to login
    }
    return children;
}

// Usage:
// <Route path="/dashboard" element={
//   <ProtectedRoute isAuthenticated={user !== null}>
//     <Dashboard />
//   </ProtectedRoute>
// } />

// ============================================================
// useLocation — ACCESS CURRENT URL INFO
// ============================================================

function LocationInfo() {
    const location = useLocation();
    // location = { pathname, search, hash, state, key }

    return (
        <div>
            <p>Path: {location.pathname}</p>
            <p>Search: {location.search}</p>
            <p>Hash: {location.hash}</p>
        </div>
    );
}

// ============================================================
// SUMMARY
// ============================================================
//
//  Concept           | Component/Hook
//  ──────────────────|──────────────────────
//  Wrap app          | <BrowserRouter>
//  Define routes     | <Routes> + <Route>
//  Link (no reload)  | <Link to="/path">
//  Active link       | <NavLink>
//  URL params        | useParams() + :param
//  Nested routes     | <Outlet />
//  Redirect          | <Navigate to="/path" />
//  Programmatic nav  | useNavigate()
//  Query strings     | useSearchParams()
//  Current URL info  | useLocation()
//  404 fallback      | <Route path="*">
//
// ============================================================

export {
    App,
    DynamicRouteApp,
    NestedRouteApp,
    LoginPage,
    SearchPage,
    ProtectedRoute,
    LocationInfo,
};
