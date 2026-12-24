import { useLanguage } from "../i18n/context.js";

// Responsive project photo: AVIF for modern browsers, WebP fallback for the rest.
// `sizes` should describe how wide the photo is rendered so the right file is picked.
export default function Photo({ photo, sizes, className = "", style, loading = "lazy", priority = false, alt }) {
  const { lang } = useLanguage();

  return (
    <picture className="contents">
      <source type="image/avif" srcSet={photo.avifSrcSet} sizes={sizes} />
      <img
        src={photo.src}
        width={photo.width}
        height={photo.height}
        alt={alt ?? photo.caption[lang]}
        loading={priority ? "eager" : loading}
        // React 18 only forwards this attribute in lowercase
        // eslint-disable-next-line react/no-unknown-property
        fetchpriority={priority ? "high" : undefined}
        decoding="async"
        draggable={false}
        className={className}
        style={style}
      />
    </picture>
  );
}
