"use client";

import { Component } from "react";
import LivePlayer from "./LivePlayer";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) {
      return (
        <div
          style={{
            width: "100%", aspectRatio: "16/9", background: "#000",
            borderRadius: "12px", display: "flex", alignItems: "center",
            justifyContent: "center", flexDirection: "column", gap: "12px",
          }}
        >
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" fill="rgba(255,255,255,0.08)" />
            <polygon points="10,8 16,12 10,16" fill="rgba(255,255,255,0.6)" />
          </svg>
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}>
            Live stream is not supported on this browser
          </span>
        </div>
      );
    }
    return <LivePlayer />;
  }
}

export default function LivePlayerWrapper() {
  return <ErrorBoundary />;
}
