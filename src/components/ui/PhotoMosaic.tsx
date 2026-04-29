import type { ClinicPhoto } from "../../data/photos";

export type PhotoMosaicProps = {
  photos: readonly ClinicPhoto[];
};

export const PhotoMosaic = ({ photos }: PhotoMosaicProps) => {
  if (photos.length < 5) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {photos.map((p) => (
          <PhotoTile key={p.src} photo={p} />
        ))}
      </div>
    );
  }
  const [first, ...rest] = photos.slice(0, 5);
  return (
    <div className="grid grid-cols-3 grid-rows-2 gap-2 h-72 md:h-96">
      <PhotoTile photo={first} className="row-span-2 col-span-1" />
      {rest.map((p) => (
        <PhotoTile key={p.src} photo={p} />
      ))}
    </div>
  );
};

const PhotoTile = ({ photo, className = "" }: { photo: ClinicPhoto; className?: string }) => (
  <figure className={`relative rounded-[var(--radius-sm)] overflow-hidden bg-slate-300 ${className}`}>
    <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover" loading="lazy" />
    <figcaption className="absolute inset-0 bg-gradient-to-t from-[rgb(15_31_74/0.6)] to-transparent flex items-end p-2.5">
      <span className="text-white text-[11px] font-semibold">{photo.caption}</span>
    </figcaption>
  </figure>
);
