import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

 
  const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // Validate email format
    if (!isValidEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Fake auth for demo
    if (email && password) {
      localStorage.setItem("user", email);
      navigate("/"); 
    }
  };

  const handleForgotPassword = () => {
    if (!email) {
      alert("Please enter your email first to reset password.");
      return;
    }

    
    if (!isValidEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    
    alert(`Password reset link sent to ${email}`);
  };

  return (
    <div className="flex justify-center items-center h-[80vh] bg-gray-50">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-2 border rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-2 border rounded"
          required
        />

        
        <p
          className="text-right text-blue-600 text-sm cursor-pointer hover:underline mb-4"
          onClick={handleForgotPassword}
        >
          Forgot Password?
        </p>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
        >
          Login
        </button>

        {/* Register link */}
        <p className="text-center mt-4 text-gray-600">
          Don't have an account?{" "}
          <span
            className="text-blue-600 cursor-pointer hover:underline"
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}
