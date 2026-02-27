const { test, expect } = require("@playwright/test");
const { HackerNewsPage } = require("../pages/HackerNewsPage");
const { validateDateOrder } = require("../utils/parser");

test("Verify newest articles are sorted by timestamp", async ({ page }) => {
  const hackerNewsPage = new HackerNewsPage(page);
  await hackerNewsPage.navigateToNewest();
  const timestamps = await hackerNewsPage.getArticleTimeStamps(100);

  expect(timestamps.length).toBe(100);
  expect(validateDateOrder(timestamps)).toBe(true);

  console.log(`Verified 100 articles sorted newest to oldest`);
  console.log(`Newest: ${timestamps[0].toISOString()}`);
  console.log(`Oldest: ${timestamps[99].toISOString()}`);
});
