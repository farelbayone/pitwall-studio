import type { Config } from "@netlify/functions";
import { sql, json } from "./_db";

export default async (req: Request) => {
  try {
    const db = sql();
    const u = new URL(req.url);
    const id = u.searchParams.get("id");
    const owner = u.searchParams.get("owner") ?? "";
    if (req.method === "GET") {
      const q = u.searchParams.get("q") ?? "";
      return json(200, await db.query(
        "SELECT * FROM scenarios WHERE owner=$1 AND name ILIKE $2 ORDER BY updated_at DESC",
        [owner, "%" + q + "%"]));
    }
    if (req.method === "DELETE" && id) {
      await db.query("DELETE FROM scenarios WHERE id=$1 AND owner=$2", [id, owner]);
      return json(200, { ok: true });
    }
    const b = await req.json();
    if (!b?.name || typeof b.name !== "string" || !b.data || typeof b.data !== "object")
      return json(400, { error: "name (string) and data (object) are required" });
    const tags = Array.isArray(b.tags) ? b.tags.map(String) : [];
    if (req.method === "POST") {
      const r = await db.query(
        "INSERT INTO scenarios(owner,name,tags,data) VALUES($1,$2,$3,$4) RETURNING *",
        [owner, b.name, tags, b.data]);
      return json(201, r[0]);
    }
    if (req.method === "PUT" && id) {
      const r = await db.query(
        "UPDATE scenarios SET name=$1,tags=$2,data=$3 WHERE id=$4 AND owner=$5 RETURNING *",
        [b.name, tags, b.data, id, owner]);
      return r.length ? json(200, r[0]) : json(404, { error: "not found" });
    }
    return json(405, { error: "method not allowed" });
  } catch (e) {
    return json(500, { error: String(e) });
  }
};

export const config: Config = { path: "/api/scenarios" };
