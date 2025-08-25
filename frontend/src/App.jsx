import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CreateHotel from "./components/CreateHotel";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import About from "./components/About";
import HotelPage from "./components/HotelPage";

// Admin pages
import AppAdmin from "./admin/AppAdmin";
import Hotels from "./admin/Hotels";
import Dashboard from "./admin/Dashboard";
import Bookings from "./admin/Bookings";
import Users from "./admin/Users";
import Subscribers from "./admin/Subscribers";
// import HotelsList from "./components/HotelList";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const location = useLocation();

  // Hide Navbar on login, signup, and admin pages
  const hideNavbar = ["/login", "/signup"].includes(location.pathname) || location.pathname.includes("admin");

  return (
    <>
      {!hideNavbar && <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />}

      <div className="min-h-[70vh]">
        <Routes>
          {/* Public Routes */}
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/" element={<Home />} />
          <Route path="/hotels" element={<HotelPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/create" element={<CreateHotel />} />
          {/* <Route path="/edit" element={<HotelsList />} /> */}


          {/* Admin Layout */}
          <Route path="/admin" element={<AppAdmin />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="hotels" element={<Hotels />} />
            <Route path="bookings" element={<Bookings />} />
            <Route path="users" element={<Users />} />
            <Route path="subscribers" element={<Subscribers />} />
          </Route>
        </Routes>
      </div>
    </>
  );
};

export default App;
