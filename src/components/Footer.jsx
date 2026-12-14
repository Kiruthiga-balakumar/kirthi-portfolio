
import { profile } from "../data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#eee3ca]/20 bg-[#171715] text-[#eee3ca]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">

        <p className="text-sm text-[#b9b09f]">
          {profile.name} <span className="text-[#a18b67]">·</span> © {year}
        </p>

        <div className="flex flex-wrap items-center gap-5 text-sm text-[#b9b09f]">
          <a
            className="transition-colors hover:text-[#a18b67]"
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
          >
            GitHub
          </a>

          <a
            className="transition-colors hover:text-[#a18b67]"
            href={`mailto:${profile.email}`}
          >
            Email
          </a>

          {profile.linkedin ? (
            <a
              className="transition-colors hover:text-[#a18b67]"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
            >
              LinkedIn
            </a>
          ) : null}

          <a
            className="transition-colors hover:text-[#a18b67]"
            href="#home"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
