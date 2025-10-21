import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold cursor-pointer" onClick={()=>navigate("/")}>SmileCare</h1>
      <ul className="flex space-x-4">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/gallery">Gallery</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        {user ? (
          <>
            <li><Link to="/book-appointment">Book Appointment</Link></li>
            <li><Link to="/feedback">Feedback</Link></li>
            <li><button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">Logout</button></li>
          </>
        ) : (
          <>
            <li><Link to="/login" className="bg-white text-blue-600 px-3 py-1 rounded">Login</Link></li>
            <li><Link to="/register" className="bg-white text-blue-600 px-3 py-1 rounded">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}
