import { useState } from "react";
import UrlInputForm from "./components/UrlInputForm";
import ScanProgress from "./components/ScanProgress";
import AuditResults from "./components/AuditResults";
import { runAccessibilityAudit } from "./services/api";
import "./App.css";

export default function App() {
  const [isScanning, setIsScanning] = useState(false);
  const [targetUrl, setTargetUrl] = useState("");
  const [report, setReport] = useState(null);
  const [apiError, setApiError] = useState("");

  const handleStartScan = async (url) => {
    setTargetUrl(url);
    setIsScanning(true);
    setReport(null);
    setApiError("");

    try {
      const data = await runAccessibilityAudit(url);
      setReport(data);
    } catch (err) {
      setApiError(err.message || "Something went wrong while running the audit.");
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="page-wrapper">
      <main className="container">
        <header className="hero">
          <h1>Digital Accessibility Auditor</h1>
          <p className="muted">
            Submit any website URL to inspect rendered DOM styles, color contrast, and WCAG 2.2 compliance.
          </p>
        </header>

        <section className="card">
          <UrlInputForm onStartScan={handleStartScan} isScanning={isScanning} />
          {apiError && (
            <p className="error-text" role="alert">
              {apiError}
            </p>
          )}
        </section>

        {isScanning && <ScanProgress targetUrl={targetUrl} />}
        {report && !isScanning && <AuditResults report={report} />}
      </main>
    </div>
  );
}