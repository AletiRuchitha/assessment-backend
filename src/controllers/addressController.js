const Address = require("../models/addressModel");

// Add Address
exports.addAddress = async (req, res, next) => {
  try {
    const { customer_id, address, city, state, pincode } = req.body;
    if (!customer_id || !address || !city || !state || !pincode) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const newAddress = await Address.create({ customer_id, address, city, state, pincode });
    res.status(201).json(newAddress);
  } catch (err) {
    next(err);
  }
};

