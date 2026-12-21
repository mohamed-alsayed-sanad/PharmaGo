const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

(async () => {
  const browser = await chromium.launch({ headless: true });

  const page = await browser.newPage({
    viewport: { width: 430, height: 932 }
  });

  if (!fs.existsSync("screens")) {
    fs.mkdirSync("screens");
  }

  const files = fs.readdirSync(".")
    .filter(file => file.endsWith(".dc.html"))
    .sort();

  for (const file of files) {
    console.log("Capturing:", file);

    await page.goto("file://" + path.resolve(file), {
      waitUntil: "load"
    });

    await page.screenshot({
      path: path.join("screens", file.replace(".dc.html", ".png")),
      fullPage: true
    });
  }

  await browser.close();
  console.log("Finished!");
})();