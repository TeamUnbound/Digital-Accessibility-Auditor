const { Builder } = require("selenium-webdriver");
const path = require("path");
const { pathToFileURL } = require("url");

async function ScanWebsite() {
    const driver = await new Builder().forBrowser("chrome").build();

    try {
        const filePath = path.join(__dirname, "Example.html");

        await driver.get(pathToFileURL(filePath).href);

        const title = await driver.getTitle();

        console.log("Title Of Website:", title);

        return {
            success: true,
            title: title
        };
    } catch (error) {
        console.error("Scanner Error:", error.message);
        throw error;
    } finally {
        await driver.quit();
    }
}

module.exports = ScanWebsite;