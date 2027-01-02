import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

function showFatalError(msg) {
  const root = document.getElementById("root");
  if (root) {
    const safeMsg = String(msg).replace(/</g, "&lt;");
    root.innerHTML =
      '<div style="padding:24px;font-family:sans-serif;background:#fff;color:#111">' +
      '<h2 style="margin-bottom:8px">Erro na aplicação</h2>' +
      '<pre style="white-space:pre-wrap;color:#b91c1c">' +
      safeMsg +
      "</pre></div>";
  }
}

window.addEventListener("error", (ev) => {
  showFatalError((ev.error && (ev.error.stack || ev.error.message)) || ev.message || "Erro desconhecido");
});

window.addEventListener("unhandledrejection", (ev) => {
  const reason = ev.reason;
  showFatalError((reason && (reason.stack || reason.message)) || String(reason) || "Promessa rejeitada");
});

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 24, fontFamily: "sans-serif", background: "#fff", color: "#111" }}>
          <h2 style={{ marginBottom: 8 }}>Erro ao carregar a aplicação</h2>
          <pre style={{ whiteSpace: "pre-wrap", color: "#b91c1c" }}>
            {String(this.state.error && (this.state.error.stack || this.state.error.message || this.state.error))}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </StrictMode>
);
