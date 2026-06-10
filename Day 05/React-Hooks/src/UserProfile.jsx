import React, { useContext, useReducer } from "react";
import { literal } from "zod";
import { UsersContext } from "./UsersContext";

export default function UserProfile() {
  const users = useContext(UsersContext);
  return (
    <div>
      <ul>
        {users.map((user, index) => (
          <li key={index}>
            I am {user.name} and I am a {user.occupation}!
          </li>
        ))}
      </ul>
    </div>
  );
}
