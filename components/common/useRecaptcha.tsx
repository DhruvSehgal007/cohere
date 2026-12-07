"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";

export function useRecaptcha() {
  const [siteKey, setSiteKey] = useState("");
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/newsletter/config", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Verification configuration unavailable");
        const { siteKey } = await response.json();
        if (typeof siteKey !== "string" || !siteKey) throw new Error("Missing site key");
        if (!controller.signal.aborted) setSiteKey(siteKey);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError("Unable to load reCAPTCHA. Please try again.");
      });
    return () => controller.abort();
  }, [attempt]);

  const reset = useCallback(() => {
    setToken("");
    if (widget.current !== null) window.grecaptcha?.reset(widget.current);
  }, []);

  useEffect(() => () => {
    if (widget.current !== null) window.grecaptcha?.reset(widget.current);
  }, []);

  const handleError = useCallback(() => {
    setToken("");
    setError("reCAPTCHA could not load. Refresh the page to try again.");
  }, []);

  const render = useCallback(() => {
    if (!siteKey || !container.current || !window.grecaptcha || widget.current !== null) return;
    try {
      widget.current = window.grecaptcha.render(container.current, {
        sitekey: siteKey,
        size: container.current.clientWidth < 304 ? "compact" : "normal",
        callback: (value: string) => { setToken(value); setError(""); },
        "expired-callback": () => {
          setToken("");
          setError("reCAPTCHA expired. Please check the box again.");
        },
        "error-callback": handleError,
      });
    } catch {
      handleError();
    }
  }, [siteKey, handleError]);

  const checkbox = (
    <div>
      {siteKey ? (
        <>
          <Script
            id="newsletter-recaptcha"
            src="https://www.google.com/recaptcha/api.js?render=explicit"
            onReady={() => window.grecaptcha?.ready(render)}
            onLoad={() => window.grecaptcha?.ready(render)}
            onError={handleError}
          />
          <div ref={container} className="min-h-[78px] w-full" />
        </>
      ) : error ? (
        <button type="button" className="text-sm underline" onClick={() => {
          setError("");
          setAttempt((value) => value + 1);
        }}>Retry loading reCAPTCHA</button>
      ) : (
        <p role="status" className="text-sm">Loading reCAPTCHA…</p>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
    </div>
  );

  return { token, reset, checkbox };
}
