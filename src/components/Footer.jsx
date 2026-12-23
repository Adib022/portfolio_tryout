import { useState, useRef, useEffect } from "react";
import { site } from "../data/site";
import { ArrowIcon } from "./ArrowIcon";
import { currentYear } from "../lib/utils";
import { LocalClock } from "./LocalClock";

function CopyEmail() {
  const [message, setMessage] = useState("Copy");
  const timeout = useRef();
  useEffect(() => () => clearTimeout(timeout.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setMessage("Copied");
    } catch {
      setMessage("Select the address to copy");
    }
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setMessage("Copy"), 2500);
  }
  return (
    <button
      type="button"
      className="eyebrow cursor-pointer py-2 underline underline-offset-4"
      onClick={copy}
      aria-live="polite"
    >
      {message}
    </button>
  );
}

export function Footer() {
  return (
    <footer
      id="contact"
      className="frame pt-16 lg:pt-24"
      aria-labelledby="contact-title"
    >
      <div className="contact-panel">
        <div>
          <h2
            id="contact-title"
            className="text-[clamp(2.4rem,5.9vw,5.5rem)] text-[#dbe6ec] font-semibold tracking-[-.055em] leading-none"
          >
            Get in touch <ArrowIcon className="align-baseline text-[#89bdb5]" />
          </h2>
          <p className="mt-5 max-w-[42ch] text-lg leading-snug">
            I’d love to hear about research opportunities, engineering projects
            and internships.
          </p>
          <div className="flex flex-wrap gap-x-4 items-center mt-6">
            <a
              className="link-draw text-lg md:text-xl font-medium"
              href={"mailto:" + site.email}
            >
              {site.email}
            </a>
            <CopyEmail />
          </div>
        </div>
        <div className="flex flex-col items-start gap-5 md:items-end">
          <a
            className="rounded-full px-8 py-4 bg-[#1c383d] border border-[#598b88] text-[#b5e1d9] hover:bg-[#25464b] font-medium text-lg motion-safe:transition-transform motion-safe:hover:-translate-y-1"
            href={"mailto:" + site.email}
          >
            Email me &nbsp;
            <ArrowIcon />
          </a>
          <div className="flex gap-5 flex-wrap font-medium">
            {site.socials.map((item) => (
              <a
                className="link-draw"
                href={item.href}
                key={item.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.label} <ArrowIcon />
              </a>
            ))}
          </div>
          {site.cv && (
            <a className="link-draw" href={site.cv}>
              Download CV (PDF)
            </a>
          )}
        </div>
      </div>
      <div className="py-7 flex flex-wrap justify-between gap-4 text-mute text-sm">
        <span>
          © {currentYear} {site.name}
        </span>
        <span className="hidden md:inline">
          {site.city} <LocalClock />
        </span>
        <button
          type="button"
          className="cursor-pointer hover:text-signal"
          onClick={() => window.scrollTo({ top: 0 })}
        >
          Back to top <ArrowIcon className="-rotate-45" />
        </button>
      </div>
    </footer>
  );
}
