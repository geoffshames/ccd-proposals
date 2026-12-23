import "server-only";
import { createHash } from "node:crypto";

export const COOKIE = "pm_access";
const WORD = process.env.PARLOUR_MAGIC_PASSWORD || "KOKORO";
export const TOKEN = createHash("sha256").update(`parlour-magic:${WORD}`).digest("hex");
export const matches = (v: string) => v.trim().toUpperCase() === WORD.toUpperCase();
