import React from "react";

type Props = {
  tickets: { label: string; value: number }[];
  selected: number;
  onSelect: (i: number) => void;
};

export default function TicketCarousel({ tickets, selected, onSelect }: Props) {
  return (
    <div style={{ width: 340, height: 520, overflow: "auto", position: "relative", borderRadius: 18 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 28, alignItems: "center", padding: 24 }}>
        {tickets.map((t, i) => (
          <div key={i} onClick={() => onSelect(i)} style={{
            width: 300,
            height: 110,
            borderRadius: 16,
            background: selected === i ? "linear-gradient(180deg,#3fe0d8,#1fbdb3)" : "linear-gradient(180deg,#2fbfb1,#0f9f94)",
            boxShadow: selected === i ? "0 12px 30px rgba(0,0,0,.55)" : "0 6px 14px rgba(0,0,0,.35)",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            transform: selected === i ? "scale(1.05)" : "scale(.95)", transition: "all .18s", color: "#0a1f1c"
          }}>
            <div style={{ fontSize: 36, fontWeight: 800 }}>{t.label}</div>
            <div style={{ marginTop: 6, fontSize: 14, fontWeight: 600, letterSpacing: 1 }}>TETHER</div>
          </div>
        ))}
      </div>
    </div>
  );
}
