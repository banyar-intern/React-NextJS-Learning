"use client"

import React from "react";
import { useState } from "react";
export default function SearchBar() {
  const [text, setText] = useState("");
  return (
    <input
      className="border p-2"
      placeholder="Search posts..."
      value={text}
      onChange={(e) => setText(e.target.value)}
    />
  );
}
