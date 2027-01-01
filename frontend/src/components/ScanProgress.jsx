export default function ScanProgress({ targetUrl }) {
  return (
    <section className="card status-card" aria-live="polite" aria-busy="true">
      <div className="spinner" aria-hidden="true" />
      <div>
        <h2>Running Accessibility Scan…</h2>
        <p className="muted">
          Inspecting DOM structure, contrast ratios, and WCAG 2.2 checks on{" "}
          <strong>{targetUrl}</strong>
        </p>
      </div>
    </section>
  );
}