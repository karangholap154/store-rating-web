import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import { sequelize } from "./models/index.js";

const PORT = process.env.PORT || 4000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully");

    // Sync models with DB (creates tables if they don't exist)
    await sequelize.sync({ alter: true });
    console.log("✅ All models synchronized");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Database connection failed:", error);
  }
}


startServer();
