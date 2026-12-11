/**
 * Oversized outline words that slide sideways as the page scrolls, like the sliding text on
 * ducapump.com. Two rows travel in opposite directions. The words are drawn from a data
 * attribute through ::before, so they stay pure decoration for screen readers and audits.
 */
export function SlidingText({ rows, className = "" }: { rows: [string, string]; className?: string }) {
  const row = "watermark block text-[5rem] leading-[1.05] whitespace-pre before:content-[attr(data-text)] sm:text-[8rem] lg:text-[9rem]";
  return (
    <div aria-hidden className={`pointer-events-none overflow-hidden select-none ${className}`}>
      <span data-parallax-x="-60" data-text={rows[0]} className={row} />
      <span data-parallax-x="60" data-text={rows[1]} className={`${row} watermark-fill -ml-[40%]`} />
    </div>
  );
}
