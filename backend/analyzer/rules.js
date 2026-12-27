const rules = [
  {
    rule_Id: "Img-001",
    severity: "high",
    description: "The alt text is missing",
    element: "Img"
  },
  {
    rule_Id: "Heading-001",
    severity: "medium",
    description: "The heading is missing",
    element: "Heading"
  },
  {
    rule_Id: "Link-001",
    severity: "high",
    description: "The link is missing",
    element: "link"
  },
  {
    rule_Id: "Form-001",
    severity: "high",
    description: "The form is missing and associated with higher risk",
    element: "input"
  },
  
];

module.exports = rules;