const http = require("http");
const dotenv = require("dotenv");
const app = require("./app");
const connectDB = require("./config/db");
const { initSocket } = require("./config/socket");
const User = require("./models/user");

dotenv.config();

const PORT = process.env.PORT || 3340;

// Cleanup unverified users older than 24 hours
const cleanupUnverifiedUsers = async () => {
  try {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const result = await User.deleteMany({
      verified: false,
      createdAt: { $lt: twentyFourHoursAgo },
    });
    if (result.deletedCount > 0) {
      console.log(`🧹 Cleaned up ${result.deletedCount} unverified user(s) older than 24 hours`);
    }
  } catch (error) {
    console.error("❌ Error cleaning up unverified users:", error.message);
  }
};

// Run cleanup every hour
setInterval(cleanupUnverifiedUsers, 60 * 60 * 1000);

const startServer = async () => {
  // Validate required environment variables
  if (!process.env.GOOGLE_CLIENT_SECRET) {
    console.error("❌ GOOGLE_CLIENT_SECRET is required in .env file. Please add: GOOGLE_CLIENT_SECRET=your-secret-key-here");
    process.exit(1);
  }
  
  await connectDB();
  
  // Run initial cleanup on server start
  await cleanupUnverifiedUsers();
  
  const server = http.createServer(app);
  initSocket(server);

  server.listen(PORT, () => {
    console.log(`🚀 Server listening on port ${PORT}`);
  });
};

startServer();

