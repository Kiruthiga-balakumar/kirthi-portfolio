
const themes = {
  esg: {
    ring: "border-[#a18b67]/50",
    core: "bg-[#a18b67]/15",
    label: "ESG",
  },
  resume: {
    ring: "border-[#eee3ca]/40",
    core: "bg-[#eee3ca]/10",
    label: "NLP",
  },
  sentinel: {
    ring: "border-[#b9b09f]/50",
    core: "bg-[#b9b09f]/15",
    label: "AI",
  },
  levelup: {
    ring: "border-[#d6c4a1]/50",
    core: "bg-[#d6c4a1]/15",
    label: "GEN",
  },
};

export default function ProjectVisual({ visual }) {
  const theme = themes[visual] ?? themes.resume;

  return (
    <div
      className="relative grid h-40 place-items-center overflow-hidden border-b border-[#eee3ca]/15 bg-[#201f1c]"
      aria-hidden="true"
    >
      <div
        className={`absolute h-28 w-28 rounded-full border ${theme.ring}`}
      />
      <div
        className={`grid h-16 w-16 place-items-center border border-[#eee3ca]/20 ${theme.core}`}
      >
        <span className="font-display text-sm font-semibold tracking-[0.18em] text-[#eee3ca]">
          {theme.label}
        </span>
      </div>
    </div>
  );
}
