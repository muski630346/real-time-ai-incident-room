const fallbackSummary = (updates) => {

  if (!updates.length) {
    return "No updates available for this incident.";
  }

  const recentUpdates = updates
    .slice(-3)
    .map((update) => update.message)
    .join(". ");

  return `Fallback Summary: ${recentUpdates}`;
};

module.exports = fallbackSummary;