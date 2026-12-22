const {Builder} = require("selenium-webdriver");

async function ScanWebsite(params) {
    

const driverr = await new Builder().forBrowser("chrome").build();

try{
    const path = require("path");
const { pathToFileURL } = require("url");

const filePath = path.join(__dirname, "Example.html");
await driverr.get(pathToFileURL(filePath).href);

    const title = await driverr.getTitle();

    console.log("Title Of Website : ", title);

    const headings = await driverr.findElements({css: "h1, h2, h3, h4, h5, h6"});

    console.log("Headings of Website : ");
    for (const heading of headings) {
        const headingText = await heading.getText();
        console.log(headingText);
    }

    const links = await driverr.findElements({css: "a"});

    console.log("Links of Website : ");
    for (const link of links) {
        const linkText = await link.getText();
        const linkHref = await link.getAttribute("href");
        console.log(`Link Text: ${linkText}, Link Href: ${linkHref}`);
    }
    const images = await driverr.findElements({css: "img"});

    console.log("Images of Website : ");
    for (const image of images) {
        const imageSrc = await image.getAttribute("src");
        const imageAlt = await image.getAttribute("alt");
        console.log(`Image Src: ${imageSrc}, Image Alt: ${imageAlt}`);
    }   

}
finally{
    await driverr.quit();
}
}
ScanWebsite();