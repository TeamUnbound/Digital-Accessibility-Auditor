const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const USE_MOCK = true; // Set to false when Nikkey's Express API is ready

export async function runAccessibilityAudit(url) {
  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 1600));
    return {
      url,
      scannedAt: new Date().toISOString(),
      wcagVersion: "WCAG 2.2 AA",
      score: 78,
      summary: {
        totalIssues: 4,
        critical: 1,
        serious: 2,
        moderate: 1,
        passedChecks: 24,
      },
      issues: [
        {
          id: "color-contrast-1",
          rule: "Color Contrast (Minimum)",
          wcag: "1.4.3 (AA)",
          severity: "Critical",
          selector: "button.primary-cta",
          message: "Foreground #94a3b8 on #ffffff has ratio 2.56:1 (minimum required: 4.5:1).",
          suggestion: "Darken the button text color to #334155 or stronger.",
        },
        {
          id: "img-alt-1",
          rule: "Non-text Content",
          wcag: "1.1.1 (A)",
          severity: "Serious",
          selector: "section.hero > img",
          message: "Image element is missing a descriptive alt attribute.",
          suggestion: 'Add alt="Description of the image" or alt="" if decorative.',
        },
        {
          id: "label-1",
          rule: "Form Labels",
          wcag: "3.3.2 (A)",
          severity: "Serious",
          selector: "input#newsletter-email",
          message: "Input field has no associated <label> or aria-label.",
          suggestion: 'Add <label htmlFor="newsletter-email">Email address</label>.',
        },
        {
          id: "heading-order-1",
          rule: "Heading Hierarchy",
          wcag: "1.3.1 (A)",
          severity: "Moderate",
          selector: "main > h4.section-title",
          message: "Heading level skips from <h2> directly to <h4>.",
          suggestion: "Change <h4> to <h3> to maintain sequential heading order.",
        },
      ],
    };
  }

  const response = await fetch(`${API_BASE_URL}/api/scan`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(errBody.message || `Scan failed with status ${response.status}`);
  }

  return response.json();
}