
import { Download, Code2, ArrowDownRight } from "lucide-react";
import { profile } from "../data/profile";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#171715] px-5 pb-16 pt-28 text-[#eee3ca] sm:px-8 lg:min-h-screen lg:pb-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Small introduction */}
        <Reveal>
          <div className="mb-8 flex items-center justify-between border-b border-[#eee3ca]/25 pb-4">
            <p className="text-xs uppercase tracking-[0.25em] text-[#d9c9a8]">
              Creative Portfolio
            </p>

            <p className="text-xs uppercase tracking-[0.18em] text-[#d9c9a8]">
              AI & Data Science · 2028
            </p>
          </div>
        </Reveal>

        {/* Main editorial composition */}
        <Reveal delay={0.08}>
          <div className="relative isolate flex min-h-[480px] items-center overflow-hidden rounded-sm bg-[#242321] sm:min-h-[570px] lg:min-h-[650px]">

            {/* Portrait */}
            <img
              src="/images/photo-1.jpg"
              alt="Portrait of Kiruthiga R B"
              className="absolute right-0 top-0 h-full w-[58%] object-contain object-bottom"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-black/10" />

            {/* Main typography and introduction */}
            <div className="relative z-10 w-full px-5 py-16 sm:px-10 lg:px-16">
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-[#eee3ca]">
                AI & Data Science Undergraduate
              </p>

              <h1 className="max-w-full text-[clamp(4rem,12vw,10rem)] font-black uppercase leading-[0.82] tracking-[-0.075em] text-[#eee3ca]">
                PORTFOLIO
              </h1>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                {profile.introduction}
              </p>

              {/* Action buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 bg-[#eee3ca] px-6 py-3 text-sm font-semibold text-[#171715] transition hover:bg-white"
                >
                  Explore My Work
                  <ArrowDownRight size={17} />
                </a>

                <a
                  href={profile.resumeUrl}
                  download={profile.resumeDownloadName}
                  className="inline-flex items-center gap-2 border border-[#eee3ca]/70 px-6 py-3 text-sm font-semibold text-[#eee3ca] transition hover:bg-[#eee3ca] hover:text-[#171715]"
                >
                  <Download size={16} />
                  Download Resume
                </a>
              </div>
            </div>

            {/* Bottom image caption */}
            <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-wrap items-end justify-between gap-3 border-t border-white/30 pt-4 sm:left-10 sm:right-10 lg:left-16 lg:right-16">
              <p className="text-sm font-medium tracking-wide text-white">
                {profile.name}
              </p>

              <p className="text-xs tracking-wide text-white/80">
                Madurai, Tamil Nadu, India
              </p>
            </div>
          </div>
        </Reveal>

        {/* Education and social links */}
        <Reveal delay={0.12}>
          <div className="mt-8 flex flex-col justify-between gap-6 border-b border-[#eee3ca]/25 pb-8 sm:flex-row sm:items-center">

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#b9a989]">
                Currently pursuing
              </p>

              <p className="mt-2 text-sm text-[#eee3ca]">
                {profile.education}
              </p>

              <p className="mt-1 text-sm text-[#b9a989]">
                CGPA {profile.cgpa} / 10 · Class of {profile.graduationYear}
              </p>
            </div>

            {/* Social profiles */}
            <div className="flex items-center gap-5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GitHub profile"
                className="flex items-center gap-2 text-sm text-[#eee3ca] transition hover:text-white"
              >
                <Code2 size={19} />
                GitHub
              </a>

              <span className="h-5 w-px bg-[#eee3ca]/30" />

              <a
                href="https://www.linkedin.com/in/kiruthiga-balakumar1202/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit LinkedIn profile"
                className="flex items-center gap-2 text-sm text-[#eee3ca] transition hover:text-white"
              >
                <span className="text-sm font-bold">in</span>
                LinkedIn
              </a>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
