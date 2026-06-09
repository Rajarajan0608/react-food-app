import React, { useState } from "react";
import "./App.css";

export default function UseState() {
const [count, setCount] = useState(0);
const [darkMode, setDarkMode] = useState(false);

return (
<div className={darkMode ? "container dark" : "container"}>
  <div className="card">
    <h1>COUNTER AND THEME TOGGLE</h1>

    <h2 className="count">{count}</h2>

    <div className="button-group">
      <button onClick={() => setCount(count + 1)}> Increment </button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}> Reset</button>
    </div>

    <button
      className="theme-btn"onClick={() => setDarkMode(!darkMode)} >
      Switch to {darkMode ? "Light" : "Dark"} Mode
    </button>
    <p>
      <span>
        You are in
        {darkMode ? " Dark Mode" : " Light Mode"}
      </span>
      </p>
  </div>
</div>

);
}

