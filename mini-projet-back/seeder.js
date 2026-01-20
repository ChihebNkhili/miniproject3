require("dotenv").config();
const mongoose = require("mongoose");
const Pole = require("./models/pole");

const MONGO_URI = process.env.DATABASECLOUD || "mongodb://127.0.0.1:27017/uniclub";

const poles = [
  {
    name: "Innovation & Technology",
    description: "Focuses on tech projects, coding events, and innovation challenges.",
    active: true,
  },
  {
    name: "Community & Outreach",
    description: "Handles social events, volunteering, and community engagement.",
    active: true,
  },
  {
    name: "Arts & Culture",
    description: "Manages cultural programs, exhibitions, and creative projects.",
    active: true,
  },
  {
    name: "Education & Workshops",
    description: "Organizes educational events, workshops, and training sessions.",
    active: true,
  },
  {
    name: "Finance & Logistics",
    description: "Responsible for budgeting, funds, and operational logistics.",
    active: true,
  },
];

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log("Connected to MongoDB");

    for (const p of poles) {
      const exists = await Pole.findOne({ name: p.name });
      if (!exists) {
        await Pole.create(p);
        console.log(`Inserted pole: ${p.name}`);
      } else {
        console.log(`Pole already exists: ${p.name}`);
      }
    }

    console.log("Seeding complete");
    mongoose.disconnect();
  })
  .catch(err => {
    console.error("Error seeding poles:", err);
    mongoose.disconnect();
  });
