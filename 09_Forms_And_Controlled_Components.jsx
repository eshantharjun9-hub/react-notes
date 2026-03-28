// ============================================================
// 09 — FORMS AND CONTROLLED COMPONENTS
// ============================================================
// Controlled = React (state) manages the input value
// Uncontrolled = DOM manages value (via refs)
// ============================================================

import React, { useState, useRef } from 'react';

// ============================================================
// CONTROLLED TEXT INPUT
// ============================================================

function ControlledInput() {
    const [name, setName] = useState('');
    // value tied to state, onChange updates state
    return (
        <div>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            <p>You typed: {name}</p>
        </div>
    );
}

// ============================================================
// MULTIPLE INPUTS — ONE HANDLER
// ============================================================
// Use input name attribute + computed property [name] for DRY code

function MultiInputForm() {
    const [form, setForm] = useState({ firstName: '', lastName: '', email: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Submitted:', form);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="First" />
            <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last" />
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" />
            <button type="submit">Submit</button>
        </form>
    );
}

// ============================================================
// TEXTAREA (Controlled)
// ============================================================
// In React, textarea uses value prop (not children like HTML)

function ControlledTextarea() {
    const [bio, setBio] = useState('');
    return (
        <div>
            <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={4} placeholder="Bio..." />
            <p>{bio.length}/200 characters</p>
        </div>
    );
}

// ============================================================
// SELECT DROPDOWN (Controlled)
// ============================================================

function ControlledSelect() {
    const [country, setCountry] = useState('us');
    return (
        <div>
            <select value={country} onChange={(e) => setCountry(e.target.value)}>
                <option value="">-- Select --</option>
                <option value="us">United States</option>
                <option value="uk">United Kingdom</option>
                <option value="in">India</option>
            </select>
            <p>Selected: {country}</p>
        </div>
    );
}

// ============================================================
// CHECKBOX (uses checked, not value)
// ============================================================

function CheckboxExample() {
    const [agreed, setAgreed] = useState(false);
    const [prefs, setPrefs] = useState({ news: false, updates: false });

    const handlePrefChange = (e) => {
        const { name, checked } = e.target;
        setPrefs((prev) => ({ ...prev, [name]: checked }));
    };

    return (
        <div>
            <label>
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                I agree to terms
            </label>
            <hr />
            <label><input type="checkbox" name="news" checked={prefs.news} onChange={handlePrefChange} /> Newsletter</label>
            <label><input type="checkbox" name="updates" checked={prefs.updates} onChange={handlePrefChange} /> Updates</label>
        </div>
    );
}

// ============================================================
// RADIO BUTTONS — all share the same name
// ============================================================

function RadioExample() {
    const [plan, setPlan] = useState('free');
    return (
        <div>
            <label><input type="radio" name="plan" value="free" checked={plan === 'free'} onChange={(e) => setPlan(e.target.value)} /> Free</label>
            <label><input type="radio" name="plan" value="pro" checked={plan === 'pro'} onChange={(e) => setPlan(e.target.value)} /> Pro</label>
            <label><input type="radio" name="plan" value="enterprise" checked={plan === 'enterprise'} onChange={(e) => setPlan(e.target.value)} /> Enterprise</label>
            <p>Plan: {plan}</p>
        </div>
    );
}

// ============================================================
// FILE INPUT (always uncontrolled — security restriction)
// ============================================================

function FileInput() {
    const [fileName, setFileName] = useState('');
    const handleFile = (e) => {
        if (e.target.files[0]) setFileName(e.target.files[0].name);
    };
    return (
        <div>
            <input type="file" onChange={handleFile} />
            {fileName && <p>Selected: {fileName}</p>}
        </div>
    );
}

// ============================================================
// UNCONTROLLED COMPONENT (with useRef)
// ============================================================
// DOM manages value, read it with ref when needed

function UncontrolledForm() {
    const nameRef = useRef(null);
    const emailRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Name: ${nameRef.current.value}, Email: ${emailRef.current.value}`);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input ref={nameRef} defaultValue="" placeholder="Name" />
            <input ref={emailRef} defaultValue="" placeholder="Email" />
            <button type="submit">Submit</button>
        </form>
    );
}
// Use "defaultValue" (not "value") for uncontrolled inputs.

// ============================================================
// FORM VALIDATION
// ============================================================

function ValidatedForm() {
    const [form, setForm] = useState({ username: '', email: '', password: '' });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    };

    const validate = () => {
        const errs = {};
        if (!form.username.trim()) errs.username = 'Required';
        else if (form.username.length < 3) errs.username = 'Min 3 chars';
        if (!form.email.trim()) errs.email = 'Required';
        else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email';
        if (!form.password) errs.password = 'Required';
        else if (form.password.length < 6) errs.password = 'Min 6 chars';
        return errs;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }
        console.log('Valid:', form);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="username" value={form.username} onChange={handleChange} placeholder="Username" />
            {errors.username && <span style={{ color: 'red' }}>{errors.username}</span>}

            <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
            {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}

            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" />
            {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}

            <button type="submit">Register</button>
        </form>
    );
}

// ============================================================
// CONTROLLED vs UNCONTROLLED COMPARISON
// ============================================================
//
//  Feature              | Controlled       | Uncontrolled
//  ─────────────────────|──────────────────|──────────────────
//  Who manages value?   | React (state)    | DOM (ref)
//  Real-time validation | ✅ Easy          | ❌ Harder
//  Disable submit btn   | ✅ Easy          | ❌ Harder
//  Less code            | ❌ More verbose  | ✅ Simpler
//  Performance          | Re-renders often | Fewer re-renders
//  Recommendation       | ✅ Default       | Simple forms only
//
// ============================================================

export {
    ControlledInput,
    MultiInputForm,
    ControlledTextarea,
    ControlledSelect,
    CheckboxExample,
    RadioExample,
    FileInput,
    UncontrolledForm,
    ValidatedForm,
};
