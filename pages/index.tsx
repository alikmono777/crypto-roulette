import React, { useEffect, useState } from "react";
import Head from "next/head";
import axios from "axios";
import HeaderBar from "../components/HeaderBar";
import TicketCarousel from "../components/TicketCarousel";

const tickets = [
  { label: "0.4", value: 0.4 },
  { label: "1", value: 1 },
  { label: "10", value: 10 },
  { label: "100", value: 100 },
  { label: "500", value: 500 }
];

declare global {
  interface Window { Telegram: any; }
}

export default function Home() {
  const [address, setAddress] = useState<string | null>(null);
  const [selected, setSelected] = useState(2);
  const [spinning, setSpinning] = useState(false);
  const [tgUserId, setTgUserId] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.Telegram && window.Telegram.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.ready();
      tg.expand();
      const user = tg.initDataUnsafe?.user;
      if (user?.id) setTgUserId(user.id);
    }
  }, []);

  async function getNewAddress() {
    const { data } = await axios.post("/api/new-address", { tg_user_id: tgUserId });
    setAddress(data.address);
  }

  async function spin() {
    if (!address) return alert("Сначала сгенерируйте адрес");
    setSpinning(true);
    const { data } = await axios.post("/api/spin", {
      address,
      ticketValue: tickets[selected].value,
      tg_user_id: tgUserId
    });
    setTimeout(() => {
      alert("Результат: " + data.result + " TETHER");
      setSpinning(false);
    }, 900);
  }

  return (
    <>
      <Head><title>{process.env.NEXT_PUBLIC_APP_NAME || "Crypto Roulette"}</title></Head>
      <HeaderBar />

      <main style={{ padding: "16px 12px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <TicketCarousel tickets={tickets} selected={selected} onSelect={setSelected} />

        <div style={{ marginTop: 16, width: "100%", maxWidth: 420 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#11131a", padding: 18, borderRadius: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "#0db9a1" }} />
              <div>
                <div style={{ fontWeight: 700 }}>Tether</div>
                <div style={{ fontSize: 12, color: "#9aa0a6" }}>Оплата в USDT</div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 800 }}>—</div>
              <div style={{ fontSize: 12, color: "#9aa0a6" }}>ваш баланс</div>
            </div>
          </div>

          <div style={{ marginTop: 12, display: "flex", gap: 12 }}>
            <button onClick={getNewAddress} style={{ flex: 1, padding: 14, borderRadius: 10, background: "#302a5b", color: "#fff", border: "none" }}>
              Генерировать адрес
            </button>
            <button onClick={spin} disabled={!address || spinning} style={{ flex: 1, padding: 14, borderRadius: 10, background: "#6b5bff", color: "#fff", border: "none", opacity: (!address || spinning) ? .7 : 1 }}>
              {spinning ? "Крутится..." : "Крутить за $1"}
            </button>
          </div>

          <div style={{ marginTop: 8, fontSize: 12, color: "#9aa0a6" }}>
            Адрес: {address ?? "не сгенерирован"}
          </div>
        </div>
      </main>
    </>
  );
}
