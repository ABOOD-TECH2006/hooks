import { useState, useEffect } from "react";

function Effect() {
  const [resource, setResource] = useState("posts");

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/${resource}`)
      .then((response) => response.json())
      .then((json) => console.log(json));
  }, [resource]);

  // Inline style objects
  const containerStyle = {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "20px",
    textAlign: "center",
    border: "2px solid #3498db",
    borderRadius: "12px",
    backgroundColor: "#f0f8ff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
  };

  const buttonStyle = {
    padding: "10px 20px",
    margin: "10px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "#3498db",
    color: "#fff",
    fontWeight: "bold",
    transition: "0.3s",
  };

  const buttonHoverStyle = {
    backgroundColor: "#2980b9",
  };

  const titleStyle = {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#2c3e50",
    marginTop: "20px",
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Current Resource: {resource}</h1>
      <div>
        <button style={buttonStyle} onClick={() => setResource("posts")}>
          Posts
        </button>
        <button style={buttonStyle} onClick={() => setResource("users")}>
          Users
        </button>
        <button style={buttonStyle} onClick={() => setResource("comments")}>
          Comments
        </button>
      </div>
    </div>
  );
}

export default Effect;
