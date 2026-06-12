import "./App.css";
import List from "./components/List";
import Item from "./components/Item";
import Greeting from "./components/Greeting";
import { useContext, useState } from "react";
import Form from "./components/form";
import { email, z } from "zod";
import SearchForm from "./components/SearchForm";
import { useFormStatus } from "react-dom";
import { submitForm } from "./assets/js/actions";
import ThreadForm from "./components/ThreadForm";
import LoginForm from "./components/LoginForm";
import SignupForm from "./components/SignupForm";
import { useApp } from "./ThemedApp";

function App() {
  const { mode } = useApp();
  const userSchema = z.object({
    firstName: z.string().min(3, "User name too short").nullable(),
    email: z.string().email(),
    profileUrl: z.string().url(),
    age: z.number().min(2),
    friends: z.array(z.string()).max(3),
    settings: z.object({
      isSubscribed: z.boolean(),
      quantity: z.number(),
    }),
  });

  const user = {
    firstName: "Tun Tun",
    email: "contact@gmail.com",
    profileUrl: "https://google.com",
    age: 2,
    friends: ["friend 1", "friend 2", "friend 3"],
    settings: {
      isSubscribed: true,
      quantity: 1,
    },
  };
  console.log(userSchema.safeParse(user));
  const [data, setData] = useState([
    { id: 1, content: "Hello, World", name: "Alice" },
    { id: 2, content: "React is fun.", name: "Bob" },
    { id: 3, content: "Yay, interesting", name: "Chris" },
  ]);

  const [showForm, setShowForm] = useState(false);

  const remove = (id) => {
    setData(data.filter((item) => item.id !== id));
  };

  const isLoggedIn = true;
  const isAdmin = false;
  const hasMessage = true;
  const items = ["Apple", "Banana", "", "Cherry"];
  let dashboard;

  if (isAdmin) {
    dashboard = <h4>Admin Dashboard</h4>;
  } else {
    dashboard = <h4>User Dashboard</h4>;
  }

  const add = (content, name) => {
    const id = data[data.length - 1].id + 1;
    setData([...data, { id, content, name }]);
  };
  const Submit = () => {
    const { pending } = useFormStatus();
    return (
      <button type="submit" disabled={pending}>
        {pending ? "Submitting..." : "Submit"}
      </button>
    );
  };
  const FormLoading = ({ action }) => {
    return (
      <form action={action}>
        <Submit />
      </form>
    );
  };
  const [messages, setMessages] = useState([
    { text: "Hello there!", sending: false, key: 1 },
  ]);
  async function sendMessage(formData) {
    const sendMessage = await submitForm(formData.get("message"));
    setMessages((messages) => [...messages, { text: sendMessage }]);
  }

  return (
    <div
      style={{
        minHeight: 1500,
        background: mode === "dark" ? "black" : "white",
        color: mode === "dark" ? "white" : "black",
        paddingTop: 20,
      }}
    >
      <div style={{ maxWidth: 600, margin: "20px auto" }}>
        <h1
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          Foodie
          <div>
            <button
              onClick={() => setShowForm(!showForm)}
              style={{
                width: 32,
                height: 32,
                borderRadius: 50,
                border: "0 none",
                background: showForm ? "#dc3545" : "#0d6efd",
                color: "#ffffff",
              }}
            >
              {showForm ? "x" : "+"}
            </button>
            <button
              onClick={() => {
                setMode(mode === "dark" ? "light" : "dark");
              }}
              style={{
                marginLeft: 8,
                padding: "0 20px",
                height: 32,
                borderRadius: 32,
                border: "0 none",
                background: mode === "dark" ? "#333" : "#ddd",
                color: mode === "dark" ? "white" : "black",
              }}
            >
              {mode === "dark" ? "Light" : "Dark"}
            </button>
          </div>
        </h1>
        {showForm && <Form add={add} />}
        <List>
          {data.map((item) => (
            <Item key={item.id} item={item} remove={remove} />
          ))}
        </List>
        {hasMessage && <p>You have new message!</p>}
      </div>
      <div style={{ fontFamily: "Arial", padding: "20px" }}>
        <h1>React Coditional Rendering</h1>
        <section>
          <h3>if statement</h3>
          <Greeting isLoggedIn={isLoggedIn} />
        </section>
        <section>
          <h3>Tenary Operator</h3>
          {isLoggedIn ? <p>Welcome back!</p> : <p>Please sign in</p>}
        </section>
        <section>
          <h3>Conditional with Variable</h3>
          {dashboard}
        </section>
        <section>
          <h3>Conditional Rendering in Lists</h3>
          <ul>
            {items
              .filter((item) => item)
              .map((item, index) => (
                <li key={index}>{item}</li>
              ))}
          </ul>
        </section>
      </div>
      <div>
        <SearchForm action={submitForm} />
        <br />
        <FormLoading action={submitForm} />
        <ThreadForm messages={messages} sendMessage={sendMessage} />
      </div>
      <div>
        <LoginForm />
        <SignupForm />
      </div>
    </div>
  );
}

export default App;
