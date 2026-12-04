"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Script from "next/script";
import { AmpButton } from "@/components/system";
import { ACTION } from "../../../lib/careers/copy.mjs";

type Turnstile = {
  render: (container: HTMLElement, options: {
    sitekey: string;
    action: string;
    callback: (token: string) => void;
    "expired-callback": () => void;
    "error-callback": () => void;
  }) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

const fieldClass = "mt-2 block w-full rounded border border-white/40 bg-[#181F4F] px-3 py-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F85C70]";
const getTurnstile = () => (window as Window & { turnstile?: Turnstile }).turnstile;

export function SubmitWorkForm({ siteKey }: { siteKey: string }) {
  const container = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const sending = useRef(false);
  const requestId = useRef<string | null>(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const widget = scriptReady ? getTurnstile() : undefined;
    if (!widget || !container.current || accepted) return;
    try {
      widgetId.current = widget.render(container.current, {
        sitekey: siteKey,
        action: ACTION,
        callback: setToken,
        "expired-callback": () => setToken(""),
        "error-callback": () => {
          setToken("");
          setMessage("Verification is unavailable. You can still send your work by email below.");
        },
      });
    } catch {
      setMessage("Verification is unavailable. You can still send your work by email below.");
    }
    return () => {
      if (widgetId.current !== null) widget.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [accepted, scriptReady, siteKey]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || !token) return;
    sending.current = true;
    setBusy(true);
    setMessage("");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      requestId.current ??= globalThis.crypto.randomUUID();
      const response = await fetch("/api/careers/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, token, requestId: requestId.current }),
      });
      const result = await response.json();
      if (!response.ok || result.accepted !== true) {
        setMessage(typeof result.error === "string" ? result.error : "That didn’t go through. Please try again or email us.");
        return;
      }
      setMessage(result.receiptAccepted
        ? "Your work is with the studio. We’re sending you a confirmation email."
        : "Your work is with the studio. We couldn’t send a confirmation email, but you don’t need to resubmit.");
      setAccepted(true);
    } catch {
      setMessage("We couldn’t confirm your submission. Please try again or email us if the problem continues.");
    } finally {
      sending.current = false;
      setBusy(false);
      setToken("");
      if (widgetId.current !== null) getTurnstile()?.reset(widgetId.current);
    }
  }

  return (
    <>
      <p className={message ? "mt-6 rounded border border-white/30 p-4" : "sr-only"} role="status" aria-live="polite">{message}</p>
      {!accepted && (
        <form className="mt-8 grid gap-5" onSubmit={submit}>
          <Script
            id="careers-turnstile"
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
            onReady={() => setScriptReady(true)}
            onError={() => setMessage("Verification is unavailable. You can still send your work by email below.")}
          />
          <label>Your name<input className={fieldClass} name="name" autoComplete="name" maxLength={100} required /></label>
          <label>Your email<input className={fieldClass} name="email" type="email" autoComplete="email" maxLength={254} required /></label>
          <label>Link to your work<input className={fieldClass} name="work" type="url" maxLength={2048} required /></label>
          <label>What would you like to do next? (optional)<textarea className={fieldClass} name="note" maxLength={2000} rows={4} /></label>
          <div hidden><input name="website" tabIndex={-1} autoComplete="off" /></div>
          <div ref={container} />
          <div><AmpButton type="submit" disabled={!token || busy}>{busy ? "Sending…" : "Send your work"}</AmpButton></div>
        </form>
      )}
    </>
  );
}
