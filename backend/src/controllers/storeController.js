import { Op } from "sequelize";
import { Store } from "../models/store.js";
import { Rating } from "../models/rating.js";

// -------- GET ALL STORES --------
export const getAllStores = async (req, res) => {
  try {
    const { search } = req.query;

    let condition = {};
    if (search) {
      condition = {
        [Op.or]: [
          { name: { [Op.iLike]: `%${search}%` } },
          { address: { [Op.iLike]: `%${search}%` } },
        ],
      };
    }

    const stores = await Store.findAll({
      where: condition,
      include: [{ model: Rating, attributes: ["rating"] }],
    });

    // Calculate average rating for each store
    const storeList = stores.map((store) => {
      const ratings = store.Ratings.map((r) => r.rating);
      const avgRating =
        ratings.length > 0
          ? ratings.reduce((a, b) => a + b, 0) / ratings.length
          : 0;

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        avgRating: avgRating.toFixed(1),
      };
    });

    res.json(storeList);
  } catch (err) {
    console.error("Get Stores Error:", err);
    res.status(500).json({ message: "Server error fetching stores" });
  }
};

// -------- STORE DETAILS + USER RATING --------
export const getStoreById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    const store = await Store.findByPk(id, {
      include: [{ model: Rating, attributes: ["userId", "rating"] }],
    });

    if (!store) return res.status(404).json({ message: "Store not found" });

    const ratings = store.Ratings.map((r) => r.rating);
    const avgRating =
      ratings.length > 0 ? ratings.reduce((a, b) => a + b, 0) / ratings.length : 0;

    const userRating = store.Ratings.find((r) => r.userId === userId)?.rating || null;

    res.json({
      id: store.id,
      name: store.name,
      email: store.email,
      address: store.address,
      avgRating: avgRating.toFixed(1),
      userRating,
    });
  } catch (err) {
    console.error("Get Store By ID Error:", err);
    res.status(500).json({ message: "Server error fetching store details" });
  }
};
