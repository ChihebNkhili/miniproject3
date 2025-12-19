const Badge = require("../models/badge");
const { notifyUser } = require("./notificationService");

const evaluateBadges = async (user) => {
  const badges = await Badge.find();
  const owned = new Set(user.badges.map((id) => id.toString()));
  const newlyEarned = [];

  badges.forEach((badge) => {
    const meetsEvents = user.stats.eventsAttended >= (badge.criteria.minEvents || 0);
    const meetsPosts = user.stats.postsCreated >= (badge.criteria.minPosts || 0);
    if (meetsEvents && meetsPosts && !owned.has(badge._id.toString())) {
      newlyEarned.push(badge);
    }
  });

  if (newlyEarned.length) {
    user.badges.push(...newlyEarned.map((badge) => badge._id));
    await user.save();

    await Promise.all(
      newlyEarned.map((badge) =>
        notifyUser(user._id, `You earned the ${badge.label} badge!`, "badge", {
          badgeId: badge._id,
        })
      )
    );
  }

  return newlyEarned;
};

module.exports = { evaluateBadges };

