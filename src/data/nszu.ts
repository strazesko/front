export type NszuService = {
  title: string;
  description: string;
};

export const NSZU_SERVICES: readonly NszuService[] = [
  { title: "Консультація", description: "Кардіолог, ревматолог" },
  { title: "Діагностика", description: "ЕКГ, ЕхоКГ, добове моніторування" },
  { title: "Госпіталізація", description: "Планова та невідкладна" },
];

export const NSZU_DETAILS_HREF = "/nszu";
export const NSZU_FULL_LIST_HREF = "/nszu#послуги";
