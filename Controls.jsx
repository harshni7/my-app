import React from "react";

export default function Controls({ add, subtract, reset }) {
  return (
    <div>
      <button className="add" onClick={add}>Add</button>
      <button className="subtract" onClick={subtract}>Subtract</button>
      <button className="reset" onClick={reset}>Reset</button>
    </div>
  );
}
