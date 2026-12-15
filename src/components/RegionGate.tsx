"use client";

import { useEffect, useRef, useState } from "react";
import { regionNotice as n } from "@/content/regions";

const KEY = `efx-region-notice-v${n.version}`;

/**
 * The EU/UK cross-border notice. Visitors from those regions must confirm it
 * before they can use the site; everyone else never sees it (or downloads
 * more than one tiny request).
 *
 * - Region: asked of `/api/region`, so pages stay pre-rendered. Shown only
 *   when it answers yes; if the call fails, nothing is shown (client
 *   instruction, 15 December 2026: EU and UK visitors only).
 * - Blocking: a native modal <dialog> makes the page behind it inert and keeps
 *   focus inside; Escape is cancelled. `data-lenis-prevent` stops the smooth
 *   scroller moving the page underneath.
 * - Confirmation: kept in this browser's local storage under a versioned key
 *   (no personal data, strictly necessary). Bump `regionNotice.version` to ask
 *   everyone again after a wording change. If storage is blocked, the visitor
 *   is simply asked again next visit.
 * - Development: add `?country=FR` to the page URL to see it.
 */
export function RegionGate() {
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY)) return;
    } catch {
      // Storage blocked: fall through and ask.
    }
    const country =
      process.env.NODE_ENV === "development" ? new URLSearchParams(location.search).get("country") : null;
    const ctrl = new AbortController();
    // Shown only on a positive "yes" from the server. Any failure — an error,
    // a firewall or bot-check page instead of JSON, a network drop — means no
    // notice: it must never appear for visitors outside the EU and UK.
    fetch(`/api/region${country ? `?country=${encodeURIComponent(country)}` : ""}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { notice?: boolean } | null) => setShow(d?.notice === true))
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (!show || !dialog) return;
    if (!dialog.open) dialog.showModal();
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = "hidden";
    const block = (e: Event) => e.preventDefault();
    dialog.addEventListener("cancel", block);
    return () => {
      dialog.removeEventListener("cancel", block);
      html.style.overflow = before;
    };
  }, [show]);

  if (!show) return null;

  const confirm = () => {
    try {
      localStorage.setItem(KEY, new Date().toISOString());
    } catch {
      // Storage blocked: they'll be asked again next visit.
    }
    ref.current?.close();
    setShow(false);
  };

  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-labelledby="region-notice-title"
      className="fixed inset-0 m-auto max-h-[min(88dvh,820px)] w-[min(680px,calc(100%-32px))] overflow-hidden rounded-panel bg-ink-100 p-0 text-navy-900 shadow-[0_40px_90px_-20px_rgb(0_0_0/0.6)] backdrop:bg-navy-950/75 backdrop:backdrop-blur-sm"
    >
      <div className="flex max-h-[inherit] flex-col">
        <h2 id="region-notice-title" className="border-b border-navy-900/10 px-6 py-5 text-center text-[19px] font-semibold sm:px-8">
          {n.title}
        </h2>

        <div className="grid gap-4 overflow-y-auto px-6 py-6 text-[14.5px] leading-relaxed text-navy-700 sm:px-8">
          <p>{n.welcome}</p>
          <p className="font-semibold tracking-wide text-navy-900">{n.important}</p>
          {n.paragraphs.map((parts, i) => (
            <p key={i}>
              <Parts parts={parts} />
            </p>
          ))}
          <p className="font-semibold text-navy-900">{n.initiative}</p>
          <p>
            <Parts parts={n.read} />
          </p>
          <p className="rounded-inner bg-navy-900/5 px-4 py-3 text-[13px] text-navy-700/90">{n.risk}</p>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-navy-900/10 px-6 py-5 sm:flex-row sm:justify-center sm:px-8">
          <a
            href={n.leaveHref}
            className="inline-flex min-h-12 items-center justify-center rounded-pill border border-navy-900/20 px-7 text-[15px] font-medium text-navy-900 transition-colors hover:border-navy-900/40"
          >
            {n.leave}
          </a>
          <button
            type="button"
            onClick={confirm}
            autoFocus
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-blue-600 px-7 text-[15px] font-semibold text-white transition-colors hover:bg-blue-700"
          >
            {n.confirm} <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </dialog>
  );
}

function Parts({ parts }: { parts: (string | { label: string; href: string })[] }) {
  return parts.map((p, i) =>
    typeof p === "string" ? (
      p
    ) : (
      <a
        key={i}
        href={p.href}
        target={p.href.startsWith("/") ? "_blank" : undefined}
        rel={p.href.startsWith("/") ? "noopener" : undefined}
        className="font-medium text-blue-700 underline underline-offset-4"
      >
        {p.label}
      </a>
    ),
  );
}
