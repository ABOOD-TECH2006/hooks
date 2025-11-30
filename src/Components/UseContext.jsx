import React, { createContext, useContext, useState } from "react";

/*
  🔹 useContext Hook:
    - Purpose: Share state/data between components without passing props manually at every level.
    - How it works:
        1. Create a Context object with createContext().
        2. Wrap the components that need access with Context.Provider.
        3. Consume the context in any child component using useContext().
    - Use case: Global settings, themes, user authentication, language preferences, etc.
*/

const UserContext = createContext(); // Step 1: Create the Context

export default function UseContextExample() {
  // 🔹 Local state to store the user's name
  const [name, setName] = useState("Abdullah");

  // 🔹 Provider component wraps children to give them access to context
  const UserProvider = ({ children }) => (
    <UserContext.Provider value={{ name, setName }}>
      {children}
    </UserContext.Provider>
  );

  // 🔹 Child component that consumes the context using useContext
  const DisplayName = () => {
    // Step 3: Access values from the context
    const { name, setName } = useContext(UserContext);

    return (
      <div>
        <p>Name from Context: {name}</p>
        <button
          style={{ padding: "5px 10px", cursor: "pointer" }}
          onClick={() => setName("Mohammed")} // Update context value
        >
          Change Name
        </button>
      </div>
    );
  };

  return (
    <UserProvider>
      <div
        style={{
          border: "2px solid #3498db",
          padding: "20px",
          margin: "20px 0",
          borderRadius: "10px",
        }}
      >
        <h2>useContext Example</h2>
        <DisplayName />
      </div>
    </UserProvider>
  );
}
