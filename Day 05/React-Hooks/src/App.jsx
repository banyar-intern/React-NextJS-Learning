import { useEffect, useState, useReducer } from "react";
import Test from "./Test";
import Users from "./Users";
const url = "https://jsonplaceholder.typicode.com/users";
const intialValue = {
  count: 0,
};
const reducer = (state, action) => {
  if (action.type === "decrement") {
    return { ...state, count: state.count - action.payload };
  }
};
function App() {
  const [count, setCount] = useState(0);
  const [size, setSize] = useState(window.innerWidth);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const clickHandel = () => {
    setCount((prev) => prev + 1);
  };
  const checkSize = () => {
    setSize(window.innerWidth);
  };
  const getUsers = async () => {
    const response = await fetch(url);
    const users = await response.json();
    if (response.status > 300) {
      setIsError(true);
      setIsLoading(false);
    }

    setUsers(users);
    setIsLoading(false);
    console.log(users);
  };
  useEffect(() => {
    console.log("use effect is render");
    window.addEventListener("resize", checkSize);
    getUsers();
    return () => {
      window.removeEventListener("resize", checkSize);
    };
  }, []);
  console.log("component is render");
  if (isLoading) {
    return <h1>Loading...</h1>;
  }
  if (isError) {
    return <h1>Error</h1>;
  }
  return (
    <>
      <h1>{count}</h1>
      <button onClick={clickHandel}>+</button>
      <button onClick={() => dispatch({ type: "decrement", payload: 1 })}>
        -
      </button>
      <h2>{size} px</h2>
      <h3>Github Users</h3>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            Name: {user.name}, Email: {user.email}, Address: {user.address.city}
          </li>
        ))}
      </ul>
      <Test />
      <Users />
    </>
  );
}

export default App;