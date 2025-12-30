
import { redis } from "@/lib/redis";
import { getNowMs } from "@/lib/time";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const key = `paste:${params.id}`;
  const paste = await redis.get<any>(key);
  if (!paste) return Response.json({ error: "Not found" }, { status: 404 });

  const now = getNowMs();
  if (paste.expires_at && now >= paste.expires_at) return Response.json({ error: "Not found" }, { status: 404 });
  if (paste.max_views !== null && paste.views >= paste.max_views) return Response.json({ error: "Not found" }, { status: 404 });

  paste.views++;
  await redis.set(key, paste);

  return Response.json({
    content: paste.content,
    remaining_views: paste.max_views ? paste.max_views - paste.views : null,
    expires_at: paste.expires_at ? new Date(paste.expires_at).toISOString() : null
  });
}
