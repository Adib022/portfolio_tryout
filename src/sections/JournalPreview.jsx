import { Link } from "react-router-dom";
import { articles, featuredArticle, formatDate } from "../lib/journal";
import { SectionRule } from "../components/SectionRule";
import { Reveal } from "../components/Reveal";
import { ArrowIcon } from "../components/ArrowIcon";

export function JournalPreview() {
  if (!featuredArticle) return null;
  const entries = [
    featuredArticle,
    ...articles.filter((entry) => entry !== featuredArticle).slice(0, 2),
  ];
  return (
    <section id="journal" aria-label="Journal">
      <SectionRule index="03" label="Journal" aside="Writing" />
      <div className="frame">
        <div className="flex items-center justify-between gap-4 mt-9 mb-6">
          <h2 className="profile-heading">Journal</h2>
          <Link to="/journal" className="link-draw text-signal">
            All entries <ArrowIcon dir="e" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))]">
          {entries.map((entry, i) => (
            <Reveal key={entry.slug} delay={i * 0.06}>
              <Link to={"/journal/" + entry.slug} className="block group">
                {entry.cover && (
                  <img
                    loading="lazy"
                    className="w-full aspect-video max-h-96 object-cover rounded-2xl mb-5"
                    src={entry.cover}
                    alt={entry.coverAlt || ""}
                  />
                )}
                <p className="eyebrow text-signal">
                  {entry.category} · {formatDate(entry.date, "short")}
                </p>
                <h3 className="mt-3 text-3xl tracking-tight font-serif group-hover:text-signal">
                  {entry.title} <ArrowIcon />
                </h3>
                <p className="mt-3 max-w-prose leading-relaxed text-fg-soft">
                  {entry.excerpt}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
