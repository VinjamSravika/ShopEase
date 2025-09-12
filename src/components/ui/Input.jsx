import React from "react";

export default function Input({ className = "", ...props }) {
  const classes = `flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-black ${className}`;
  return <input className={classes} {...props} />;
}
