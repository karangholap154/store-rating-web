import bcrypt from "bcrypt";
import { User } from "../models/user.js";
import { Store } from "../models/store.js";
import { Rating } from "../models/rating.js";

// -------- ADD USER --------
export const addUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: "Email already exists." });

    const password_hash = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name, email, address, password_hash, role });

    res.status(201).json({ message: "User added successfully", user: newUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while adding user" });
  }
};

// -------- ADD STORE --------
export const addStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Store name and email are required." });
    }

    const store = await Store.create({ name, email, address, ownerId });
    res.status(201).json({ message: "Store added successfully", store });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while adding store" });
  }
};

// -------- DASHBOARD --------
export const getDashboardStats = async (req, res) => {
  try {
    const usersCount = await User.count();
    const storesCount = await Store.count();
    const ratingsCount = await Rating.count();

    res.status(200).json({
      totalUsers: usersCount,
      totalStores: storesCount,
      totalRatings: ratingsCount,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while fetching dashboard data" });
  }
};


