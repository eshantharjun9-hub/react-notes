// ============================================================
// 08 — LISTS AND KEYS
// ============================================================
// Rendering lists (arrays of data) is one of the most common
// things you'll do in React. You use JavaScript's .map() method
// to transform data arrays into arrays of JSX elements.
//
// Every list item MUST have a unique "key" prop so React can
// efficiently track which items changed, were added, or removed.
// ============================================================

import React, { useState } from 'react';

// ============================================================
// BASIC LIST RENDERING WITH .map()
// ============================================================

function SimpleList() {
    const fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];

    return (
        <ul>
            {fruits.map((fruit, index) => (
                <li key={index}>{fruit}</li>
            ))}
        </ul>
    );
}
// .map() transforms each string into a <li> element.
// The return value is an array of <li> elements that React renders.

// ============================================================
// RENDERING ARRAYS OF OBJECTS
// ============================================================

function UserList() {
    const users = [
        { id: 1, name: 'Alice', email: 'alice@example.com', role: 'Admin' },
        { id: 2, name: 'Bob', email: 'bob@example.com', role: 'Editor' },
        { id: 3, name: 'Charlie', email: 'charlie@example.com', role: 'Viewer' },
        { id: 4, name: 'Diana', email: 'diana@example.com', role: 'Editor' },
    ];

    return (
        <div>
            <h2>User List</h2>
            {users.map((user) => (
                <div key={user.id} className="user-card">
                    <h3>{user.name}</h3>
                    <p>Email: {user.email}</p>
                    <p>Role: {user.role}</p>
                </div>
            ))}
        </div>
    );
}

// ============================================================
// THE "key" PROP — WHY IT MATTERS
// ============================================================
//
// WHAT: A unique identifier that React uses to track list items.
//
// WHY: When the list changes (add, remove, reorder), React uses
//      keys to determine which items need to be updated.
//      Without keys, React re-renders the ENTIRE list.
//      With keys, React only updates what actually changed.
//
// RULES:
//   1. Keys must be UNIQUE among siblings
//   2. Keys should be STABLE (don't change between renders)
//   3. Keys should be from your DATA (not generated during render)
//   4. Keys are NOT passed as a prop to the child component
//
// ============================================================

// ✅ GOOD KEY CHOICES:
function GoodKeys() {
    const items = [
        { id: 'abc123', name: 'Item A' },
        { id: 'def456', name: 'Item B' },
        { id: 'ghi789', name: 'Item C' },
    ];

    return (
        <ul>
            {/* ✅ Database ID — unique and stable */}
            {items.map((item) => (
                <li key={item.id}>{item.name}</li>
            ))}
        </ul>
    );
}

// ❌ BAD KEY CHOICES:

function BadKeys() {
    const items = ['Apple', 'Banana', 'Cherry'];

    return (
        <div>
            {/* ❌ BAD: Using index as key */}
            {items.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
            {/*
        Why is index bad?
        If you ADD an item at the beginning:
          Before: [Apple(0), Banana(1), Cherry(2)]
          After:  [Mango(0), Apple(1), Banana(2), Cherry(3)]
        All keys shifted! React thinks Mango REPLACED Apple,
        Apple REPLACED Banana, etc. It re-renders everything.

        With proper IDs:
          Before: [Apple(a1), Banana(b2), Cherry(c3)]
          After:  [Mango(m4), Apple(a1), Banana(b2), Cherry(c3)]
        React sees Mango is NEW, and the rest are unchanged.
      */}

            {/* ❌ BAD: Using Math.random() as key */}
            {items.map((item) => (
                <li key={Math.random()}>{item}</li>
            ))}
            {/* Random keys change on every render — React destroys
          and recreates ALL elements every time (terrible perf) */}
        </div>
    );
}

// ============================================================
// WHEN IS INDEX OK AS A KEY?
// ============================================================
//
// Index is acceptable ONLY when ALL of these are true:
//   1. The list is STATIC (items never added, removed, or reordered)
//   2. Items don't have unique IDs
//   3. The list will NOT be filtered or sorted
//
// In all other cases, use unique IDs.

// ============================================================
// GENERATING UNIQUE IDs
// ============================================================

function GeneratingIds() {
    const [items, setItems] = useState([
        { id: crypto.randomUUID(), text: 'First item' },
        { id: crypto.randomUUID(), text: 'Second item' },
    ]);

    const addItem = () => {
        const newItem = {
            id: crypto.randomUUID(), // Generate ID when CREATING the item
            text: `Item ${items.length + 1}`,
        };
        setItems([...items, newItem]);
    };

    return (
        <div>
            <button onClick={addItem}>Add Item</button>
            <ul>
                {items.map((item) => (
                    <li key={item.id}>{item.text}</li>
                ))}
            </ul>
        </div>
    );
}

// Other ways to generate IDs:
// - crypto.randomUUID()  → built-in, generates UUID v4
// - Date.now()           → good enough for most cases
// - nanoid library       → npm install nanoid
// - Database IDs         → best, from your backend

// ============================================================
// FILTERING LISTS
// ============================================================

function FilteredList() {
    const products = [
        { id: 1, name: 'Laptop', category: 'Electronics', price: 999 },
        { id: 2, name: 'Shirt', category: 'Clothing', price: 29 },
        { id: 3, name: 'Phone', category: 'Electronics', price: 699 },
        { id: 4, name: 'Pants', category: 'Clothing', price: 49 },
        { id: 5, name: 'Tablet', category: 'Electronics', price: 399 },
    ];

    const [filter, setFilter] = useState('all');

    const filteredProducts =
        filter === 'all'
            ? products
            : products.filter((p) => p.category === filter);

    return (
        <div>
            <div>
                <button onClick={() => setFilter('all')}>All</button>
                <button onClick={() => setFilter('Electronics')}>Electronics</button>
                <button onClick={() => setFilter('Clothing')}>Clothing</button>
            </div>
            <ul>
                {filteredProducts.map((product) => (
                    <li key={product.id}>
                        {product.name} — ${product.price} ({product.category})
                    </li>
                ))}
            </ul>
            <p>Showing {filteredProducts.length} of {products.length} products</p>
        </div>
    );
}

// ============================================================
// SORTING LISTS
// ============================================================

function SortableList() {
    const [sortBy, setSortBy] = useState('name');
    const [sortOrder, setSortOrder] = useState('asc');

    const users = [
        { id: 1, name: 'Charlie', age: 30 },
        { id: 2, name: 'Alice', age: 25 },
        { id: 3, name: 'Bob', age: 35 },
        { id: 4, name: 'Diana', age: 28 },
    ];

    // IMPORTANT: [...users] creates a copy because .sort() mutates!
    const sortedUsers = [...users].sort((a, b) => {
        let comparison = 0;
        if (sortBy === 'name') {
            comparison = a.name.localeCompare(b.name);
        } else if (sortBy === 'age') {
            comparison = a.age - b.age;
        }
        return sortOrder === 'asc' ? comparison : -comparison;
    });

    return (
        <div>
            <div>
                Sort by:
                <button onClick={() => setSortBy('name')}>Name</button>
                <button onClick={() => setSortBy('age')}>Age</button>
                <button onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}>
                    {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
                </button>
            </div>
            <ul>
                {sortedUsers.map((user) => (
                    <li key={user.id}>{user.name} (Age: {user.age})</li>
                ))}
            </ul>
        </div>
    );
}

// ============================================================
// NESTED LISTS
// ============================================================

function NestedList() {
    const categories = [
        {
            id: 'cat1',
            name: 'Fruits',
            items: [
                { id: 'f1', name: 'Apple' },
                { id: 'f2', name: 'Banana' },
                { id: 'f3', name: 'Cherry' },
            ],
        },
        {
            id: 'cat2',
            name: 'Vegetables',
            items: [
                { id: 'v1', name: 'Carrot' },
                { id: 'v2', name: 'Broccoli' },
            ],
        },
    ];

    return (
        <div>
            {categories.map((category) => (
                <div key={category.id}>
                    <h3>{category.name}</h3>
                    <ul>
                        {category.items.map((item) => (
                            <li key={item.id}>{item.name}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}

// ============================================================
// LIST WITH CRUD OPERATIONS
// ============================================================

function CRUDList() {
    const [items, setItems] = useState([
        { id: 1, text: 'Learn React', done: false },
        { id: 2, text: 'Build a project', done: false },
    ]);
    const [input, setInput] = useState('');
    const [editId, setEditId] = useState(null);
    const [editText, setEditText] = useState('');

    // CREATE
    const addItem = () => {
        if (!input.trim()) return;
        setItems([...items, { id: Date.now(), text: input, done: false }]);
        setInput('');
    };

    // UPDATE (toggle done)
    const toggleItem = (id) => {
        setItems(items.map((item) =>
            item.id === id ? { ...item, done: !item.done } : item
        ));
    };

    // UPDATE (edit text)
    const startEdit = (item) => {
        setEditId(item.id);
        setEditText(item.text);
    };

    const saveEdit = () => {
        setItems(items.map((item) =>
            item.id === editId ? { ...item, text: editText } : item
        ));
        setEditId(null);
        setEditText('');
    };

    // DELETE
    const deleteItem = (id) => {
        setItems(items.filter((item) => item.id !== id));
    };

    return (
        <div>
            <div>
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addItem()}
                    placeholder="New item"
                />
                <button onClick={addItem}>Add</button>
            </div>

            <ul>
                {items.map((item) => (
                    <li key={item.id}>
                        {editId === item.id ? (
                            <>
                                <input value={editText} onChange={(e) => setEditText(e.target.value)} />
                                <button onClick={saveEdit}>Save</button>
                            </>
                        ) : (
                            <>
                                <span
                                    style={{ textDecoration: item.done ? 'line-through' : 'none', cursor: 'pointer' }}
                                    onClick={() => toggleItem(item.id)}
                                >
                                    {item.text}
                                </span>
                                <button onClick={() => startEdit(item)}>Edit</button>
                                <button onClick={() => deleteItem(item.id)}>Delete</button>
                            </>
                        )}
                    </li>
                ))}
            </ul>

            <p>{items.filter((i) => i.done).length} of {items.length} done</p>
        </div>
    );
}

// ============================================================
// HANDLING EMPTY LISTS
// ============================================================

function EmptyListHandling({ items }) {
    if (items.length === 0) {
        return (
            <div className="empty-state">
                <p>🫡 No items yet</p>
                <p>Add your first item to get started!</p>
            </div>
        );
    }

    return (
        <ul>
            {items.map((item) => (
                <li key={item.id}>{item.name}</li>
            ))}
        </ul>
    );
}

// ============================================================
// EXTRACTING LIST ITEMS INTO COMPONENTS
// ============================================================
// For complex list items, extract them into their own component.

function ProductCard({ product, onDelete }) {
    return (
        <div className="product-card" style={{ border: '1px solid #ccc', padding: 10, margin: 5 }}>
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button onClick={() => onDelete(product.id)}>Remove</button>
        </div>
    );
}

function ProductList() {
    const [products, setProducts] = useState([
        { id: 1, name: 'Laptop', price: 999 },
        { id: 2, name: 'Phone', price: 699 },
        { id: 3, name: 'Tablet', price: 399 },
    ]);

    const handleDelete = (id) => {
        setProducts(products.filter((p) => p.id !== id));
    };

    return (
        <div>
            {products.map((product) => (
                <ProductCard key={product.id} product={product} onDelete={handleDelete} />
                // Note: key is on the component in the parent,
                // NOT inside ProductCard. key is NOT received as a prop.
            ))}
        </div>
    );
}

// ============================================================
// SUMMARY
// ============================================================
//
//  Concept              | Key Takeaway
//  ─────────────────────|──────────────────────────────────────
//  .map()               | Transform array → JSX elements
//  key prop             | Unique, stable identifier for each item
//  ✅ Good keys          | Database IDs, UUIDs, unique data fields
//  ❌ Bad keys           | index (most cases), Math.random()
//  index key ok when    | Static, unfiltered, unsorted lists only
//  filter/sort          | Always create new arrays (don't mutate)
//  Empty lists          | Show a fallback/empty state UI
//  Extract components   | Complex list items → separate components
//
// ============================================================

export {
    SimpleList,
    UserList,
    GoodKeys,
    GeneratingIds,
    FilteredList,
    SortableList,
    NestedList,
    CRUDList,
    EmptyListHandling,
    ProductCard,
    ProductList,
};
