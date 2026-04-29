export type ClinicPhoto = {
  src: string;
  alt: string;
  caption: string;
};

/**
 * Перенесені з legacy `institut/wp-content/uploads/2018/12/`. Формат — оригінальний
 * (jpg/png), розмір ~100-560KB. TODO(content): конвертувати в WebP, 1600px по
 * довшій стороні, узгодити підписи з адміністрацією.
 */
export const CLINIC_PHOTOS: readonly ClinicPhoto[] = [
  { src: "/img/clinic/building.jpg", alt: "Будівля інституту", caption: "Будівля інституту" },
  { src: "/img/clinic/operating-room.png", alt: "Операційна / діагностика", caption: "Діагностика" },
  { src: "/img/clinic/mri.png", alt: "Кабінет ЕхоКГ / МРТ", caption: "ЕхоКГ · МРТ" },
  { src: "/img/clinic/ward.jpg", alt: "Палата", caption: "Палата" },
  { src: "/img/clinic/reception.jpg", alt: "Поліклінічне відділення", caption: "Поліклініка" },
];
