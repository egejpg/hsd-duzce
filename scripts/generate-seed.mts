/**
 * src/data/sample.ts içindeki örnek verilerden supabase/seed.sql üretir.
 * Çalıştırma: npm run seed:sql
 */
import { writeFileSync } from "node:fs";
import {
  sampleBoard,
  sampleEvents,
  sampleStages,
  sampleStats,
  sampleTeams,
} from "../src/data/sample.ts";

type Row = Record<string, unknown>;

const lit = (v: unknown): string => {
  if (v === null || v === undefined) return "null";
  if (typeof v === "boolean") return v ? "true" : "false";
  if (typeof v === "number") return String(v);
  return `'${String(v).replace(/'/g, "''")}'`;
};

const insert = (table: string, rows: Row[]) => {
  if (!rows.length) return "";
  const cols = Object.keys(rows[0]);
  const values = rows.map((r) => `  (${cols.map((c) => lit(r[c])).join(", ")})`).join(",\n");
  return `insert into public.${table} (${cols.join(", ")}) values\n${values}\non conflict (id) do nothing;\n`;
};

const teams = sampleTeams.map(({ team_members: _m, ...team }) => team);
const members = sampleTeams.flatMap((t) => t.team_members);
const stages = sampleStages.map(({ updated_at: _u, ...s }) => s);

const sql = `-- Otomatik üretildi: npm run seed:sql  (kaynak: src/data/sample.ts)
-- Supabase SQL Editor'de 0001_init.sql'den SONRA çalıştırın.

${insert("events", sampleEvents)}
${insert("teams", teams)}
${insert("team_members", members)}
${insert("team_stages", stages)}
${insert("board_members", sampleBoard)}
${insert("site_stats", sampleStats)}`;

writeFileSync(new URL("../supabase/seed.sql", import.meta.url), sql, "utf8");
console.log("supabase/seed.sql yazıldı.");
