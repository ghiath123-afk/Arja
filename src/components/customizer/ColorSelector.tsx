"use client";

type ColorOption = {
  label: string;
  value: string;
};

type ColorSelectorProps = {
  title: string;
  colors: ColorOption[];
  selected: string;
  onSelect: (color: ColorOption) => void;
  size?: "sm" | "md";
};

export function ColorSelector({
  title,
  colors,
  selected,
  onSelect,
  size = "md",
}: ColorSelectorProps) {
  const dim = size === "sm" ? "w-8 h-8" : "w-10 h-10";

  return (
    <div className="card-gradient rounded-2xl p-5">
      <h3 className="text-white font-bold mb-3 text-sm tracking-wide uppercase">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {colors.map((c) => (
          <button
            key={c.value}
            onClick={() => onSelect(c)}
            title={c.label}
            className={`relative ${dim} rounded-full border-2 transition-all hover:scale-110`}
            style={{
              background: c.value,
              borderColor:
                selected === c.value ? "#FFD700" : "rgba(255,255,255,0.15)",
              boxShadow:
                selected === c.value
                  ? "0 0 0 3px rgba(255,215,0,0.3)"
                  : "none",
            }}
          >
            {selected === c.value && (
              <span className="absolute inset-0 flex items-center justify-center text-xs font-bold">
                ✓
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
