import { Fragment } from "react";

/**
 * Splits a heading into words that slide up from behind a mask, one after another.
 * Plays on mount ("now") or when an ancestor [data-reveal] scrolls into view ("reveal").
 */
export function Words({
  text,
  mode = "reveal",
  delay = 0,
  step = 55,
}: {
  text: string;
  mode?: "now" | "reveal";
  delay?: number;
  step?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={`split ${mode === "now" ? "split-now" : ""}`}>
      <span className="sr-only">{text}</span>
      {words.map((w, n) => (
        <Fragment key={n}>
          <span className="w" aria-hidden>
            <span style={{ animationDelay: `${delay + n * step}ms` }}>{w}</span>
          </span>
          {n < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
