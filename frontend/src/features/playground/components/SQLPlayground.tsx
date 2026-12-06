import { useEffect, useState } from "react";
import type { Database } from "sql.js";
import { Play, Loader2, Database as DatabaseIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { createDatabase } from "../lib/sqlite";

const initialQuery = `SELECT *
FROM students;`;

type QueryResult = {
  columns: string[];
  values: unknown[][];
};

export default function SQLPlayground() {
  const [db, setDb] = useState<Database | null>(null);
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<QueryResult[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let database: Database | null = null;

    async function initialize() {
      try {
        database = await createDatabase();

        if (cancelled) {
          database.close();
          return;
        }

        setDb(database);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to initialize database.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    initialize();

    return () => {
      cancelled = true;
      database?.close();
    };
  }, []);

  const runQuery = () => {
    if (!db || !query.trim()) return;

    try {
      setError("");

      const output = db.exec(query);

      setResults(
        output.map((result) => ({
          columns: result.columns,
          values: result.values,
        })),
      );
    } catch (err) {
      setResults([]);
      setError(
        err instanceof Error ? err.message : "Something went wrong.",
      );
    }
  };

  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <DatabaseIcon size={19} className="text-primary" />
          <h2 className="font-semibold">SQL Playground</h2>
        </div>

        <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-600">
          SQLite
        </span>
      </div>

      <div className="overflow-hidden rounded-lg border border-border">
        <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-2">
          <span className="text-xs font-medium text-muted-foreground">
            SQL Editor
          </span>

          <span className="text-xs text-muted-foreground">
            Query
          </span>
        </div>

        <textarea
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          spellCheck={false}
          disabled={loading}
          className="min-h-40 w-full resize-y bg-background p-4 font-mono text-sm leading-6 outline-none"
          placeholder="Write your SQL query here..."
        />
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {loading ? "Initializing database..." : "Database ready"}
        </span>

        <Button onClick={runQuery} disabled={loading || !db}>
          {loading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Play size={16} />
          )}
          Run Query
        </Button>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
          <p className="text-sm font-medium text-destructive">
            SQL Error
          </p>
          <p className="mt-1 text-sm text-destructive">{error}</p>
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold">Query Results</h3>

          {results.map((result, index) => (
            <div
              key={index}
              className="overflow-x-auto rounded-lg border border-border"
            >
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    {result.columns.map((column) => (
                      <th
                        key={column}
                        className="whitespace-nowrap px-4 py-3 text-left font-medium"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {result.values.map((row, rowIndex) => (
                    <tr
                      key={rowIndex}
                      className="border-t border-border"
                    >
                      {row.map((value, columnIndex) => (
                        <td
                          key={columnIndex}
                          className="whitespace-nowrap px-4 py-3 text-muted-foreground"
                        >
                          {value === null ? "NULL" : String(value)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="border-t border-border bg-muted/30 px-4 py-2 text-xs text-muted-foreground">
                {result.values.length} rows returned
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && results.length === 0 && (
        <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
          Run a query to see the results here.
        </p>
      )}
    </section>
  );
}