import { ArrowIcon } from "../components/ArrowIcon";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { SectionRule } from "../components/SectionRule";
export function Work() {
  return (
    <section id="work" aria-label="Selected work">
      <SectionRule index="01" label="Selected work" aside="Projects" />
      <div className="frame grid gap-10 md:grid-cols-3 md:gap-6 mt-10">
        {projects.map((p) => (
          <Link className="group" key={p.slug} to={"/work/" + p.slug}>
            <div className="aspect-video overflow-hidden rounded-xl bg-raised">
              {p.cover.src ? (
                <img
                  className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                  src={p.cover.src}
                  alt={p.cover.alt}
                />
              ) : (
                <svg
                  viewBox="0 0 360 200"
                  className="size-full"
                  aria-hidden="true"
                >
                  {Array.from({ length: 360 }, (_, i) => {
                    const x = (i * 73) % 360;
                    return (
                      <circle
                        key={i}
                        cx={x}
                        cy={
                          100 +
                          Math.sin(i * 47) * (12 + Math.abs(x - 125) * 0.32)
                        }
                        r={1 + (i % 4) * 0.38}
                        fill={"hsl(" + (202 - x * 0.16) + " 90% 68%)"}
                      />
                    );
                  })}
                </svg>
              )}
            </div>
            <p className="eyebrow mt-5 text-signal">
              {p.category} · {p.year}
            </p>
            <h2 className="text-2xl lg:text-3xl font-medium tracking-tight my-2 group-hover:text-signal">
              {p.title} <ArrowIcon />
            </h2>
            <p className="text-fg-soft leading-relaxed">{p.kicker}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
