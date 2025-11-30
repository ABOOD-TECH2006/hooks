import React, { useCallback, useState } from "react";

/*
  🔹 useCallback Hook:
    - Purpose: Memoize functions so they are not recreated on every render.
    - How it works:
        1. Wrap the function in useCallback(fn, [deps]).
        2. The function reference stays the same unless dependencies change.
    - Use case: Pass callback functions to child components without re-rendering them unnecessarily.
*/

export default function UseCallbackExample() {
  const [count, setCount] = useState(0);

  // Step 1: Memoize the increment function
  const handleIncrement = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []); // empty dependency → function never changes

  return (
    <div
      style={{
        border: "2px solid #9b59b6",
        padding: "20px",
        margin: "20px 0",
        borderRadius: "10px",
      }}
    >
      <h2>useCallback Example</h2>
      <p>Count: {count}</p>
      <button
        style={{ padding: "5px 10px", cursor: "pointer" }}
        onClick={handleIncrement}
      >
        Increase
      </button>
    </div>
  );
}
