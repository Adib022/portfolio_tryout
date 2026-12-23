import { now } from "../data/now";
import { articles, formatDate } from "../lib/journal";
import { Reveal } from "../components/Reveal";
import { SectionRule } from "../components/SectionRule";
import { Illustration } from "../components/Illustration";

export function Now() {
  return (
    <section id="now" aria-labelledby="now-title">
      <SectionRule
        index={articles.length ? "04" : "03"}
        label="Now"
        aside="Personal"
      />
      <div className="frame">
        <div className="flex items-baseline justify-between gap-3 mt-9 mb-6 flex-wrap">
          <h2 id="now-title" className="profile-heading">
            Right now<span className="text-signal">.</span>
          </h2>
          <time className="text-mute text-sm" dateTime={now.updated}>
            Updated {formatDate(now.updated, "short")}
          </time>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className="panel p-6 lg:p-8">
            <h3 className="eyebrow text-signal">Learning</h3>
            <ul className="divide-y divide-line mt-3">
              {now.learning.map((item) => (
                <li
                  key={item.title}
                  className="flex gap-4 items-center py-4 last:pb-0"
                >
                  <div className="size-12 shrink-0 grid place-items-center bg-ground/60 rounded-xl text-signal">
                    <Illustration art={item.art} />
                  </div>
                  <div>
                    <h4 className="profile-title">{item.title}</h4>
                    <p className="mt-1 text-fg-soft">{item.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="panel p-6 lg:p-8">
            <h3 className="eyebrow text-signal">On my bookshelf</h3>
            <ul className="mt-7 grid grid-cols-2 gap-5">
              {now.reading.map((book) => (
                <li key={book.title} lang={book.lang} className="book">
                  <h4>{book.title}</h4>
                  <p>{book.author}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
