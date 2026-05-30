"use server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { headers } from "next/headers";
import { config } from "../config";

let ratelimit: Ratelimit | undefined;

if (config.useRateLimiting) {
  ratelimit = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(10, "10 m"), // 10 requests per 10 minutes
  });
}

export async function checkRateLimit(streamable: any) {
  if (config.useRateLimiting && ratelimit) {
    const hdrs = await headers(); // Await here to get actual headers
    const identifier =
      hdrs.get("x-forwarded-for") ||
      hdrs.get("x-real-ip") ||
      hdrs.get("cf-connecting-ip") ||
      hdrs.get("client-ip") ||
      "";
    const { success } = await ratelimit!.limit(identifier);
    if (!success) {
      streamable.done({ status: "rateLimitReached" });
    }
    return success;
  }
  return true;
}
