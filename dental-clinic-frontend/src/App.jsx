import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../src/component/Navbar";
import Footer from "../src/component/Footer";
import ProtectedRoute from "../src/component/ProtectedRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import ContactUs from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyOtp from "./pages/VerifyOtp"
import BookAppointment from "./pages/Appointment";
import Feedback from "./pages/Feedback";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/book-appointment" element={
          <ProtectedRoute><BookAppointment /></ProtectedRoute>
        } />
        <Route path="/feedback" element={
          <ProtectedRoute><Feedback /></ProtectedRoute>
        } />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
