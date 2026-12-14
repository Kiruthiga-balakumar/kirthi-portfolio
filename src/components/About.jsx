
import { profile } from "../data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-[#eee3ca]/20 bg-[#171715] text-[#eee3ca]"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.3fr_0.7fr] lg:py-28">

        <Reveal>
          <SectionHeading
            eyebrow="01 — Get to know me"
            title="A little about me."
            description="A short introduction based on my degree, projects, and experience."
          />

          <div className="mt-8 space-y-4 text-base leading-relaxed text-[#b9b09f]">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <aside className="h-fit border border-[#eee3ca]/20 bg-[#201f1c] p-6">
            <h3 className="text-lg font-medium text-[#eee3ca]">
              Currently focused on
            </h3>

            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#b9b09f]">
              {profile.focus.map((item, index) => (
                <li
                  key={item}
                  className="flex gap-3 border-t border-[#eee3ca]/15 pt-3 first:border-t-0 first:pt-0"
                >
                  <span className="text-xs text-[#a18b67]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>

      </div>
    </section>
  );
}
