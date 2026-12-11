import { SECON_PORTAL_URL } from "@/content/site";
import { ExternalIcon } from "./Icons";

type Props = {
  variant?: "green" | "ink" | "outline";
  size?: "sm" | "md";
  label?: string;
  className?: string;
};

const variants = {
  green: "bg-green text-ink hover:bg-white",
  ink: "bg-ink text-green hover:bg-navy",
  outline: "border border-white/40 text-white hover:border-green hover:text-green",
};

/** The one ordering path on the site: Secon's trade portal, opened in a new tab. */
export function OrderButton({ variant = "green", size = "md", label = "Order via Secon", className = "" }: Props) {
  const pad = size === "sm" ? "h-10 px-4 text-[13px]" : "h-12 px-6 text-[15px]";
  return (
    <a
      href={SECON_PORTAL_URL}
      target="_blank"
      rel="noopener"
      className={`inline-flex items-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-200 active:scale-[0.97] ${pad} ${variants[variant]} ${className}`}
    >
      {label}
      <ExternalIcon width={16} height={16} />
      <span className="sr-only">(opens the Secon trade portal in a new tab)</span>
    </a>
  );
}
