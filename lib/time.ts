
import { headers } from "next/headers";

export function getNowMs() {
  if (process.env.TEST_MODE === "1") {
    const h = headers();
    const t = h.get("x-test-now-ms");
    if (t) return Number(t);
  }
  return Date.now();
}
