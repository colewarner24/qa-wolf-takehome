const { parseTimestamp } = require("../utils/parser");

class HackerNewsPage {
  constructor(page) {
    this.page = page;
    this.articleRows = page.locator(".athing");
    this.ageElements = page.locator(".age");
  }

  async navigateToNewest() {
    await this.page.goto("https://news.ycombinator.com/newest");
  }

  async getArticleTimeStamps(n) {
    const timestamps = [];

    while (timestamps.length < n) {
      await this.page.waitForSelector(".age", { state: "visible" });

      const ages = this.page.locator(".age");
      const count = await ages.count();

      // Extract timestamps for the current page
      for (let i = 0; i < count && timestamps.length < n; i++) {
        const rank = await this.page.locator(".rank").nth(i).textContent();
        if (parseInt(rank) !== timestamps.length + 1) {
          throw new Error(`Rank mismatch at position ${timestamps.length + 1}`);
        }
        const timestamp = await ages.nth(i).getAttribute("title");
        timestamps.push(parseTimestamp(timestamp));
      }

      if (timestamps.length < n) {
        // wait for the next page to load after clicking "More"

        const moreLink = this.page.getByRole("link", {
          name: "More",
          exact: true,
        });
        const moreExists = await moreLink.isVisible();

        if (!moreExists) {
          throw new Error(
            `Ran out of articles at ${timestamps.length} — expected ${n}`,
          );
        }

        await Promise.all([
          this.page.waitForNavigation(),
          this.page.getByRole("link", { name: "More", exact: true }).click(),
        ]);
      }
    }

    return timestamps;
  }
}
module.exports = { HackerNewsPage };
