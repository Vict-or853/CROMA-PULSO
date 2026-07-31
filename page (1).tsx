"use client";

import { useEffect, useRef, useState } from "react";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme: "light";
      size: "flexible";
      action: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const scriptId = "cloudflare-turnstile-script";
let scriptPromise: Promise<TurnstileApi> | null = null;

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<TurnstileApi>((resolve, reject) => {
    const existing = document.getElementById(scriptId) as HTMLScriptElement | null;
    const script = existing || document.createElement("script");
    const timeout = window.setTimeout(() => reject(new Error("Turnstile no respondió a tiempo.")), 12_000);

    const loaded = () => {
      window.clearTimeout(timeout);
      if (window.turnstile) resolve(window.turnstile);
      else reject(new Error("Turnstile no quedó disponible."));
    };
    const failed = () => {
      window.clearTimeout(timeout);
      scriptPromise = null;
      reject(new Error("No se pudo cargar Turnstile."));
    };

    script.addEventListener("load", loaded, { once: true });
    script.addEventListener("error", failed, { once: true });

    if (!existing) {
      script.id = scriptId;
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
  });

  return scriptPromise;
}

export default function TurnstileWidget({
  siteKey,
  resetNonce,
  onToken,
}: {
  siteKey: string;
  resetNonce: number;
  onToken: (token: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">(
    siteKey ? "loading" : "error",
  );

  useEffect(() => {
    if (!siteKey || !containerRef.current) {
      setState("error");
      return;
    }

    let cancelled = false;
    let api: TurnstileApi | null = null;

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !containerRef.current) return;
        api = turnstile;
        widgetIdRef.current = turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme: "light",
          size: "flexible",
          action: "contact",
          callback: (token) => {
            setState("ready");
            onToken(token);
          },
          "expired-callback": () => {
            onToken("");
            if (widgetIdRef.current) turnstile.reset(widgetIdRef.current);
          },
          "error-callback": () => {
            setState("error");
            onToken("");
            if (widgetIdRef.current) turnstile.reset(widgetIdRef.current);
          },
        });
        setState("ready");
      })
      .catch(() => {
        if (!cancelled) {
          setState("error");
          onToken("");
        }
      });

    return () => {
      cancelled = true;
      if (api && widgetIdRef.current) api.remove(widgetIdRef.current);
      widgetIdRef.current = null;
    };
  }, [onToken, siteKey]);

  useEffect(() => {
    if (resetNonce > 0 && widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
      onToken("");
    }
  }, [onToken, resetNonce]);

  return (
    <div className={`turnstile-shell is-${state}`}>
      <div ref={containerRef} className="turnstile-widget" />
      {state === "loading" ? <p>Preparando verificación segura…</p> : null}
      {state === "error" ? (
        <p role="alert">
          No pudimos cargar la verificación. Revisa tu conexión e inténtalo de nuevo.
        </p>
      ) : null}
    </div>
  );
}
