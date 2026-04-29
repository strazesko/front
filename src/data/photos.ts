export type ClinicPhoto = {
  src: string;
  alt: string;
  caption: string;
};

/** Перенесені з legacy у public/img/clinic/ — див. Task 7.1. До цього — placeholder-и. */
export const CLINIC_PHOTOS: readonly ClinicPhoto[] = [
  { src: "/img/clinic/building.webp", alt: "Будівля інституту", caption: "Будівля інституту" },
  { src: "/img/clinic/operating-room.webp", alt: "Операційна", caption: "Операційна" },
  { src: "/img/clinic/mri.webp", alt: "МРТ кабінет", caption: "МРТ" },
  { src: "/img/clinic/ward.webp", alt: "Палата", caption: "Палата" },
  { src: "/img/clinic/reception.webp", alt: "Реєстратура", caption: "Реєстратура" },
];
