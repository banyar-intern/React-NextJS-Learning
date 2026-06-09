import React from "react";
import { Link } from "react-router";

export default function Navigation() {
  return (
    <div>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/concerts/Mandalay">Mandalay Concerts</Link>
    </div>
  );
}
