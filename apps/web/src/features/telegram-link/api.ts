import { apiGet, apiPost } from "@/lib/api/client";
import type { ChannelLinks, LinkCode } from "./types";

export function createLinkCode(signal?: AbortSignal) {
  return apiPost<LinkCode>("/api/link-codes", signal);
}

export async function fetchTelegramLinked(signal?: AbortSignal) {
  const links = await apiGet<ChannelLinks>("/api/channel-links", signal);
  return links.telegram.linked;
}
