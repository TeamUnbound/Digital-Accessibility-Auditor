const createFinding = require("./findings");
const rules = require("./rules");

function getRule(ruleId) {
  if(!Array.isArray(rules)) {
    return null;
  }
  return rules.find(
    rule => rule && rule.rule_Id === ruleId
  ) || null;
}

function checkImages(images) {
  const findings = [];
  const imageRule = getRule("Img-001");
  
  if(!imageRule) {
    return findings;
  }
  if(!Array.isArray(images)) {
    return findings;
  }

  for(const image of images) {
    if(!image) {
      continue;
    }
    if(typeof image.alt != "string" || image.alt.trim() === "") {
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
  const headingRule = getRule("Heading-001");
  if(!headingRule) {
    return findings;
  }
  if(!Array.isArray(heading)) {
    heading = [];
  }

  const hasH1 = heading.some(
    item => item && typeof item.tag == "string"&& item.tag.toLowerCase() === 'h1'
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

function checkLinks(links) {
  const findings = [];
  const linkRule = getRule("Link-001");
  if(!linkRule) {
      return findings;
    }
  if(!Array.isArray(links)) {
      return findings;
    }
  for(const link of links) {
    if(!link) {
      continue;
    }
    if( typeof link.text != "string" || link.text.trim() === "") {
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
function checkFormLabels(inputs) {
  const findings = [];
  const formRule = getRule("Form-001");
  if(!formRule) {
      return findings;
    }
  if(!Array.isArray(inputs)) {
      return findings;
    }
  for(const input of inputs) {
    if(!input) {
      continue;
    }
    if( typeof input.label != "string" || input.label.trim() === "" || input.labelFor != input.id) {
      const finding = createFinding(
        formRule.rule_Id,
        formRule.severity,
        formRule.description,
        input.id || input.name || "input"
      );
      findings.push(finding);
    }
  }
  return findings;
}
  
    

    

function analyzeWebsite(data) {
  if(!data || typeof data != "object") {
    data = {};
  }
  const imageFindings = checkImages(data.images);
  const headingFindings = checkHeadings(data.headings);
  const linkFindings = checkLinks(data.links);
  const formFindings = checkFormLabels(data.inputs);

  const allFindings = [
    ...imageFindings,
    ...headingFindings,
    ...linkFindings,
    ...formFindings
  ];
  return allFindings;
}




module.exports = {
            checkImages,
            checkHeadings, 
            checkLinks,
            checkFormLabels,
            analyzeWebsite
          };

