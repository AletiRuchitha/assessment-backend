const { DataTypes } = require("sequelize");
const { sequelize } = require("../db");
const Customer = require("./customerModel");

const Address = sequelize.define("Address", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  customer_id: { type: DataTypes.UUID, allowNull: false },
  address: { type: DataTypes.TEXT, allowNull: false },
  city: { type: DataTypes.STRING, allowNull: false },
  state: { type: DataTypes.STRING, allowNull: false },
  pincode: { type: DataTypes.STRING, allowNull: false },
}, {
  timestamps: true,
  tableName: "addresses",
});

// Relations
Customer.hasMany(Address, { foreignKey: "customer_id", onDelete: "CASCADE" });
Address.belongsTo(Customer, { foreignKey: "customer_id" });

module.exports = Address;
