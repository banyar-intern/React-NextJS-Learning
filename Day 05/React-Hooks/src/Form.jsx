import React from "react";
import { useContext } from "react";
import { Context } from "./Context";
export default function Form() {
  const { inputValue, setInputValue, lists, setLists, isEditMode, editList } =
    useContext(Context);

  const submitHandler = (e) => {
    e.preventDefault();
    setLists([...lists, { id: Math.random().toString(), item: inputValue }]);
    setInputValue("");
  };
  const updateHandler = (e) => {
    e.preventDefault();
    setLists(
      lists.map((list) => {
        if (list.id === editList) {
          return { ...list, item: inputValue };
        }
        return list;
      }),
    );
    setInputValue("");
  };
  return (
    <div>
      {isEditMode ? (
        <form onSubmit={updateHandler}>
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            type="text"
          />
          <button type="submit">Update</button>
        </form>
      ) : (
        <form onSubmit={submitHandler}>
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            type="text"
          />
          <button type="submit">Submit</button>
        </form>
      )}
    </div>
  );
}
