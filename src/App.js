import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Header from "./components/common/header/Header";
import Footer from "./components/common/footer/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Events from "./pages/Events";
import Payment from "./pages/Payment";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import "./App.css";
import SocietyList from "./pages/SocietyList";
import AddSociety from "./pages/AddSociety";

function App() {
  return (
    <Router>
      {/* Common Header */}
      <Header />

      {/* Page Content */}
      <main style={{ minHeight: "80vh" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/society-list" element={<SocietyList />} />
          <Route path="/add-society" element={<AddSociety />} />
        </Routes>
      </main>

      {/* Common Footer */}
      <Footer />
    </Router>
  );
}

export default App;
