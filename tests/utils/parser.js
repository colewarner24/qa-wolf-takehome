function parseTimestamp(timestampString) {
  // Extract just the ISO date part (before the space)
  const isoPart = timestampString.split(" ")[0];
  const date = new Date(isoPart);

  // Verify the date is valid
  if (isNaN(date.getTime())) {
    throw new Error(`Invalid timestamp format: ${timestampString}`);
  }

  return date;
}

function validateDateOrder(timestamps) {
  for (let i = 1; i < timestamps.length; i++) {
    const current = timestamps[i - 1].getTime();
    const next = timestamps[i].getTime();

    if (current < next) {
      console.error(`Error at position ${i}:`);
      console.error(`  Article ${i}: ${timestamps[i - 1].toISOString()}`);
      console.error(`  Article ${i + 1}: ${timestamps[i].toISOString()}`);
      console.error(`  Difference: ${(next - current) / 1000} seconds too new`);
      return false;
    }
  }
  return true;
}

module.exports = { parseTimestamp, validateDateOrder };
