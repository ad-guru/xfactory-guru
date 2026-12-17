import type { Instrumentation } from "next";

// Runs once when the server starts: turns on the request log.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") await import("./lib/request-log");
}

// A failed page, route or action: one line that names the request.
export const onRequestError: Instrumentation.onRequestError = (err, request) => {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`${new Date().toISOString()} ERROR ${request.method} ${request.path.split("?")[0].slice(0, 200)}: ${message.slice(0, 500)}`);
};
