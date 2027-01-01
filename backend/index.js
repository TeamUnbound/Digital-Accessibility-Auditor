const ScanWebsite = require("./scanner");
const {analyzeWebsite} = require("./analyzer/analyzer");

async function runAudit(){
  try {
    const url = process.argv[2];
    if(!url){
      console.error("Please provide a URL as a command line argument.");
      return;
    }
    const data = await ScanWebsite(url);
    const findings = await analyzeWebsite(data);

    console.log("Website title :", data.title);
    console.log("Form controls:", data.formControls);
    console.log("Color elements:", data.colorElements);
    console.log("Final Accessibility findings :", findings); 

  }
  catch (error) {
    console.error("Error during website audit:", error.message);
  }
}
runAudit();