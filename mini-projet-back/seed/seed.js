/* eslint-disable no-console */
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const User = require("../models/user");
const Event = require("../models/event");
const ForumPost = require("../models/forumPost");
const Partner = require("../models/partner");
const Badge = require("../models/badge");

dotenv.config();

const seed = async () => {
  await connectDB();

  await Promise.all([
    User.deleteMany({}),
    Event.deleteMany({}),
    ForumPost.deleteMany({}),
    Partner.deleteMany({}),
    Badge.deleteMany({}),
  ]);

  const badges = await Badge.insertMany([
    {
      code: "PIONEER",
      label: "Pioneer",
      description: "Verified member",
      criteria: { minEvents: 0, minPosts: 0 },
    },
    {
      code: "EVENT_CHAMP",
      label: "Event Champion",
      description: "Attend 3 events",
      criteria: { minEvents: 3 },
    },
    {
      code: "FORUM_GURU",
      label: "Forum Guru",
      description: "Create 5 posts",
      criteria: { minPosts: 5 },
    },
  ]);

  const password = await bcrypt.hash("ClubStrong#2025", 10);

  const [admin, moderator, memberVerified, memberPending] = await User.insertMany([
    {
      firstName: "Amina",
      lastName: "Bennani",
      email: "admin@club.io",
      password,
      role: "admin",
      verified: true,
      department: "Computer Science",
      interests: ["ai", "web", "innovation"],
      badges: [badges[0]._id],
    },
    {
      firstName: "Yassine",
      lastName: "Haddad",
      email: "moderator@club.io",
      password,
      role: "moderator",
      verified: true,
      department: "Design",
      interests: ["design", "ux"],
      badges: [badges[0]._id],
    },
    {
      firstName: "Sara",
      lastName: "Aziz",
      email: "member@club.io",
      password,
      role: "member",
      verified: true,
      department: "Engineering",
      interests: ["robotics", "web"],
      badges: [badges[0]._id],
    },
    {
      firstName: "Omar",
      lastName: "Kamal",
      email: "pending@club.io",
      password,
      role: "member",
      verified: false,
      department: "Business",
      interests: ["marketing"],
    },
  ]);

  const events = await Event.insertMany([
    {
      title: "AI Innovation Sprint",
      description: "Hands-on hackathon exploring AI solutions for campus life.",
      date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      location: "Innovation Lab",
      tags: ["ai", "hackathon", "innovation"],
      capacity: 40,
      createdBy: admin._id,
    },
    {
      title: "UX Mastery Workshop",
      description: "Interactive workshop on advanced UX/UI techniques using Material UI.",
      date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      location: "Design Studio",
      tags: ["design", "ux", "frontend"],
      capacity: 30,
      createdBy: moderator._id,
    },
    {
      title: "Partner Showcase Night",
      description: "Networking evening with our startup partners.",
      date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
      location: "Main Auditorium",
      tags: ["networking", "partners"],
      capacity: 100,
      createdBy: admin._id,
    },
  ]);

  await Partner.insertMany([
    {
      name: "TechVerse",
      description: "Campus innovation hub supporting student projects.",
      logoUrl: "https://dummyimage.com/200x80/1e88e5/ffffff&text=TechVerse",
      website: "https://techverse.example.com",
    },
    {
      name: "Designo",
      description: "Design studio mentoring our creative squads.",
      logoUrl: "https://dummyimage.com/200x80/e53935/ffffff&text=Designo",
      website: "https://designo.example.com",
    },
  ]);

  const topics = await ForumPost.insertMany(
    Array.from({ length: 5 }).map((_, idx) => ({
      title: `Forum Topic ${idx + 1}`,
      body: `Kick-off discussion ${idx + 1} about upcoming initiatives.`,
      author: memberVerified._id,
      tags: ["general"],
      parentPost: null,
    }))
  );

  await ForumPost.insertMany(
    topics.flatMap((topic) =>
      Array.from({ length: 2 }).map((_, idx) => ({
        body: `Reply ${idx + 1} for topic ${topic.title}`,
        author: moderator._id,
        parentPost: topic._id,
      }))
    )
  );

  await Event.findByIdAndUpdate(events[0]._id, { attendees: [memberVerified._id] });
  memberVerified.stats.eventsAttended = 1;
  await memberVerified.save();

  console.log("✅ Seed data loaded.");
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

