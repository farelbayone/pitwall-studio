import type { Config } from "@netlify/functions";
import { sql, json } from "./_db";

const valid = (b: any) =>
  b && typeof b.name === "string" && b.name.trim() &&
  [b.laps, b.base_lap, b.pit_loss, b.deg].every((x) => Number(x) > 0);

export default async (req: Request) => {
  try {
    const db = sql();
    const id = new URL(req.url).searchParams.get("id");
    if (req.method === "GET")
      return json(200, await db.query("SELECT * FROM circuits ORDER BY name"));
    if (req.method === "DELETE" && id) {
      await db.query("DELETE FROM circuits WHERE id=$1", [id]);
      return json(200, { ok: true });
    }
    const b = await req.json();
    if (!valid(b)) return json(400, { error: "name, laps, base_lap, pit_loss and deg are required" });
    if (req.method === "POST") {
      const r = await db.query(
        "INSERT INTO circuits(name,laps,base_lap,pit_loss,deg) VALUES($1,$2,$3,$4,$5) RETURNING *",
        [b.name.trim(), b.laps, b.base_lap, b.pit_loss, b.deg]);
      return json(201, r[0]);
    }
    if (req.method === "PUT" && id) {
      const r = await db.query(
        "UPDATE circuits SET name=$1,laps=$2,base_lap=$3,pit_loss=$4,deg=$5 WHERE id=$6 RETURNING *",
        [b.name.trim(), b.laps, b.base_lap, b.pit_loss, b.deg, id]);
      return r.length ? json(200, r[0]) : json(404, { error: "not found" });
    }
    return json(405, { error: "method not allowed" });
  } catch (e) {
    return json(500, { error: String(e) });
  }
};

export const config: Config = { path: "/api/circuits" };
