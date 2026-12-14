
import { useCallback, useMemo, useState } from "react";
import { certificateCategories, certifications } from "../data/certifications";
import Dialog from "./Dialog";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  const [category, setCategory] = useState("all");
  const [selectedId, setSelectedId] = useState(null);
  const close = useCallback(() => setSelectedId(null), []);

  const visible = useMemo(
    () =>
      category === "all"
        ? certifications
        : certifications.filter((item) => item.category === category),
    [category],
  );

  const selected =
    certifications.find((item) => item.id === selectedId) ?? null;

  return (
    <section
      id="certifications"
      className="border-t border-[#eee3ca]/20 bg-[#171715] text-[#eee3ca]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="04 — Learning & recognition"
            title="Verified learning record."
            description="A collection of courses, simulations, and professional learning experiences."
          />
        </Reveal>

        <div
          className="mt-8 flex gap-2 overflow-x-auto pb-2"
          role="toolbar"
          aria-label="Filter certificates by category"
        >
          {certificateCategories.map((item) => {
            const selectedFilter = category === item.id;
            const count =
              item.id === "all"
                ? certifications.length
                : certifications.filter(
                    (cert) => cert.category === item.id,
                  ).length;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selectedFilter}
                onClick={() => setCategory(item.id)}
                className={`shrink-0 border px-4 py-2 text-sm transition-colors ${
                  selectedFilter
                    ? "border-[#eee3ca] bg-[#eee3ca] text-[#171715]"
                    : "border-[#eee3ca]/20 bg-[#201f1c] text-[#b9b09f] hover:border-[#eee3ca]/50 hover:text-[#eee3ca]"
                }`}
              >
                {item.label}
                <span className="ml-2 text-xs opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-sm text-[#b9b09f]" aria-live="polite">
          Showing {visible.length}{" "}
          {visible.length === 1 ? "record" : "records"}
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((cert, index) => (
            <Reveal key={cert.id} delay={index * 0.03}>
              <article className="flex h-full flex-col overflow-hidden border border-[#eee3ca]/20 bg-[#201f1c]">
                <button
                  type="button"
                  className="bg-[#eee3ca] p-2"
                  onClick={() => setSelectedId(cert.id)}
                  aria-label={`View ${cert.title}`}
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} from ${cert.issuer}`}
                    className="h-48 w-full object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#a18b67]">
                    {cert.kind}
                  </p>

                  <h3 className="mt-2 text-lg leading-snug text-[#eee3ca]">
                    {cert.title}
                  </h3>

                  <p className="mt-2 text-sm text-[#b9b09f]">
                    {cert.issuer}
                  </p>

                  <p className="mt-2 text-sm text-[#8f887b]">
                    {cert.date ?? "Date not visible on the document"}
                  </p>

                  {cert.note ? (
                    <p className="mt-3 text-xs leading-relaxed text-[#b9b09f]">
                      {cert.note}
                    </p>
                  ) : null}

                  <button
                    type="button"
                    className="mt-5 w-fit border border-[#eee3ca]/30 px-4 py-2 text-sm text-[#eee3ca] transition-colors hover:bg-[#eee3ca] hover:text-[#171715]"
                    onClick={() => setSelectedId(cert.id)}
                  >
                    View Certificate →
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog
        open={Boolean(selected)}
        onClose={close}
        titleId="certificate-dialog-title"
      >
        {selected ? (
          <div className="pr-8 text-[#eee3ca]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#a18b67]">
              {selected.kind}
            </p>

            <h2
              id="certificate-dialog-title"
              className="mt-2 text-2xl leading-snug text-[#eee3ca]"
            >
              {selected.title}
            </h2>

            <p className="mt-2 text-sm text-[#b9b09f]">
              {selected.issuer}
            </p>

            <p className="mt-1 text-sm text-[#8f887b]">
              {selected.date ?? "Date not visible on the document"}
            </p>

            {selected.note ? (
              <p className="mt-3 text-sm leading-relaxed text-[#b9b09f]">
                {selected.note}
              </p>
            ) : null}

            <img
              src={selected.image}
              alt={`${selected.title} from ${selected.issuer}`}
              className="mt-5 max-h-[62vh] w-full bg-[#eee3ca] object-contain"
            />
          </div>
        ) : null}
      </Dialog>
    </section>
  );
}
