import initSqlJs, { type Database, type SqlJsStatic } from "sql.js";
import wasmUrl from "sql.js/dist/sql-wasm.wasm?url";

import type { PracticeOutcome } from "./classroomBridge";

/** The six orders from /learn/ai-data-analysis/first-sql-query (NULL = amount unknown). */
export const ORDERS_SCHEMA = `CREATE TABLE orders (
  order_id INTEGER PRIMARY KEY,
  channel TEXT,
  status TEXT,
  amount INTEGER
);
INSERT INTO orders VALUES
  (101, 'Web',   'paid',       80),
  (102, 'Store', 'paid',       40),
  (103, 'Web',   'cancelled', 120),
  (104, 'Web',   'paid',       70),
  (105, 'Store', 'paid',       40),
  (106, 'Store', 'pending',   NULL);`;

export type Cell = string | number | null;
export type Row = { order_id: number; channel: string; status: string; amount: number | null };

export const ORDERS: Row[] = [
  { order_id: 101, channel: "Web", status: "paid", amount: 80 },
  { order_id: 102, channel: "Store", status: "paid", amount: 40 },
  { order_id: 103, channel: "Web", status: "cancelled", amount: 120 },
  { order_id: 104, channel: "Web", status: "paid", amount: 70 },
  { order_id: 105, channel: "Store", status: "paid", amount: 40 },
  { order_id: 106, channel: "Store", status: "pending", amount: null }
];

export type QueryResult =
  | { ok: true; columns: string[]; rows: Cell[][] }
  | { ok: false; message: string };

let sqlPromise: Promise<SqlJsStatic> | null = null;
const loadSql = () => (sqlPromise ??= initSqlJs({ locateFile: () => wasmUrl }));

/** Runs one query on a fresh copy of the orders table, so a learner's statement can never change the data. */
export async function runQuery(sql: string): Promise<QueryResult> {
  const SQL = await loadSql();
  const db: Database = new SQL.Database();
  try {
    db.run(ORDERS_SCHEMA);
    const results = db.exec(sql);
    if (results.length === 0) return { ok: true, columns: [], rows: [] };
    const last = results[results.length - 1];
    return { ok: true, columns: last.columns, rows: last.values as Cell[][] };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : String(error) };
  } finally {
    db.close();
  }
}

const sameIds = (ids: number[], expected: number[]) =>
  ids.length === expected.length && [...ids].sort().every((id, i) => id === [...expected].sort()[i]);

/**
 * Grades "paid orders from the Web channel, order_id and amount" by comparing the result with
 * the answer and with what each known mistake would return. Deterministic: no model call.
 */
export function gradeWebPaid(sql: string, result: QueryResult): PracticeOutcome {
  if (!result.ok) return "error";
  const columns = result.columns.map((column) => column.toLowerCase());
  const idIndex = columns.indexOf("order_id");
  const rightColumns = columns.length === 2 && columns.includes("order_id") && columns.includes("amount");

  if (idIndex === -1) return result.rows.length === 2 ? "wrong:columns" : "other";
  const ids = result.rows.map((row) => Number(row[idIndex]));

  if (sameIds(ids, [101, 104])) return rightColumns ? "correct" : "wrong:columns";
  if (sameIds(ids, [101, 103, 104])) return "wrong:missing-status";
  if (sameIds(ids, [101, 102, 104, 105])) return "wrong:missing-channel";
  if (sameIds(ids, [101, 102, 103, 104, 105])) return "wrong:or";
  if (ids.length === 0 && /'(web|WEB|Paid|PAID)'/.test(sql)) return "wrong:case";
  return "other";
}

export const WEB_PAID_ANSWER = `SELECT order_id, amount
FROM orders
WHERE channel = 'Web' AND status = 'paid';`;

export const DEMO_QUERY = `SELECT order_id, amount
FROM orders
WHERE status = 'paid';`;
