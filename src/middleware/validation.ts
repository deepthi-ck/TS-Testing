import { IncomingMessage } from "http";

export function readJson<T>(req: IncomingMessage, callback: (err: Error | null, body?: T) => void): void {
  const chunks: Buffer[] = [];
  req.on("data", (chunk: Buffer) => {
    chunks.push(chunk);
  });
  req.on("end", () => {
    if (chunks.length === 0) {
      callback(null, {} as T);
      return;
    }
    try {
      callback(null, JSON.parse(Buffer.concat(chunks).toString("utf8")) as T);
    } catch (err) {
      callback(err as Error);
    }
  });
}
