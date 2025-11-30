import React, { useMemo, useState } from "react";

/*
  🔹 useMemo Hook:
    - Purpose: Optimize performance by memoizing expensive calculations.
    - How it works:
        1. Provide a function that computes a value.
        2. Provide dependency array: [deps].
        3. React will recompute the value only if dependencies change.
    - Use case: Heavy computations, filtering large datasets, derived state.
*/

export default function UseMemoExample() {
  const [number, setNumber] = useState(1);

  // Step 1: Heavy computation
  const heavyCalculation = (num) => {
    console.log("Running heavy calculation...");
    for (let i = 0; i < 1000000000; i++) {} // simulate heavy task
    return num * 2;
  };

  // Step 2: Memoize result to avoid recalculating on every render
  const memoizedValue = useMemo(() => heavyCalculation(number), [number]);

  return (
    <div
      style={{
        border: "2px solid #2ecc71",
        padding: "20px",
        margin: "20px 0",
        borderRadius: "10px",
      }}
    >
      <h2>useMemo Example</h2>
      <p>Result: {memoizedValue}</p>
      <button
        style={{ padding: "5px 10px", cursor: "pointer" }}
        onClick={() => setNumber(number + 1)}
      >
        Increase
      </button>
    </div>
  );
}
