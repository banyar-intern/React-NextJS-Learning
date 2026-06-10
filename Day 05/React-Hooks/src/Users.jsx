import React, { useContext } from "react";
import { UsersContext } from "./UsersContext";
import UserProfile from "./UserProfile";

export default function Users() {
  const users = useContext(UsersContext);
  return (
    <UsersContext value={users}>
      <UserProfile />
    </UsersContext>
  );
}
