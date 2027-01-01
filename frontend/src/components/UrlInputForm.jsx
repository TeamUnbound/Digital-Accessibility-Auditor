import { useState } from "react";

export default function UrlInputForm({ onStartScan, isScanning }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const trimmed = url.trim();
    try {
      const parsed = new URL(trimmed);
      if (!["http:", "https:"].includes(parsed.protocol)) {
        throw new Error("Invalid protocol");
      }
      onStartScan(parsed.href);
    } catch {
      setError("Please enter a valid URL starting with http:// or https://");
    }
  };

  return (
    <form className="url-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="audit-url" className="url-label">
        Website URL to Audit
      </label>

      <div className="url-input-row">
        <input
          id="audit-url"
          type="url"
          className="url-input"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={isScanning}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "url-error" : undefined}
          required
        />
        <button type="submit" className="btn-primary" disabled={isScanning}>
          {isScanning ? "Scanning…" : "Start Audit"}
        </button>
      </div>

      {error && (
        <p id="url-error" className="error-text" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}