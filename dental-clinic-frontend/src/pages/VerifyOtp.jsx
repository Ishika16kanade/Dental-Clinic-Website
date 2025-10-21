import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function VerifyOtp() {
  const [otp, setOtp] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();
  const email = localStorage.getItem("registerEmail");

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/users/verify-otp", { email, otp });
      setMsg(res.data.message);

      // Optionally store user info
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/book-appointment");
    } catch (err) {
      setMsg(err.response?.data?.message || "OTP verification failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-blue-50">
      <form onSubmit={handleVerify} className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">Verify OTP</h2>
        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
          className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-300 outline-none mb-4"
        />
        <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
          Verify OTP
        </button>
        {msg && <p className="text-center text-red-600 mt-4">{msg}</p>}
      </form>
    </div>
  );
}
