const Partner = require("../models/partner");

// List all partners
const listPartners = async (_req, res) => {
  try {
    const partners = await Partner.find().sort({ createdAt: -1 });
    res.json(partners);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch partners" });
  }
};

// Create a new partner
const createPartner = async (req, res) => {
  try {
    const partner = await Partner.create(req.body);
    res.status(201).json(partner);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message || "Failed to create partner" });
  }
};

// Update an existing partner
const updatePartner = async (req, res) => {
  try {
    const partner = await Partner.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!partner) {
      return res.status(404).json({ message: "Partner not found" });
    }
    res.json(partner);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message || "Failed to update partner" });
  }
};

// Delete a partner
const deletePartner = async (req, res) => {
  try {
    const partner = await Partner.findByIdAndDelete(req.params.id);
    if (!partner) {
      return res.status(404).json({ message: "Partner not found" });
    }
    res.json({ message: "Partner removed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete partner" });
  }
};

module.exports = { listPartners, createPartner, updatePartner, deletePartner };
