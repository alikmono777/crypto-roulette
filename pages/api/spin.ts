import type { NextApiRequest, NextApiResponse } from "next";
import clientPromise from "../../lib/mongodb";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  const { address, ticketValue, tg_user_id } = req.body || {};
  if (!address || typeof ticketValue === "undefined") {
    return res.status(400).json({ error: "address и ticketValue обязательны" });
  }

  const outcomes = [0.4, 1, 10, 100, 500];
  const idx = Math.floor(Math.random() * outcomes.length);
  const result = outcomes[idx];

  const client = await clientPromise;
  const db = client.db(process.env.MONGODB_DB || "crypto_roulette");
  const col = db.collection("spins");
  await col.insertOne({ address, ticketValue, result, tg_user_id: tg_user_id ?? null, createdAt: new Date() });

  res.status(200).json({ result, idx });
}
