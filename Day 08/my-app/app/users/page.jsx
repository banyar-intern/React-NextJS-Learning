import React from "react";
import UserTable from "./UserTable";

export default function Users() {
  return (
    <div>
      <h1>Users</h1>
      <UserTable />
      <button className="btn btn-primary">Click Me</button>
    </div>
  );
}
