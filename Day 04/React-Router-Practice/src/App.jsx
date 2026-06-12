import { Outlet } from "react-router";
import { useEffect, useState } from "react";

function App() {
  const [count, setCount] = useState(0)
  const [product, setProduct] = useState("Egg")
  const increase = () => {
    setCount((prevValue) => prevValue + 1);
  }
  const decrease = () => {
    if(count === 0) {
      return
    }
    setCount(prevValue => prevValue - 1)
  }
  const inputHandel = (event) => {
    setProduct(event.target.value)
  }
  useEffect(() => {
    console.log("hii")
  },[])
  return (
    <>
      <h1>Home page</h1>
      <h1>Current {product}'s Count: {count}</h1>
      <button onClick={decrease}>Remove from cart</button>
      <button onClick={increase}>Add to cart</button>
      <input type="text" onChange={inputHandel} />
      <Outlet />
    </>
  );
}

export default App;
