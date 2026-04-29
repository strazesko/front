import { Stat, type StatItem } from "./Stat";

export const StatStrip = ({ items }: { items: readonly StatItem[] }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-[var(--radius-lg)] bg-[var(--color-action-soft)] py-8 px-4">
    {items.map((it, idx) => (
      <div
        key={it.label}
        className={
          idx < items.length - 1
            ? "md:border-r md:border-dashed md:border-teal-300"
            : ""
        }
      >
        <Stat {...it} />
      </div>
    ))}
  </div>
);
