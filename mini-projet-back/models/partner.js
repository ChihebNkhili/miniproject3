const mongoose = require("mongoose");

const partnerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    logoUrl: { type: String, required: true },
    website: { type: String, default: "" },
    contactEmail: { type: String, default: "" },
    industry: { type: String, default: "General" }, // e.g., Tech, Education, NGO
    type: { type: String, enum: ["Strategic", "Media", "Sponsor"], default: "Strategic" },
    socialLinks: {
      linkedin: { type: String, default: "" },
      twitter: { type: String, default: "" },
      facebook: { type: String, default: "" },
    },
    featured: { type: Boolean, default: false }, // for highlighting in UI
    bannerUrl: { type: String, default: "" }, // optional banner image for popup or hero section
  },
  { timestamps: true }
);

module.exports = mongoose.model("Partner", partnerSchema);
