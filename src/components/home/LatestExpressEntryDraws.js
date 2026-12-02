"use client";

import { useEffect, useState } from "react";

const ROUNDS_URL =
  "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/rounds-invitations.html";

const shortDate = (value) => {
  const parsed = new Date(`${value} 12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat("en-CA", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(parsed);
};

/**
 * Latest Express Entry rounds.
 *
 * IRCC publishes rounds as a JSON feed; the site proxies it through
 * /api/express-entry-draws so the browser never talks to canada.ca directly.
 * The panel renders a skeleton on first paint and degrades to a plain link if
 * the feed is unreachable — it must never show a stale or invented number.
 */
export default function LatestExpressEntryDraws() {
  const [state, setState] = useState({ status: "loading", draws: [] });

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/express-entry-draws", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("unavailable"))))
      .then((payload) => {
        const draws = Array.isArray(payload?.draws) ? payload.draws.slice(0, 3) : [];
        setState({ status: draws.length ? "ready" : "empty", draws });
      })
      .catch((error) => {
        if (error?.name === "AbortError") return;
        setState({ status: "error", draws: [] });
      });

    return () => controller.abort();
  }, []);

  if (state.status === "loading") {
    return (
      <ul className="cmg-draw-list m-0 grid list-none gap-0 p-0" aria-busy="true" aria-label="Loading latest Express Entry rounds">
        {[0, 1, 2].map((row) => (
          <li key={row} className="cmg-draw-row cmg-draw-row--skeleton">
            <span className="cmg-skeleton h-3 w-[42%]" />
            <span className="cmg-skeleton h-3 w-[22%]" />
            <span className="cmg-skeleton h-3 w-[16%]" />
          </li>
        ))}
      </ul>
    );
  }

  if (state.status !== "ready") {
    return (
      <p className="!m-0 !text-[13px] !leading-[1.65] !text-[var(--muted)]">
        The live round feed is temporarily unavailable.{" "}
        <a href={ROUNDS_URL} target="_blank" rel="noopener noreferrer" className="cmg-inline-link font-bold">
          <span>Check the official IRCC rounds</span>
        </a>
        .
      </p>
    );
  }

  return (
    <ul className="cmg-draw-list m-0 grid list-none gap-0 p-0">
      {state.draws.map((draw) => (
        <li key={`${draw.number}-${draw.date}`} className="cmg-draw-row">
          <span className="cmg-draw-row__label">
            <strong className="cmg-draw-row__name">{draw.name || `Round #${draw.number}`}</strong>
            <span className="cmg-draw-row__date">{shortDate(draw.date)}</span>
          </span>
          <span className="cmg-draw-row__metric">
            <small>CRS</small>
            <strong>{draw.crs || "—"}</strong>
          </span>
          <span className="cmg-draw-row__metric">
            <small>Invited</small>
            <strong>{draw.invitations || "—"}</strong>
          </span>
        </li>
      ))}
    </ul>
  );
}
