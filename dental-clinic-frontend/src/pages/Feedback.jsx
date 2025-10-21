import { useState, useEffect } from "react";
import axios from "axios";
import { FaStar } from "react-icons/fa";

export default function Feedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [form, setForm] = useState({ name: "", rating: 0, comment: "" });
  const [hover, setHover] = useState(0);

  useEffect(() => {
    axios.get("http://localhost:5000/api/feedback").then((res) => setFeedbacks(res.data));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitFeedback = async (e) => {
    e.preventDefault();
    if (form.rating === 0) {
      alert("Please select a rating!");
      return;
    }
    await axios.post("http://localhost:5000/api/feedback", form);
    setForm({ name: "", rating: 0, comment: "" });
    const res = await axios.get("http://localhost:5000/api/feedback");
    setFeedbacks(res.data);
  };

  return (
    <div className="snap-start h-screen flex flex-col justify-center items-center bg-white p-6 relative">
      <h2 className="text-4xl font-bold text-blue-700 mb-6">Patient Feedback</h2>

      {/* Feedback Form */}
      <form onSubmit={submitFeedback} className="space-y-4 w-full max-w-md bg-white p-6 rounded-3xl shadow-2xl">
        <input
          name="name"
          placeholder="Your Name"
          onChange={handleChange}
          value={form.name}
          className="border p-3 w-full rounded-xl focus:ring-2 focus:ring-blue-300 outline-none"
        />

        {/* Star Rating */}
        <div className="flex space-x-2 text-yellow-400 mt-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <FaStar
              key={star}
              size={28}
              className={`cursor-pointer transition-transform duration-200 ${
                star <= (hover || form.rating) ? "scale-110" : ""
              }`}
              color={star <= (hover || form.rating) ? "#FACC15" : "#E5E7EB"}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setForm({ ...form, rating: star })}
            />
          ))}
        </div>

        <textarea
          name="comment"
          placeholder="Your Feedback"
          onChange={handleChange}
          value={form.comment}
          className="border p-3 w-full rounded-xl focus:ring-2 focus:ring-blue-300 outline-none"
        />

        <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
          Submit Feedback
        </button>
      </form>

      {/* Feedback Cards */}
      <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl mt-12">
        {feedbacks.map((f) => (
          <div key={f._id} className="bg-white rounded-3xl shadow-2xl p-6 flex flex-col">
            <h3 className="text-blue-700 font-bold text-lg">{f.name}</h3>
            <div className="flex mt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  size={20}
                  color={star <= f.rating ? "#FACC15" : "#E5E7EB"}
                />
              ))}
            </div>
            <p className="text-gray-600 mt-3">{f.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
