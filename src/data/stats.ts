import type { StatItem } from "../components/ui/Stat";

/**
 * TODO(content): узгодити числа з адміністрацією інституту перед публікацією.
 * Джерело: річний звіт НАМН, статистичний бюлетень.
 */
export const HOMEPAGE_STATS: readonly StatItem[] = [
  { value: "88", label: "років роботи", caption: "з 1936" },
  { value: "12", label: "наукових відділень", caption: "кардіологія + ревматологія" },
  { value: "50K+", label: "пацієнтів", caption: "щороку (TODO: уточнити)" },
  { value: "142", label: "статті у Scopus", caption: "2020-2024 (TODO: уточнити)" },
];
