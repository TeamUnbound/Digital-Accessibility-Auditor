const createFinding = require("./findings");
const rules = require("./rules");

function checkImages(images) {
  const findings = [];
  const imageRule = rules.find(
    rule => rule.rule_Id === "Img-001"
  );

  for(const image of images) {
    if(!image.alt || image.alt.trim() === "") {
      const finding = createFinding(
        imageRule.rule_Id,
        imageRule.severity,
        imageRule.description,
        image.src
      );
      findings.push(finding);
    }

  }
  return findings;
}
function checkHeadings(heading) {
  const findings = [];
  const headingRule = rules.find(
    rule => rule.rule_Id === "Heading-001"
  );

  const hasH1 = heading.some(
    heading => (heading.tag || "").toLowerCase() === "h1"
);

  
  if(!hasH1) {
    const finding = createFinding(
      headingRule.rule_Id,
      headingRule.severity,
      headingRule.description,
      "h1"
    );
    findings.push(finding);
  }

  
  return findings;
}


  function checkLinks(Link) {
      const findings = [];
      const linkRule = rules.find(
          rule => rule.rule_Id === "Link-001"
      );

      for (const link of Link) {
          const hasAccessibleName =
              link.text.trim() !== "" ||
              link.ariaLabel.trim() !== "" ||
              link.title.trim() !== "";

          if (!hasAccessibleName) {
              const finding = createFinding(
                  linkRule.rule_Id,
                  linkRule.severity,
                  linkRule.description,
                  link.href
              );

              findings.push(finding);
          }
      }

      return findings;
  }


function analyzeWebsite(data) {
  const imageFindings = checkImages(data.images);
  const headingFindings = checkHeadings(data.headings);
  const linkFindings = checkLinks(data.links);

  const allFindings = [
    ...imageFindings,
    ...headingFindings,
    ...linkFindings
  ];
  return allFindings;
}




module.exports = {
            checkImages,
            checkHeadings, 
            checkLinks,
            analyzeWebsite
          };

