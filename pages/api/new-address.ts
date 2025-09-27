import type { NextApiRequest, NextApiResponse } from "next";
import TronWeb from "tronweb";
import clientPromise from "../../lib/mongodb";
import { encryptPrivateKey } from "../../lib/crypto";
import crypto from "crypto";

const tronFullHost = process.env.TRONGRID_FULLHOST || "https://api.trongrid.io";
const tronWeb = new TronWeb({ fullHost: tronFullHost });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  try {
    const privKeyBuf = crypto.randomBytes(32);
    const privKeyHex = privKeyBuf.toString("hex");
    const address = tronWeb.address.fromPrivateKey(privKeyHex);

    const MASTER_KEY = process.env.MASTER_KEY as string;
    if (!MASTER_KEY) throw new Error("MASTER_KEY не задан");

    const encrypted = encryptPrivateKey(privKeyHex, MASTER_KEY);

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB || "crypto_roulette");
    const col = db.collection("wallets");

    const doc = {
      address,
      encrypted,
      createdAt: new Date(),
      tg_user_id: req.body?.tg_user_id ?? null
    };
    await col.insertOne(doc);

    res.status(200).json({ address });
  } catch (e: any) {
    console.error(e);
    res.status(500).json({ error: e.message || "internal error" });
  }
}
