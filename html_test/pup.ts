import puppeteer from "puppeteer";

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.goto("http://localhost:5500");
await page.screenshot({ path: "/" });
await browser.close();