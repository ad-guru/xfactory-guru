import http from "node:http";

const emit = http.Server.prototype.emit;

http.Server.prototype.emit = function (this: http.Server, event: string, ...args: unknown[]) {
  if (event === "request") {
    const [req, res] = args as [http.IncomingMessage, http.ServerResponse];
    const path = (req.url ?? "").split("?")[0].slice(0, 200);
    if (!path.startsWith("/_next/") && !path.startsWith("/favicon")) {
      const start = Date.now();
      res.on("finish", () => {
        console.log(`${new Date().toISOString()} ${req.method} ${path} ${res.statusCode} ${Date.now() - start}ms`);
      });
    }
  }
  return Reflect.apply(emit, this, [event, ...args]);
} as typeof emit;
