import Feedback from "../models/Feedback.js";

export const addFeedback = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const feedback = new Feedback({ user: req.user._id, rating, comment });
    await feedback.save();
    res.status(201).json({ message: "Thank you for your feedback!" });
  } catch (error) {
    res.status(500).json({ error: "Failed to submit feedback" });
  }
};

export const getAllFeedback = async (req, res) => {
  const feedbacks = await Feedback.find().populate("user", "name email");
  res.json(feedbacks);
};
