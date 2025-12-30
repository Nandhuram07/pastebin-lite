import { Paste } from "../types/paste";


export function getCurrentTime(testNowMs?: string): number {
  if (testNowMs) {
    const parsed = parseInt(testNowMs, 10);
    if (!isNaN(parsed)) {
      return parsed;
    }
  }
  return Date.now();
}

export function isPasteExpired(paste: Paste, currentTime: number): boolean {
  if (paste.ttlSeconds) {
    const expiryTime = paste.createdAt + (paste.ttlSeconds * 1000);
    if (currentTime >= expiryTime) {
      return true;
    }
  }
  
  if (paste.maxViews !== undefined && paste.viewCount >= paste.maxViews) {
    return true;
  }
  
  return false;
}

export function getExpiresAt(paste: Paste): string | null {
  if (!paste.ttlSeconds) {
    return null;
  }
  const expiryTime = paste.createdAt + (paste.ttlSeconds * 1000);
  return new Date(expiryTime).toISOString();
}

export function getRemainingViews(paste: Paste): number | null {
  if (paste.maxViews === undefined) {
    return null;
  }
  const remaining = paste.maxViews - paste.viewCount;
  return Math.max(0, remaining);
}

export function generatePasteId(): string {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}