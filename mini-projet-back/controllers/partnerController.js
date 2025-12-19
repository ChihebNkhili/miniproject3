const Partner = require("../models/partner");

const listPartners = async (_req, res) => {
  const partners = await Partner.find().sort({ createdAt: -1 });
  res.json(partners);
};

const createPartner = async (req, res) => {
  const partner = await Partner.create(req.body);
  res.status(201).json(partner);
};

const updatePartner = async (req, res) => {
  const partner = await Partner.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!partner) {
    return res.status(404).json({ message: "Partner not found" });
  }
  res.json(partner);
};

const deletePartner = async (req, res) => {
  const partner = await Partner.findByIdAndDelete(req.params.id);
  if (!partner) {
    return res.status(404).json({ message: "Partner not found" });
  }
  res.json({ message: "Partner removed" });
};

module.exports = { listPartners, createPartner, updatePartner, deletePartner };

