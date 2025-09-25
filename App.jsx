import React, { useState } from "react";
import Counter from "./Counter";
import Controls from "./Controls";
import "./App.css";

export default function App() {
  // State: count and value
  const [count, setCount] = useState(0);
  const [value, setValue] = useState(1);

  // Handlers
  const add = () => setCount(count + Number(value));
  const subtract = () => setCount(count - Number(value));
  const reset = () => {
    setCount(0);
    setValue(1);
  };

  return (
    <div className="container">
      <h1>Add / Subtract App</h1>

      {/* Pass state as props to Counter */}
      <Counter count={count} />

      {/* Controlled input (state) */}
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <br />

      {/* Pass functions as props to Controls */}
      <Controls add={add} subtract={subtract} reset={reset} />
    </div>
  );
}
