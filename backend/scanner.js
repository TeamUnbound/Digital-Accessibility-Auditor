const {Builder} = require("selenium-webdriver");

async function ScanWebsite(params) {
    

const driverr = await new Builder().forBrowser("chrome").build();

try{
    await driverr.get("file:///Users/apple/Digital-Accessibility-Auditor/backend/Example.html");

    const title = await driverr.getTitle();

    console.log("Title Of Website : ", title);

}
finally{
    await driverr.quit();
}
}
ScanWebsite();