import React from "react";

// Counter component receives "count" from props
export default function Counter({ count }) {
  return (
    <div className="value">
      Current Value: {count}
    </div>
  );
}
