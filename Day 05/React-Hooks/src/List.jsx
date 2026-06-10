import React from "react";
import { useContext } from "react";
import { Context } from "./Context";
export default function List() {
  const {
    lists,
    setLists,
    setEditList,
    setInputValue,
    editList,
    setIsEditMode,
  } = useContext(Context);
  const deleteItem = (id) => {
    setLists(lists.filter((list) => list.id !== id));
  };
  const editItem = (list) => {
    setIsEditMode(true);
    setEditList(list.id);
    setInputValue(list.item);
  };
  return (
    <div>
      <ul>
        {lists.map((list) => (
          <li key={list.id}>
            {list.item}|{" "}
            <button onClick={() => deleteItem(list.id)}>Delete</button>
            <button onClick={() => editItem(list)}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
