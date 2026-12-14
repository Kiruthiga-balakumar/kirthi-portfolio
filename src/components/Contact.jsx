
import { Download, Code2, Mail } from "lucide-react";
import { profile } from "../data/profile";
import { primaryButton, secondaryButton } from "../lib/ui";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-[#eee3ca]/20 bg-[#171715] text-[#eee3ca]"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="05 — Get in touch"
            title="Let's talk about an internship or project."
            description="I'm open to opportunities, collaborations, and conversations around AI, machine learning, and software development."
          />
        </Reveal>

        <Reveal>
          <div className="border border-[#eee3ca]/20 bg-[#201f1c] p-6">
            <ul className="space-y-5 text-sm">
              <li>
                <a
                  className="inline-flex items-center gap-3 text-[#eee3ca] transition-colors hover:text-[#a18b67]"
                  href={`mailto:${profile.email}`}
                >
                  <Mail size={17} aria-hidden="true" />
                  {profile.email}
                </a>
              </li>

              <li>
                <a
                  className="inline-flex items-center gap-3 text-[#eee3ca] transition-colors hover:text-[#a18b67]"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <Code2 size={17} aria-hidden="true" />
                  GitHub
                </a>
              </li>

              {profile.linkedin ? (
                <li>
                  <a
                    className="inline-flex items-center gap-3 text-[#eee3ca] transition-colors hover:text-[#a18b67]"
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <span className="text-xs font-semibold">in</span>
                    LinkedIn
                  </a>
                </li>
              ) : null}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                className={`${primaryButton} border border-[#eee3ca] bg-[#eee3ca] text-[#171715] hover:bg-transparent hover:text-[#eee3ca]`}
                href={`mailto:${profile.email}`}
              >
                <Mail size={16} aria-hidden="true" />
                Email me
              </a>

              <a
                className={`${secondaryButton} border border-[#eee3ca]/30 text-[#eee3ca] hover:bg-[#eee3ca] hover:text-[#171715]`}
                href={profile.resumeUrl}
                download={profile.resumeDownloadName}
              >
                <Download size={16} aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
