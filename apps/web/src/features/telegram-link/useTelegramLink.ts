import { useCallback, useEffect, useState } from "react";
import { createLinkCode, fetchTelegramLinked } from "./api";

/** Link codes live 10 minutes (backend TTL). Also caps a countdown skewed by the device clock. */
export const CODE_TTL_SECONDS = 600;

/** How often the screen asks whether the bot already received the code. */
const POLL_MS = 3000;

export type LinkState =
  | { stage: "checking" }
  | { stage: "check-failed" }
  | { stage: "start" }
  | { stage: "code"; code: string; deadline: number }
  | { stage: "linked" }
  | { stage: "expired" };

/** Whole seconds until `deadline` (epoch ms), between 0 and the code TTL. */
function secondsUntil(deadline: number) {
  return Math.min(CODE_TTL_SECONDS, Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
}

/**
 * The Telegram link flow: start, code (with countdown and polling), linked and expired.
 * A user who is already linked starts in "linked".
 */
export function useTelegramLink() {
  const [state, setState] = useState<LinkState>({ stage: "checking" });
  const [secondsLeft, setSecondsLeft] = useState(CODE_TTL_SECONDS);
  const [generating, setGenerating] = useState(false);
  const [generateFailed, setGenerateFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  // The last code generated here, kept after it is used or expires for the chat preview.
  const [lastCode, setLastCode] = useState<string | null>(null);

  // Initial link state.
  useEffect(() => {
    const abort = new AbortController();
    fetchTelegramLinked(abort.signal).then(
      (linked) => !abort.signal.aborted && setState({ stage: linked ? "linked" : "start" }),
      () => !abort.signal.aborted && setState({ stage: "check-failed" }),
    );
    return () => abort.abort();
  }, [attempt]);

  const retryCheck = useCallback(() => {
    setState({ stage: "checking" });
    setAttempt((n) => n + 1);
  }, []);

  const generate = useCallback(async () => {
    setGenerating(true);
    setGenerateFailed(false);
    try {
      const { code, expiresAt } = await createLinkCode();
      // The device clock may differ from the server's: the TTL cap keeps a fast or slow clock
      // from showing more than 10 minutes, and an early expiry only asks for a new code.
      const deadline = Math.min(Date.parse(expiresAt), Date.now() + CODE_TTL_SECONDS * 1000);
      setSecondsLeft(secondsUntil(deadline));
      setLastCode(code);
      setState({ stage: "code", code, deadline });
    } catch {
      setGenerateFailed(true);
    } finally {
      setGenerating(false);
    }
  }, []);

  const deadline = state.stage === "code" ? state.deadline : null;

  // Countdown. Each tick reads the clock, so a throttled background tab stays right.
  useEffect(() => {
    if (deadline === null) return;
    const tick = () => {
      const left = secondsUntil(deadline);
      setSecondsLeft(left);
      if (left === 0) setState({ stage: "expired" });
    };
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [deadline]);

  // Polls the link state while a code is shown and the page is visible.
  useEffect(() => {
    if (deadline === null) return;
    const abort = new AbortController();
    let timer: ReturnType<typeof setInterval> | undefined;

    const check = () => {
      fetchTelegramLinked(abort.signal).then(
        (linked) => {
          if (linked && !abort.signal.aborted) setState({ stage: "linked" });
        },
        // A failed poll is retried on the next tick; the countdown still ends the wait.
        () => {},
      );
    };
    const start = () => {
      if (timer === undefined) timer = setInterval(check, POLL_MS);
    };
    const stop = () => {
      clearInterval(timer);
      timer = undefined;
    };
    // Back on the page: the user may have linked on their phone meanwhile, so check at once.
    const onVisibility = () => {
      if (document.hidden) return stop();
      check();
      start();
    };

    if (!document.hidden) start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      abort.abort();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [deadline]);

  // A code used in the last seconds may expire before the next poll: check once more.
  const expired = state.stage === "expired";
  useEffect(() => {
    if (!expired) return;
    const abort = new AbortController();
    fetchTelegramLinked(abort.signal).then(
      (linked) => linked && !abort.signal.aborted && setState({ stage: "linked" }),
      () => {},
    );
    return () => abort.abort();
  }, [expired]);

  return { state, lastCode, secondsLeft, generate, generating, generateFailed, retryCheck };
}
