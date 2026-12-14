
import { internships, simulations } from "../data/experience";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function ExperienceList({ items }) {
  return (
    <ol className="mt-8 space-y-6 border-l border-[#eee3ca]/20 pl-5">
      {items.map((item) => (
        <li key={item.id} className="relative">
          <span
            className="absolute -left-[1.55rem] top-2 h-2.5 w-2.5 rounded-full bg-[#a18b67]"
            aria-hidden="true"
          />

          <article className="border border-[#eee3ca]/15 bg-[#201f1c] p-5 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#eee3ca]/10 pb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a18b67]">
                {item.type}
              </p>
              <p className="text-xs text-[#b9b09f]">{item.period}</p>
            </div>

            <h4 className="text-lg font-medium leading-snug text-[#eee3ca]">
              {item.role}
            </h4>

            <p className="mt-2 text-sm text-[#b9b09f]">
              {item.organization} · {item.location}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#b9b09f]">
              {item.summary}
            </p>

            <ul className="mt-5 space-y-3">
              {item.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 text-sm leading-relaxed text-[#eee3ca]/85"
                >
                  <span className="text-[#a18b67]">—</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ol>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-[#eee3ca]/20 bg-[#171715] text-[#eee3ca]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="05 — Experience"
            title="Experience and learning."
            description="My internships and professional simulations, highlighting practical exposure to data analytics, AI, and real-world problem solving."
          />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-10">
          <Reveal>
            <div className="border-b border-[#eee3ca]/20 pb-4">
              <h3 className="text-xl font-medium text-[#eee3ca]">
                Internships
              </h3>
              <p className="mt-2 text-sm text-[#a18b67]">
                Practical industry experience
              </p>
            </div>

            <ExperienceList items={internships} />
          </Reveal>

          <Reveal delay={0.05}>
            <div className="border-b border-[#eee3ca]/20 pb-4">
              <h3 className="text-xl font-medium text-[#eee3ca]">
                Virtual job simulations
              </h3>
              <p className="mt-2 text-sm text-[#a18b67]">
                Industry-based learning programs
              </p>
            </div>

            <ExperienceList items={simulations} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
