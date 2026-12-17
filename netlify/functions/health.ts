import type { Config } from "@netlify/functions";
import { sql, json } from "./_db";

export default async () => {
  try {
    const rows = await sql().query("SELECT now() AS time");
    return json(200, { ok: true, db: "neon", time: rows[0].time });
  } catch (e) {
    return json(503, { ok: false, error: String(e) });
  }
};

export const config: Config = { path: "/api/health" };
