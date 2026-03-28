// ============================================================
// 20 — STATE MANAGEMENT (Redux, Zustand, Jotai)
// ============================================================
// As apps grow, managing state across many components gets hard.
// State management libraries provide centralized, predictable
// ways to manage and share state.
// ============================================================

import React from 'react';
// In real code you'd import from the respective libraries

// ============================================================
// WHEN DO YOU NEED A STATE MANAGEMENT LIBRARY?
// ============================================================
//
// useState + useContext is enough when:
//   ✅ Small to medium app
//   ✅ State shared between a few components
//   ✅ Simple updates
//
// You need a library when:
//   ❌ Many components need the same state
//   ❌ Complex update logic (lots of actions/reducers)
//   ❌ Context re-renders too many consumers
//   ❌ You need devtools, middleware, persistence
//
// ============================================================

// ============================================================
// REDUX TOOLKIT (Most popular, full-featured)
// ============================================================
// npm install @reduxjs/toolkit react-redux

// --- Step 1: Create a Slice (state + reducers) ---
//
// import { createSlice } from '@reduxjs/toolkit';
//
// const counterSlice = createSlice({
//   name: 'counter',
//   initialState: { value: 0 },
//   reducers: {
//     increment: (state) => { state.value += 1; },
//     // Redux Toolkit uses Immer internally — you CAN
//     // "mutate" state directly (it creates a new copy)
//     decrement: (state) => { state.value -= 1; },
//     incrementByAmount: (state, action) => {
//       state.value += action.payload;
//     },
//   },
// });
//
// export const { increment, decrement, incrementByAmount } = counterSlice.actions;
// export default counterSlice.reducer;

// --- Step 2: Create the Store ---
//
// import { configureStore } from '@reduxjs/toolkit';
// import counterReducer from './counterSlice';
//
// const store = configureStore({
//   reducer: {
//     counter: counterReducer,
//   },
// });
//
// export default store;

// --- Step 3: Provide the Store ---
//
// import { Provider } from 'react-redux';
// import store from './store';
//
// function App() {
//   return (
//     <Provider store={store}>
//       <Counter />
//     </Provider>
//   );
// }

// --- Step 4: Use in Components ---
//
// import { useSelector, useDispatch } from 'react-redux';
// import { increment, decrement, incrementByAmount } from './counterSlice';
//
// function Counter() {
//   const count = useSelector((state) => state.counter.value);
//   const dispatch = useDispatch();
//
//   return (
//     <div>
//       <p>Count: {count}</p>
//       <button onClick={() => dispatch(increment())}>+1</button>
//       <button onClick={() => dispatch(decrement())}>-1</button>
//       <button onClick={() => dispatch(incrementByAmount(5))}>+5</button>
//     </div>
//   );
// }

// ============================================================
// ZUSTAND (Simple, lightweight alternative)
// ============================================================
// npm install zustand
// Zustand is much simpler than Redux — no boilerplate!

// --- Create a store ---
//
// import { create } from 'zustand';
//
// const useCounterStore = create((set) => ({
//   count: 0,
//   increment: () => set((state) => ({ count: state.count + 1 })),
//   decrement: () => set((state) => ({ count: state.count - 1 })),
//   reset: () => set({ count: 0 }),
// }));

// --- Use in any component (no Provider needed!) ---
//
// function Counter() {
//   const { count, increment, decrement, reset } = useCounterStore();
//   return (
//     <div>
//       <p>Count: {count}</p>
//       <button onClick={increment}>+1</button>
//       <button onClick={decrement}>-1</button>
//       <button onClick={reset}>Reset</button>
//     </div>
//   );
// }

// --- Zustand with async actions ---
//
// const useTodoStore = create((set) => ({
//   todos: [],
//   loading: false,
//   fetchTodos: async () => {
//     set({ loading: true });
//     const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
//     const todos = await res.json();
//     set({ todos, loading: false });
//   },
//   addTodo: (text) => set((state) => ({
//     todos: [...state.todos, { id: Date.now(), title: text, completed: false }],
//   })),
// }));

// ============================================================
// COMPARISON TABLE
// ============================================================
//
//  Feature        | Redux TK    | Zustand      | Context+useReducer
//  ───────────────|─────────────|──────────────|────────────────────
//  Boilerplate    | Medium      | Very Low     | Low
//  Bundle Size    | ~11KB       | ~1KB         | 0 (built-in)
//  DevTools       | ✅ Full     | ✅ Basic     | ❌
//  Middleware     | ✅          | ✅           | Manual
//  Async          | Thunk/Saga  | Built-in     | Manual
//  Provider       | Required    | Not needed   | Required
//  Learning Curve | Medium      | Easy         | Easy
//  Best For       | Large apps  | Small-Medium | Small apps
//
// RECOMMENDATIONS:
//   Small app → useState + Context
//   Medium app → Zustand
//   Large/enterprise → Redux Toolkit
//
// ============================================================

function StateMgmtNotes() {
    return (
        <div>
            <h1>State Management Notes</h1>
            <p>See comments above for Redux Toolkit and Zustand code examples.</p>
            <p>All examples use JSX — install the respective packages to run them.</p>
        </div>
    );
}

export { StateMgmtNotes };
