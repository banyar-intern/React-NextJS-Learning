import React from "react";
import { Outlet, Link } from "react-router";

export default function MainLayout() {
  return (
    <div>
      <nav>
        <Link to="/concerts">Concerts</Link>
      </nav>
      <Outlet />
    </div>
  );
}
