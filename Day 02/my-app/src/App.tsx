import List from "./components/List";
import Item from "./components/Item";
import { useState } from "react";
function App() {
  const [data, setData] = useState([
    {id: 1, content: "Hello, World", name: "Alice"},
    {id:2, content: "React is fun.", name: "Bob"},
    {id:3, content: "Yay, Intersting", name: "Chris"}
  ])
  const remove = id => {
        setData(data.filter(item => item.id != id));
    }
  return (
    <div style={{ maxWidth: 600, margin: "20px auto" }}>
      <h1>Yaycha</h1>
      <List>
        {data.map(item => <Item key={item.id} item={item} remove={remove} />)}
      </List>
    </div>
  );
}

export default App;
