import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ConcertsHome from "./pages/concerts/ConcertsHome";
import ConcertsDetails from "./pages/concerts/ConcertsDetails";
import BookTickets from "./pages/concerts/BookTickets";
import DashboardHome from "./pages/dashboard/DashboardHome";
import User from "./pages/dashboard/User";
import Booking from "./pages/dashboard/booking";
import App from "./App";
import DashboardLayout from "./layouts/DashboardLayout";
import Favorites from "./pages/dashboard/Favorites";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>    
      <Routes>
        <Route path="home" element={<App />}/>
        <Route path="concerts" element={<MainLayout />}>
          <Route index element={<ConcertsHome />} />
          <Route path=":id" element={<ConcertsDetails />} />
          <Route path=":id/book" element={<BookTickets />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        <Route path="dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="user" element={<User />} />
          <Route path="booking" element={<Booking />} />
          <Route path="favorite" element={<Favorites />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
