// ============================================================
// 25 — COMPOUND COMPONENTS PATTERN
// ============================================================
// Compound components share implicit state between a parent
// and its children — like <select> and <option> in HTML.
// The parent manages state, children access it via Context.
// This creates flexible, expressive component APIs.
// ============================================================

import React, { createContext, useContext, useState } from 'react';

// ============================================================
// EXAMPLE: ACCORDION (Compound Component)
// ============================================================

const AccordionContext = createContext();

// Parent component — manages which item is open
function Accordion({ children, allowMultiple = false }) {
    const [openItems, setOpenItems] = useState(new Set());

    const toggleItem = (id) => {
        setOpenItems((prev) => {
            const next = new Set(prev);
            if (next.has(id)) {
                next.delete(id);
            } else {
                if (!allowMultiple) next.clear(); // Close others
                next.add(id);
            }
            return next;
        });
    };

    const isOpen = (id) => openItems.has(id);

    return (
        <AccordionContext.Provider value={{ toggleItem, isOpen }}>
            <div className="accordion">{children}</div>
        </AccordionContext.Provider>
    );
}

// Child: each accordion item
function AccordionItem({ id, title, children }) {
    const { toggleItem, isOpen } = useContext(AccordionContext);
    const open = isOpen(id);

    return (
        <div style={{ border: '1px solid #ccc', marginBottom: 4 }}>
            <button
                onClick={() => toggleItem(id)}
                style={{ width: '100%', padding: 12, textAlign: 'left', cursor: 'pointer', fontWeight: 'bold', background: open ? '#e3f2fd' : '#fff' }}
            >
                {open ? '▼' : '▶'} {title}
            </button>
            {open && <div style={{ padding: 12 }}>{children}</div>}
        </div>
    );
}

// Attach child as property of parent
Accordion.Item = AccordionItem;

// Usage — clean, expressive API:
function AccordionDemo() {
    return (
        <Accordion>
            <Accordion.Item id="1" title="What is React?">
                <p>React is a JavaScript library for building UIs.</p>
            </Accordion.Item>
            <Accordion.Item id="2" title="What are Hooks?">
                <p>Hooks let you use state and other React features in functional components.</p>
            </Accordion.Item>
            <Accordion.Item id="3" title="What is JSX?">
                <p>JSX is a syntax extension that lets you write HTML-like code in JavaScript.</p>
            </Accordion.Item>
        </Accordion>
    );
}

// ============================================================
// EXAMPLE: TABS (Compound Component)
// ============================================================

const TabsContext = createContext();

function Tabs({ children, defaultTab }) {
    const [activeTab, setActiveTab] = useState(defaultTab);

    return (
        <TabsContext.Provider value={{ activeTab, setActiveTab }}>
            <div className="tabs">{children}</div>
        </TabsContext.Provider>
    );
}

function TabList({ children }) {
    return <div style={{ display: 'flex', borderBottom: '2px solid #ccc' }}>{children}</div>;
}

function Tab({ id, children }) {
    const { activeTab, setActiveTab } = useContext(TabsContext);
    const isActive = activeTab === id;

    return (
        <button
            onClick={() => setActiveTab(id)}
            style={{
                padding: '10px 20px', cursor: 'pointer', border: 'none',
                borderBottom: isActive ? '2px solid blue' : '2px solid transparent',
                fontWeight: isActive ? 'bold' : 'normal',
                background: 'none',
            }}
        >
            {children}
        </button>
    );
}

function TabPanel({ id, children }) {
    const { activeTab } = useContext(TabsContext);
    if (activeTab !== id) return null;
    return <div style={{ padding: 16 }}>{children}</div>;
}

Tabs.List = TabList;
Tabs.Tab = Tab;
Tabs.Panel = TabPanel;

// Usage:
function TabsDemo() {
    return (
        <Tabs defaultTab="overview">
            <Tabs.List>
                <Tabs.Tab id="overview">Overview</Tabs.Tab>
                <Tabs.Tab id="features">Features</Tabs.Tab>
                <Tabs.Tab id="pricing">Pricing</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel id="overview"><p>This is the overview tab content.</p></Tabs.Panel>
            <Tabs.Panel id="features"><p>Here are the amazing features.</p></Tabs.Panel>
            <Tabs.Panel id="pricing"><p>Our pricing starts at $9/month.</p></Tabs.Panel>
        </Tabs>
    );
}

// ============================================================
// WHY COMPOUND COMPONENTS?
// ============================================================
//
// ✅ Flexible — consumer controls layout and order
// ✅ Expressive — reads like HTML: <Tabs><Tab>
// ✅ Encapsulated — state logic hidden inside the parent
// ✅ No prop drilling — children access state via Context
//
// Used by: Radix UI, Headless UI, Reach UI, Chakra UI
//
// ============================================================

export { Accordion, AccordionDemo, Tabs, TabsDemo };
