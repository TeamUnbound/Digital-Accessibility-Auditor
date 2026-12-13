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

}
finally{
    await driverr.quit();
}
}
ScanWebsite();