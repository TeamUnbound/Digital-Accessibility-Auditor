function createFinding(ruleId, severity, description, element) {
  const findings = {
    ruleId : ruleId,
    severity : severity,
    description : description,
    element: element

  };
  return findings;
}

module.exports = createFinding;