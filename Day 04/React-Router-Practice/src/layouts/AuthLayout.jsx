import React from "react";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <div>
      <h1>Auth Page</h1>
      <Outlet />
    </div>
  );
}
