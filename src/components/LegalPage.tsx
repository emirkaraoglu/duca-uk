import type { LegalBlock } from "@/content/legal";
import { PageHero } from "./PageHero";

export function LegalPage({
  title,
  lead,
  blocks,
  note,
  children,
}: {
  title: string;
  lead?: string;
  blocks?: LegalBlock[];
  note?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <PageHero title={title} lead={lead} crumbs={[{ label: title }]} />
      <section className="bg-white py-16 lg:py-24">
        <div className="container-duca">
          <article data-reveal className="prose-legal max-w-3xl">
            {blocks?.map((b, i) =>
              b.type === "h" ? (
                <h2 key={i}>{b.text}</h2>
              ) : b.type === "p" ? (
                <p key={i}>{b.text}</p>
              ) : (
                <ul key={i}>
                  {b.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              ),
            )}
            {children}
          </article>
          {note && <p className="mt-12 max-w-3xl border-t border-line pt-6 text-sm text-muted">{note}</p>}
        </div>
      </section>
    </>
  );
}
