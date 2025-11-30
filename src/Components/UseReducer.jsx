import React, { useReducer } from "react";

/*
  🔹 useReducer Hook:
    - Purpose: Manage complex state logic more predictably than useState.
    - How it works:
        1. Define initial state object.
        2. Define reducer function that takes (state, action) and returns new state.
        3. Call useReducer(reducer, initialState) → returns [state, dispatch].
        4. Use dispatch({ type: "action" }) to update the state.
    - Use case: Counters, complex forms, multi-step state updates, toggle systems.
*/

export default function UseReducerExample() {
  // Step 1: Define initial state
  const initialState = { count: 0 };

  // Step 2: Reducer function handles actions
  function reducer(state, action) {
    switch (action.type) {
      case "increment":
        return { count: state.count + 1 }; // Increase count
      case "decrement":
        return { count: state.count - 1 }; // Decrease count
      default:
        return state; // Default: return current state
    }
  }

  // Step 3: useReducer returns state + dispatch function
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div
      style={{
        border: "2px solid #e67e22",
        padding: "20px",
        margin: "20px 0",
        borderRadius: "10px",
      }}
    >
      <h2>useReducer Example</h2>
      <p>Count: {state.count}</p>

      {/* Step 4: Dispatch actions */}
      <button
        style={{ padding: "5px 10px", marginRight: "10px", cursor: "pointer" }}
        onClick={() => dispatch({ type: "increment" })}
      >
        +
      </button>
      <button
        style={{ padding: "5px 10px", cursor: "pointer" }}
        onClick={() => dispatch({ type: "decrement" })}
      >
        -
      </button>
    </div>
  );
}
