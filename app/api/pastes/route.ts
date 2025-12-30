import { NextResponse } from "next/server";
import { CreatePasteRequest, CreatePasteResponse, Paste } from "../../../types/paste";
import { generatePasteId } from "../../../lib/pasteUtils";
import { redis } from "../../../lib/redis";


export async function POST(req: Request) {
  try {
    const { content, ttl_seconds, max_views } =
      (await req.json()) as CreatePasteRequest;

    if (!content || typeof content !== "string" || !content.trim()) {
      return NextResponse.json(
        { error: "Content is required" },
        { status: 400 }
      );
    }

    const ttlSeconds =
      typeof ttl_seconds === "number" && ttl_seconds > 0
        ? ttl_seconds
        : undefined;
    const maxViews =
      typeof max_views === "number" && max_views > 0 ? max_views : undefined;

    const id = generatePasteId();
    const createdAt = Date.now();

    const paste: Paste = {
      id,
      content,
      createdAt,
      ttlSeconds,
      maxViews,
      viewCount: 0,
    };

    const setOptions = ttlSeconds ? { ex: ttlSeconds } : undefined;

    await redis.set(`paste:${id}`, JSON.stringify(paste), setOptions);

    const response: CreatePasteResponse = { id, url: `/p/${id}` };

    return NextResponse.json(response, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to create paste" },
      { status: 500 }
    );
  }
}
