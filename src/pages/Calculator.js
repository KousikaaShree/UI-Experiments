import React, { useState } from "react";

export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setInput("");
    } else if (value === "=") {
      try {
        // eslint-disable-next-line no-eval
        setInput(eval(input).toString());
      } catch {
        setInput("Error");
      }
    } else {
      setInput(input + value);
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
    "C"
  ];

  return (
    <div style={styles.container}>
      <h2 style={{ textAlign: "center" }}>Calculator</h2>
      <div style={styles.calculator}>
        <input
          type="text"
          value={input}
          readOnly
          style={styles.display}
        />
        <div style={styles.buttons}>
          {buttons.map((btn, index) => (
            <button
              key={index}
              style={{
                ...styles.button,
                backgroundColor: btn === "C" ? "#f44336" : "#333",
                color: "#fff"
              }}
              onClick={() => handleClick(btn)}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    marginTop: "30px"
  },
  calculator: {
    width: "250px",
    border: "2px solid #333",
    borderRadius: "10px",
    padding: "15px",
    backgroundColor: "#f9f9f9",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.2)"
  },
  display: {
    width: "100%",
    height: "50px",
    fontSize: "20px",
    marginBottom: "10px",
    textAlign: "right",
    padding: "5px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  },
  buttons: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "10px"
  },
  button: {
    height: "50px",
    fontSize: "18px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    transition: "0.2s"
  }
};
