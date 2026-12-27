import { useEffect, useState } from "react";

function App() {
  const [backendStatus, setBackendStatus] = useState("checking");
  const [backendMessage, setBackendMessage] = useState(
    "Checking connection to the FastAPI backend via /api/health..."
  );

  useEffect(() => {
    let isMounted = true;

    async function checkBackendHealth() {
      try {
        const response = await fetch("/api/health");
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        if (isMounted) {
          setBackendStatus(data.status || "healthy");
          setBackendMessage(
            `Connected to FastAPI backend (status: ${data.status || "healthy"}).`
          );
        }
      } catch (error) {
        if (isMounted) {
          setBackendStatus("unavailable");
          setBackendMessage(
            `Backend unavailable (${error.message}). Ensure FastAPI is running on port 8000.`
          );
        }
      }
    }

    checkBackendHealth();

    return () => {
      isMounted = false;
    };
  }, []);

  const isHealthy = backendStatus === "healthy";

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">Kubernetes Mastery</p>
          <h1>Cloud-Native Application</h1>
          <p className="subtitle">
            A production-oriented application evolving from local development
            to Kubernetes and Amazon EKS.
          </p>
        </div>
      </header>
      <main className="app-main">
        <section className="intro-section">
          <h2>Application Architecture</h2>
          <div className="architecture-flow">
            <div className="architecture-card">
              <span className="layer">Frontend</span>
              <strong>React + Vite</strong>
              <p>User interface and client-side application.</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="architecture-card">
              <span className="layer">Backend</span>
              <strong>Python + FastAPI</strong>
              <p>Application API and business logic.</p>
            </div>
            <div className="flow-arrow">→</div>
            <div className="architecture-card">
              <span className="layer">Database</span>
              <strong>PostgreSQL</strong>
              <p>Persistent application data.</p>
            </div>
          </div>
        </section>
        <section className="status-section">
          <h2>Current Development Stage</h2>
          <div className="status-card">
            <span
              className="status-indicator"
              style={{
                background: isHealthy
                  ? "#16a34a"
                  : backendStatus === "checking"
                  ? "#eab308"
                  : "#dc2626",
              }}
            ></span>
            <div>
              <strong>
                {isHealthy
                  ? "Frontend Connected to Backend"
                  : backendStatus === "checking"
                  ? "Checking Backend Connection..."
                  : "Backend Connection Failed"}
              </strong>
              <p>{backendMessage}</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
