import { Rating } from "../models/rating.js";

export const submitOrUpdateRating = async (req, res) => {
  try {
    const userId = req.user.id;
    const { storeId, rating } = req.body;

    if (!storeId || !rating)
      return res.status(400).json({ message: "Store ID and rating are required" });

    if (rating < 1 || rating > 5)
      return res.status(400).json({ message: "Rating must be between 1 and 5" });

    // Check if user already rated this store
    const existing = await Rating.findOne({ where: { userId, storeId } });

    if (existing) {
      existing.rating = rating;
      await existing.save();
      return res.json({ message: "Rating updated successfully", rating: existing });
    } else {
      const newRating = await Rating.create({ userId, storeId, rating });
      return res.status(201).json({ message: "Rating submitted successfully", rating: newRating });
    }
  } catch (err) {
    console.error("Submit/Update Rating Error:", err);
    res.status(500).json({ message: "Server error submitting rating" });
  }
};
