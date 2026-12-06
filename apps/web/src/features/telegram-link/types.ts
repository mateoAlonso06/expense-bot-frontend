/** `POST /api/link-codes`: a single-use code and when it stops working (ISO instant). */
export interface LinkCode {
  code: string;
  expiresAt: string;
}

/** `GET /api/channel-links`: link state of the signed-in user, per channel. */
export interface ChannelLinks {
  telegram: { linked: boolean };
}
