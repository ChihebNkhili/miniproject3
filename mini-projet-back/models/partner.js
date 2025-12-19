const mongoose = require("mongoose");

const partnerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    logoUrl: { type: String, required: true },
    website: { type: String, default: "" },
    contactEmail: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Partner", partnerSchema);

