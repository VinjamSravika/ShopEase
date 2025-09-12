import React from "react";

export default function Button({ children, className = "", style = {}, variant = "default", size = "md", ...props }) {
  const baseStyles = {
    backgroundColor: variant === "default" ? "black" : "transparent",
    color: variant === "default" ? "white" : "black",
    border: variant === "default" ? "none" : "1px solid black",
    borderRadius: "0.5rem",
    padding: size === "sm" ? "0.25rem 0.5rem" : "0.5rem 1rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "background 0.2s",
  };

  const combinedStyles = { ...baseStyles, ...style };

  return (
    <button className={`inline-flex items-center justify-center ${className}`} style={combinedStyles} {...props}>
      {children}
    </button>
  );
}
