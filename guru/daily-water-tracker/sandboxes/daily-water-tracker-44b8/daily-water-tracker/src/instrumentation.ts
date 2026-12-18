import type { Instrumentation } from "next";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") await import("./lib/request-log");
}

export const onRequestError: Instrumentation.onRequestError = (err, request) => {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`${new Date().toISOString()} ERROR ${request.method} ${request.path.split("?")[0].slice(0, 200)}: ${message.slice(0, 500)}`);
};
