const Customer = require("../models/customerModel");
const Address = require("../models/addressModel");
const logger = require("../utils/logger");

// Create Customer
exports.createCustomer = async (req, res, next) => {
  try {
    const { first_name, last_name, phone, email } = req.body;
    if (!first_name || !last_name || !phone) {
      return res.status(400).json({ message: "First name, last name & phone are required" });
    }
    const customer = await Customer.create({ first_name, last_name, phone, email });
    logger.info(`Customer created: ${customer.id}`);
    res.status(201).json(customer);
  } catch (err) {
    next(err);
  }
};

// Get All Customers
exports.getCustomers = async (req, res, next) => {
  try {
    const customers = await Customer.findAll({ include: Address });
    res.json(customers);
  } catch (err) {
    next(err);
  }
};

// Get Customer by ID
exports.getCustomerById = async (req, res, next) => {
  try {
    const customer = await Customer.findByPk(req.params.id, { include: Address });
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.json(customer);
  } catch (err) {
    next(err);
  }
};

// Update Customer
exports.updateCustomer = async (req, res, next) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    await customer.update(req.body);
    logger.info(`Customer updated: ${customer.id}`);
    res.json({ message: "Customer updated successfully", customer });
  } catch (err) {
    next(err);
  }
};

// Delete Customer
exports.deleteCustomer = async (req, res, next) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    await customer.destroy();
    logger.info(`Customer deleted: ${customer.id}`);
    res.json({ message: "Customer deleted successfully" });
  } catch (err) {
    next(err);
  }
};
