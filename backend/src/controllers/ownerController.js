import { Store } from "../models/store.js";
import { Rating } from "../models/rating.js";
import { User } from "../models/user.js";

// -------- OWNER DASHBOARD --------
export const getOwnerDashboard = async (req, res) => {
  try {
    const ownerId = req.user.id;

    // Find all stores owned by this user
    const stores = await Store.findAll({
      where: { ownerId },
      include: [
        {
          model: Rating,
          include: [{ model: User, attributes: ["name", "email"] }],
        },
      ],
    });

    if (!stores.length) {
      return res.status(404).json({ message: "No stores found for this owner" });
    }

    // Build dashboard data
    const dashboardData = stores.map((store) => {
      const ratings = store.Ratings.map((r) => r.rating);
      const avgRating =
        ratings.length > 0
          ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1)
          : 0;

      const users = store.Ratings.map((r) => ({
        userName: r.User.name,
        userEmail: r.User.email,
        rating: r.rating,
      }));

      return {
        storeId: store.id,
        storeName: store.name,
        averageRating: avgRating,
        totalRatings: ratings.length,
        users,
      };
    });

    res.status(200).json({ dashboardData });
  } catch (err) {
    console.error("Owner Dashboard Error:", err);
    res.status(500).json({ message: "Server error fetching owner dashboard" });
  }
};
