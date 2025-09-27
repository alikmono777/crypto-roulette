import crypto from "crypto";
const ALGO = "aes-256-gcm";

export function encryptPrivateKey(hexPrivKey: string, masterKeyHex: string) {
  const iv = crypto.randomBytes(12);
  const key = Buffer.from(masterKeyHex.replace(/^0x/, ""), "hex");
  if (key.length !== 32) throw new Error("MASTER_KEY должен быть 32 байта (64 hex)");

  const cipher = crypto.createCipheriv(ALGO, key, iv);
  const encrypted = Buffer.concat([cipher.update(Buffer.from(hexPrivKey, "hex")), cipher.final()]);
  const tag = cipher.getAuthTag();
  return {
    data: encrypted.toString("hex"),
    iv: iv.toString("hex"),
    tag: tag.toString("hex")
  };
}
