import { useState } from "react";

export default function AuditResults({ report }) {
  const [filter, setFilter] = useState("All");

  const severities = ["All", "Critical", "Serious", "Moderate"];
  const filteredIssues =
    filter === "All"
      ? report.issues
      : report.issues.filter((item) => item.severity === filter);

  const scoreClass =
    report.score >= 85 ? "score-good" : report.score >= 60 ? "score-warn" : "score-bad";

  return (
    <section className="card results-card" aria-labelledby="results-heading">
      <div className="results-header">
        <div>
          <h2 id="results-heading">Audit Report</h2>
          <p className="muted">
            {report.url} • {report.wcagVersion}
          </p>
        </div>
        <div className={`score-badge ${scoreClass}`} aria-label={`Score ${report.score} out of 100`}>
          <span className="score-value">{report.score}</span>
          <span className="score-max">/100</span>
        </div>
      </div>

      <div className="summary-grid">
        <div className="stat-box">
          <span className="stat-label">Total Issues</span>
          <strong className="stat-num">{report.summary.totalIssues}</strong>
        </div>
        <div className="stat-box">
          <span className="stat-label">Critical</span>
          <strong className="stat-num text-critical">{report.summary.critical}</strong>
        </div>
        <div className="stat-box">
          <span className="stat-label">Serious</span>
          <strong className="stat-num text-serious">{report.summary.serious}</strong>
        </div>
        <div className="stat-box">
          <span className="stat-label">Passed Checks</span>
          <strong className="stat-num text-passed">{report.summary.passedChecks}</strong>
        </div>
      </div>

      <div className="filter-row" role="group" aria-label="Filter issues by severity">
        {severities.map((level) => (
          <button
            key={level}
            type="button"
            className={`filter-btn ${filter === level ? "active" : ""}`}
            onClick={() => setFilter(level)}
          >
            {level}
          </button>
        ))}
      </div>

      <ul className="issues-list">
        {filteredIssues.length === 0 ? (
          <li className="muted">No {filter.toLowerCase()} issues found.</li>
        ) : (
          filteredIssues.map((issue) => (
            <li key={issue.id} className="issue-item">
              <div className="issue-top">
                <span className={`badge badge-${issue.severity.toLowerCase()}`}>
                  {issue.severity}
                </span>
                <span className="wcag-tag">{issue.wcag}</span>
                <strong>{issue.rule}</strong>
              </div>
              <p className="issue-msg">{issue.message}</p>
              <p className="issue-meta">
                <span>Selector: </span>
                <code>{issue.selector}</code>
              </p>
              <p className="issue-fix">
                <strong>Fix:</strong> {issue.suggestion}
              </p>
            </li>
          ))
        )}
      </ul>
    </section>
  );
}