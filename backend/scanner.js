
const { Builder, By } = require("selenium-webdriver");

async function ScanWebsite() {
    const driver = await new Builder().forBrowser("chrome").build();

    try {
        const filePath = require("path").join(__dirname, "Example.html");
        const { pathToFileURL } = require("url");

        await driver.get(pathToFileURL(filePath).href);

        const title = await driver.getTitle();

        // Headings
        const headings = [];
        const headingElements = await driver.findElements(
            By.css("h1, h2, h3, h4, h5, h6")
        );

        for (const heading of headingElements) {
            headings.push({
                tag: await heading.getTagName(),
                text: (await heading.getText()) || ""
            });
        }

        // Links
        const links = [];
        const linkElements = await driver.findElements(By.css("a"));

        for (const link of linkElements) {
            links.push({
                text: (await link.getText()) || "",
                href: (await link.getAttribute("href")) || ""
            });
        }

        // Images
        const images = [];
        const imageElements = await driver.findElements(By.css("img"));

        for (const image of imageElements) {
            images.push({
                alt: (await image.getAttribute("alt")) || "",
                src: (await image.getAttribute("src")) || ""
            });
        }

        return {
            title: title,
            headings: headings,
            links: links,
            images: images
        };

    } finally {
        await driver.quit();
    }
}

module.exports = ScanWebsite;
