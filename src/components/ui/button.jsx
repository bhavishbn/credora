import React from "react";

export function Button({ children, className = "", size = "default", ...props }) {
  return (
    <button
      className={`ui-button ui-button-${size}${className ? ` ${className}` : ""}`}
      {...props}
    >
      {children}
    </button>
  );
}
