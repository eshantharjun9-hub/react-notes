// ============================================================
// 19 — REACT PORTALS
// ============================================================
// Portals let you render a component's children into a DOM
// node that exists OUTSIDE the parent component's DOM hierarchy.
//
// Common use cases: Modals, Tooltips, Toasts, Dropdowns
// These need to visually "break out" of their parent's overflow/
// z-index/positioning context.
//
// Syntax: createPortal(children, domNode)
// ============================================================

import React, { useState } from 'react';
import { createPortal } from 'react-dom';

// ============================================================
// BASIC PORTAL — MODAL
// ============================================================

function Modal({ isOpen, onClose, children }) {
    if (!isOpen) return null;

    // Renders into document.body, NOT inside the parent component
    return createPortal(
        <div
            className="modal-overlay"
            style={{
                position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
                alignItems: 'center', justifyContent: 'center', zIndex: 1000,
            }}
            onClick={onClose} // Click backdrop to close
        >
            <div
                className="modal-content"
                style={{
                    background: 'white', padding: 30, borderRadius: 12,
                    maxWidth: 500, width: '90%', maxHeight: '80vh', overflow: 'auto',
                }}
                onClick={(e) => e.stopPropagation()} // Don't close on content click
            >
                <button onClick={onClose} style={{ float: 'right', cursor: 'pointer' }}>✕</button>
                {children}
            </div>
        </div>,
        document.body // ← Renders here, outside the React tree
    );
}

function ModalExample() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div style={{ overflow: 'hidden', height: 200, border: '2px solid #ccc', padding: 20 }}>
            <p>This div has overflow: hidden</p>
            <p>But the modal renders OUTSIDE this div via a portal!</p>
            <button onClick={() => setIsOpen(true)}>Open Modal</button>

            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
                <h2>Modal Title</h2>
                <p>This content renders in document.body, not inside the overflow:hidden div.</p>
                <p>But React events still bubble through the React component tree!</p>
            </Modal>
        </div>
    );
}

// ============================================================
// TOOLTIP PORTAL
// ============================================================

function Tooltip({ text, targetRef, visible }) {
    if (!visible || !targetRef.current) return null;

    const rect = targetRef.current.getBoundingClientRect();

    return createPortal(
        <div
            style={{
                position: 'fixed',
                top: rect.top - 35,
                left: rect.left + rect.width / 2,
                transform: 'translateX(-50%)',
                background: '#333', color: 'white', padding: '5px 10px',
                borderRadius: 4, fontSize: 12, whiteSpace: 'nowrap', zIndex: 9999,
            }}
        >
            {text}
        </div>,
        document.body
    );
}

// ============================================================
// EVENT BUBBLING WITH PORTALS
// ============================================================
// Even though the portal renders outside the DOM tree,
// React events STILL bubble through the React component tree.

function EventBubblingDemo() {
    const handleClick = () => console.log('Parent caught click from portal child!');

    return (
        <div onClick={handleClick}>
            <p>Click the button inside the portal. The event bubbles to THIS div.</p>
            {createPortal(
                <button>I'm in a portal but events bubble to the React parent!</button>,
                document.body
            )}
        </div>
    );
}

// ============================================================
// WHEN TO USE PORTALS
// ============================================================
//
// ✅ Modals / Dialogs — need to be on top of everything
// ✅ Tooltips / Popovers — escape overflow:hidden parents
// ✅ Toast Notifications — render at a fixed position
// ✅ Dropdown Menus — avoid clipping by ancestor overflow
//
// ❌ Don't use portals for regular content layout
// ❌ Don't forget about accessibility (focus trapping, aria)
//
// ============================================================

export { Modal, ModalExample, Tooltip, EventBubblingDemo };
