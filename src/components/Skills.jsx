
import { BrainCircuit, Code2, Palette, Wrench } from "lucide-react";
import { skillGroups } from "../data/skills";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons = {
  code: Code2,
  ai: BrainCircuit,
  tools: Wrench,
  design: Palette,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-[#eee3ca]/20 bg-[#171715] text-[#eee3ca]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">

        {/* Section heading */}
        <Reveal>
          <SectionHeading
            eyebrow="02 — What I work with"
            title="Tools I study and use."
            description="A collection of technologies and tools I have explored through coursework, projects, and practical experience."
          />
        </Reveal>

        {/* Skill categories */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon] ?? Code2;

            return (
              <Reveal key={group.id} delay={index * 0.04}>
                <article className="h-full border border-[#eee3ca]/20 bg-[#201f1c] p-6 transition-colors duration-300 hover:border-[#b9a989]/60">

                  {/* Category heading */}
                  <div className="flex items-center gap-4 border-b border-[#eee3ca]/15 pb-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center border border-[#eee3ca]/20 text-[#c5b38e]">
                      <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                    </span>

                    <h3 className="text-lg font-medium tracking-wide text-[#eee3ca]">
                      {group.title}
                    </h3>
                  </div>

                  {/* Skills list */}
                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="border border-[#eee3ca]/20 px-3.5 py-2 text-sm text-[#d2c6ad] transition-colors duration-200 hover:border-[#b9a989] hover:text-[#eee3ca]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Supporting note */}
        <p className="mt-8 border-t border-[#eee3ca]/15 pt-5 text-xs leading-relaxed tracking-wide text-[#a99d87]">
          Technologies are grouped by area of use. No proficiency ratings are implied.
        </p>

      </div>
    </section>
  );
}
