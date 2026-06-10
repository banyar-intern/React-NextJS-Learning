import { createContext } from "react";

const users = [
  {
    name: "Harry Potter",
    occupation: "Wizard",
  },
  {
    name: "Kent Clark",
    occupation: "Super Hero",
  },
];
export const UsersContext = createContext(users);
