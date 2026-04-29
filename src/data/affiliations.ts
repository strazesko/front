export type Affiliation = {
  id: string;
  label: string;
  /** TODO(content): додати реальний svg-лого або зображення */
  logo?: string;
  /** Якщо потребує верифікації — true; на сайт виходить тільки після підтвердження */
  pendingVerification?: boolean;
  href?: string;
};

export const AFFILIATIONS: readonly Affiliation[] = [
  { id: "namn", label: "НАМН України", href: "https://amnu.gov.ua/" },
  { id: "nszu", label: "НСЗУ · ПМГ", href: "https://nszu.gov.ua/" },
  { id: "moz", label: "МОЗ України", href: "https://moz.gov.ua/" },
  { id: "license", label: "Ліцензія МОЗ" /* TODO(content): № і дата ліцензії */ },
  { id: "esc", label: "ESC partner", pendingVerification: true /* TODO(content): підтвердити статус */ },
];
