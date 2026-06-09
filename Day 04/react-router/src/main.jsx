import { createRoot } from "react-dom/client";
import "./index.css";
import City from "./pages/City.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import App from "./App.jsx";
import ConcertsHome from "./pages/ConcertsHome.jsx";
import Trending from "./pages/Trending.jsx";
import Contact from "./pages/Contact.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ConcertsLayout from "./pages/layouts/ConcertsLayout.jsx";
import DashboardLayout from "./pages/layouts/DashboardLayout.jsx";
import User from "./pages/User.jsx";
import Setting from "./pages/Setting.jsx";
import AuthLayout from "./pages/layouts/AuthLayout.jsx";
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route element={<App />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      <Route path="concerts" element={<ConcertsLayout />}>
        <Route index element={<ConcertsHome />} />
        <Route path="trending" element={<Trending />} />
        <Route path=":city" element={<City />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>

      <Route path="dashboard" element={<DashboardLayout />}>
        <Route path="user" element={<User />} />
        <Route path="settings" element={<Setting />} />
      </Route>
    </Routes>
  </BrowserRouter>,
);
