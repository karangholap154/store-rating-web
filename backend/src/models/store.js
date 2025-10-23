import { DataTypes } from "sequelize";
import { sequelize } from "./index.js";
import { User } from "./user.js";

export const Store = sequelize.define("Store", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { isEmail: true },
  },
  address: {
    type: DataTypes.STRING(400),
  },
});

// Relationship: a store belongs to an owner (user)
Store.belongsTo(User, { as: "owner", foreignKey: "ownerId" });
User.hasMany(Store, { as: "stores", foreignKey: "ownerId" });
