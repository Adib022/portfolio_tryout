import { Reveal } from "../components/Reveal";
import { SectionRule } from "../components/SectionRule";
import { Illustration, Medal, ToolIcon } from "../components/Illustration";
import { about, site } from "../data/site";

function Timeline({ title, entries, children }) {
  return (
    <Reveal>
      <h3 className="profile-heading">{title}</h3>
      <ol className="history mt-8">
        {entries.map((item) => (
          <li key={item.title}>
            <p className="eyebrow text-signal">{item.period}</p>
            <h4 className="profile-title mt-2">{item.title}</h4>
            <p className="text-fg-soft mt-1">{item.detail}</p>
            {item.notes && <p className="mt-2 text-mute">{item.notes}</p>}
          </li>
        ))}
      </ol>
      {children}
    </Reveal>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <SectionRule index="02" label="About" aside="Who I am" />
      <div className="frame">
        <div className="grid md:grid-cols-[1.45fr_1fr] gap-4 mt-9">
          <Reveal className="panel bio">
            <p className="eyebrow text-signal flex items-center gap-2">
              <span className="size-2 rounded-full bg-signal" />
              {site.city}, {site.country}
            </p>
            <h2
              id="about-title"
              className="mt-6 mb-5 text-[clamp(2.45rem,4.2vw,4rem)] tracking-[-.045em] leading-none font-semibold"
            >
              About me<span className="text-signal">.</span>
            </h2>
            {about.paragraphs.map((text) => (
              <p
                key={text}
                className="mt-3 max-w-[55ch] text-fg-soft leading-relaxed text-[1.06rem] lg:text-lg"
              >
                {text}
              </p>
            ))}
          </Reveal>
          <Reveal
            as="figure"
            className="relative overflow-hidden rounded-3xl min-h-0 aspect-[3/2] md:aspect-auto group"
            delay={0.08}
          >
            <img
              loading="lazy"
              src={site.heroPhoto.src}
              alt={site.heroPhoto.alt}
              className="absolute inset-0 size-full object-cover object-[87%_center] motion-safe:transition-transform duration-700 motion-safe:group-hover:scale-[1.035]"
            />
            <figcaption className="sr-only">
              {site.heroPhoto.caption}
            </figcaption>
          </Reveal>
        </div>
        <div className="grid gap-11 md:grid-cols-2 md:gap-16 my-12 md:my-16">
          <Timeline title="Education" entries={about.education} />
          <Timeline title="Experience" entries={about.experience}>
            <blockquote className="mt-8 text-balance max-w-[32ch] leading-snug text-xl lg:text-2xl text-fg-soft tracking-tight">
              <span className="text-signal">“</span>
              {about.philosophy.quote}
              <span className="text-signal">”</span>
            </blockquote>
          </Timeline>
        </div>
        <Reveal>
          <h3 className="profile-heading mb-6">Certifications</h3>
          <ul className="grid gap-4 md:grid-cols-2">
            {about.certifications.map((item) => (
              <li
                className="panel flex items-start gap-4 p-5 lg:p-7"
                key={item.title}
              >
                <Medal />
                <div>
                  <p className="eyebrow text-signal">{item.period}</p>
                  <h4 className="profile-title mt-2">{item.title}</h4>
                  <p className="text-fg-soft mt-1">{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="my-12 md:my-16 flex flex-wrap justify-between gap-5 items-center">
          <h3 className="profile-heading">My toolkit</h3>
          <ul className="flex flex-wrap gap-2 lg:gap-3">
            {about.toolkit.map((tool) => (
              <li
                className="flex gap-2.5 items-center border border-line bg-raised/60 rounded-full px-3 lg:px-4 py-2.5 font-medium"
                key={tool}
              >
                <ToolIcon name={tool} />
                {tool}
              </li>
            ))}
          </ul>
        </Reveal>
        <h3 className="profile-heading mb-6">Interests</h3>
        <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4 items-start">
          {about.interests.map((item, index) => (
            <Reveal key={item.art} delay={index * 0.06}>
              <details
                className="interest panel"
                style={{ "--accent": item.color }}
              >
                <summary>
                  <span className="art">
                    <Illustration art={item.art} />
                  </span>
                  <span className="profile-title flex items-center justify-between gap-2">
                    {item.title}
                    <span className="toggle" aria-hidden="true" />
                  </span>
                </summary>
                <p className="text-fg-soft leading-relaxed">{item.text}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
