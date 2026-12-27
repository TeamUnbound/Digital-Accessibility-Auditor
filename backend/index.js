const ScanWebsite = require("./scanner");

const {analyzeWebsite} = require("./analyzer/analyzer");
async function runAudit() {
  const data = await ScanWebsite();
  const findings = analyzeWebsite(data);
  console.log("Website title :", data.title);
  console.log("Final Accessbility findings");
  console.log(findings);
}

runAudit();