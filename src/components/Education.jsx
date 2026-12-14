
import { education } from "../data/education";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const facts = [
  ["Degree", education.degree],
  ["College", education.college],
  ["Location", education.location],
  ["Period", education.period],
  ["Graduation", education.graduation],
  ["CGPA", education.cgpa],
];

export default function Education() {
  return (
    <section
      id="education"
      className="border-t border-[#eee3ca]/20 bg-[#171715] text-[#eee3ca]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="06 — Education"
            title="Academic background."
            description="My academic journey and current qualification."
          />
        </Reveal>

        <Reveal>
          <article className="mt-10 max-w-3xl border border-[#eee3ca]/20 bg-[#201f1c] p-6 sm:p-8">
            <div className="mb-6 border-b border-[#eee3ca]/15 pb-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[#a18b67]">
                Academic details
              </p>
              <h3 className="mt-2 text-xl font-medium text-[#eee3ca]">
                {education.degree}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#b9b09f]">
                {education.college}
              </p>
            </div>

            <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="border-b border-[#eee3ca]/10 pb-4"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#a18b67]">
                    {label}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-[#eee3ca]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
