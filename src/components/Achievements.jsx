
import { achievements } from "../data/achievements";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="border-t border-[#eee3ca]/20 bg-[#171715] text-[#eee3ca]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="07 — Achievements"
            title="Recognition and involvement."
            description="Hackathons, workshops, and professional memberships that reflect my interest in technology, collaboration, and continuous learning."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {achievements.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.04}>
              <article className="h-full border border-[#eee3ca]/15 bg-[#201f1c] p-6 sm:p-7">
                <div className="mb-5 border-b border-[#eee3ca]/10 pb-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a18b67]">
                    {item.kind}
                  </p>

                  <h3 className="mt-3 text-xl font-medium leading-snug text-[#eee3ca]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-[#b9b09f]">
                    {item.meta}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#b9b09f]">
                  {item.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 text-sm text-[#b9b09f]">
            Interested in my credentials?{" "}
            <a
              className="font-semibold text-[#a18b67] underline decoration-[#a18b67]/40 underline-offset-4 transition-colors hover:text-[#eee3ca]"
              href="#certifications"
            >
              Explore the certificate gallery →
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
