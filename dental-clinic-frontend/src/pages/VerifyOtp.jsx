// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function VerifyOtp() {
//   const [otp, setOtp] = useState("");
//   const [msg, setMsg] = useState("");
//   const navigate = useNavigate();
//   const email = localStorage.getItem("registerEmail");

//    const handleVerify = async (e) => {
//     e.preventDefault();

//     if (!otp || otp.length !== 6) {
//       setMsg("Please enter a valid 6-digit OTP");
//       return;
//     }

//     try {
//       const response = await axios.post("http://localhost:5000/api/users/verify-otp", {
//         email,
//         otp: Number(otp.trim()),
//       });

//       setMsg(response.data.message);

//       // Optionally store user info
//       if (response.data.user) {
//         localStorage.setItem("user", JSON.stringify(response.data.user));
//       }

//       navigate("/book-appointment");
//     } catch (err) {
//       setMsg(err.response?.data?.message || "OTP verification failed");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-blue-50">
//       <form onSubmit={handleVerify} className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md">
//         <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">Verify OTP</h2>
//         <input
//           type="text"
//           placeholder="Enter OTP"
//           value={otp}
//           onChange={(e) => setOtp(e.target.value)}
//           required
//           className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-300 outline-none mb-4"
//         />
//         <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
//           Verify OTP
//         </button>
//         {msg && <p className="text-center text-red-600 mt-4">{msg}</p>}
//       </form>
//     </div>
//   );
// }




import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import otpImage from "../assets/otp5.avif"; // ✅ Ensure correct path

export default function VerifyOtp() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const email = localStorage.getItem("registerEmail");

  const handleVerify = async (e) => {
    e.preventDefault();

    if (!otp || otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/users/verify-otp", {
        email,
        otp: Number(otp.trim()),
      });

      toast.success(response.data.message || "OTP verified successfully! 🎉");

      if (response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user));
      }

      // Redirect after short delay
      setTimeout(() => navigate("/book-appointment"), 1500);
    } catch (err) {
      toast.error(err.response?.data?.message || "OTP verification failed");
    }
  };

  return (
    <section
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-blue-50 relative overflow-hidden font-['Poppins',sans-serif]"
    >
      {/* Background Image Section */}
      <div className="absolute inset-0 w-full h-full -z-10">
        <img
          src={otpImage}
          alt="OTP Verification"
          className="w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 to-blue-500/40"></div>
      </div>

      {/* OTP Verification Card */}
      <div className="bg-white bg-opacity-95 p-8 rounded-2xl shadow-2xl w-full max-w-md mx-4 md:mx-0">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4 text-center">
          Verify OTP
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Enter the 6-digit code sent to <span className="font-medium">{email}</span>
        </p>

        <form onSubmit={handleVerify} className="space-y-5">
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength="6"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-center text-lg tracking-widest"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium text-lg hover:bg-blue-700 transition-all"
          >
            Verify OTP
          </button>
        </form>

        <p className="text-gray-600 text-center mt-6 text-sm">
          Didn’t receive the code? <span className="text-blue-600 cursor-pointer hover:underline">Resend</span>
        </p>
      </div>

      {/* Toastify Container */}
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        pauseOnHover
        theme="colored"
      />
    </section>
  );
}
