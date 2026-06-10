import React, { useState } from "react";
import { Context } from "./Context";
import Form from "./Form";
import List from "./List";
export default function Test() {
  const [inputValue, setInputValue] = useState("");
  const [lists, setLists] = useState([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editList, setEditList] = useState("");
  return (
    <Context.Provider
      value={{
        inputValue,
        setInputValue,
        lists,
        setLists,
        setIsEditMode,
        isEditMode,
        setEditList,
        editList,
      }}
    >
      <h3>Context Api</h3>
      <Form />
      <List />
    </Context.Provider>
  );
}
