
import { useCallback, useState } from "react";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import Dialog from "./Dialog";
import ProjectVisual from "./ProjectVisual";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  const [selectedId, setSelectedId] = useState(null);

  const selected =
    projects.find((project) => project.id === selectedId) ?? null;

  const close = useCallback(() => setSelectedId(null), []);

  return (
    <section
      id="projects"
      className="border-t border-[#eee3ca]/20 bg-[#171715] text-[#eee3ca]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">

        {/* Section heading */}
        <Reveal>
          <SectionHeading
            eyebrow="03 — Selected work"
            title="Projects I've worked on."
            description="A collection of projects developed through experimentation, problem-solving and practical application of technology."
          />
        </Reveal>

        {/* Project count */}
        <div className="mt-10 flex items-center justify-between border-b border-[#eee3ca]/20 pb-4">
          <p className="text-xs uppercase tracking-[0.18em] text-[#b9a989]">
            Featured projects
          </p>

          <p className="text-xs text-[#b9a989]">
            {String(projects.length).padStart(2, "0")} Projects
          </p>
        </div>

        {/* Project cards */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.04}>
              <article className="flex h-full flex-col overflow-hidden border border-[#eee3ca]/20 bg-[#201f1c] transition-colors duration-300 hover:border-[#b9a989]/60">

                {/* Project visual */}
                <div className="overflow-hidden border-b border-[#eee3ca]/15">
                  <ProjectVisual visual={project.visual} />
                </div>

                <div className="flex flex-1 flex-col p-6">

                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b9a989]">
                      {project.name}
                    </p>

                    <span className="text-xs text-[#a18b67]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold leading-snug text-[#eee3ca]">
                    {project.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-[#b9b09f]">
                    {project.summary}
                  </p>

                  {/* Technologies */}
                  {project.technologies.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="border border-[#eee3ca]/20 px-3 py-1.5 text-xs text-[#d2c6ad]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Details button */}
                  <button
                    type="button"
                    onClick={() => setSelectedId(project.id)}
                    className="mt-7 flex w-fit items-center gap-2 border-b border-[#b9a989] pb-2 text-sm font-medium text-[#eee3ca] transition hover:text-[#b9a989]"
                  >
                    Explore Project
                    <ArrowUpRight size={16} />
                  </button>

                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project details dialog */}
      <Dialog
        open={Boolean(selected)}
        onClose={close}
        titleId="project-dialog-title"
      >
        {selected ? (
          <div className="pr-8 text-[#eee3ca]">

            <ProjectVisual visual={selected.visual} />

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#b9a989]">
              {selected.name}
            </p>

            <h2
              id="project-dialog-title"
              className="mt-2 text-2xl font-semibold leading-snug text-[#eee3ca] sm:text-3xl"
            >
              {selected.title}
            </h2>

            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-[#b9b09f]">
              {selected.points.map((point, index) => (
                <li key={point} className="flex gap-3">
                  <span className="text-[#a18b67]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {selected.context && (
              <p className="mt-5 text-sm leading-relaxed text-[#b9b09f]">
                {selected.context}
              </p>
            )}

            {selected.technologies.length > 0 && (
              <>
                <h3 className="mt-7 text-sm font-semibold text-[#eee3ca]">
                  Technologies used
                </h3>

                <ul className="mt-3 flex flex-wrap gap-2">
                  {selected.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="border border-[#eee3ca]/20 px-3 py-1.5 text-xs text-[#d2c6ad]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {/* External project links */}
            <div className="mt-7 flex flex-wrap gap-3">
              {selected.github && (
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#eee3ca]/40 px-4 py-3 text-sm text-[#eee3ca] transition hover:bg-[#eee3ca] hover:text-[#171715]"
                >
                  <ExternalLink size={16} />
                  GitHub
                </a>
              )}

              {selected.demo && (
                <a
                  href={selected.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#eee3ca]/40 px-4 py-3 text-sm text-[#eee3ca] transition hover:bg-[#eee3ca] hover:text-[#171715]"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
              )}
            </div>

          </div>
        ) : null}
      </Dialog>
    </section>
  );
}
