import React from "react";

export default function HeaderBar() {
  return (
    <header style={{ padding: 12, background: "#111", color: "#fff", position: "sticky", top: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={() => history.back()} style={{ background: "transparent", border: "none", color: "#9aa0a6" }}>Назад</button>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700 }}>{process.env.NEXT_PUBLIC_APP_NAME || "Crypto Bot"}</div>
          <div style={{ fontSize: 12, color: "#9aa0a6" }}>мини-приложение</div>
        </div>
      </div>
    </header>
  );
}
