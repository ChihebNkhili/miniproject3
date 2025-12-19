const recommendEvents = (user, events) => {
  if (!user?.interests?.length) {
    return events.slice(0, 5);
  }

  const interestSet = new Set(user.interests.map((i) => i.toLowerCase()));

  const scored = events
    .map((event) => {
      const tags = event.tags || [];
      const overlap = tags.filter((tag) => interestSet.has(tag.toLowerCase()));
      const score = overlap.length / Math.max(tags.length, 1);
      return { event, score };
    })
    .sort((a, b) => b.score - a.score || new Date(a.event.date) - new Date(b.event.date));

  return scored.slice(0, 5).map((item) => item.event);
};

module.exports = { recommendEvents };

