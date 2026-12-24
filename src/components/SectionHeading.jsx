export default function SectionHeading({ eyebrow, title, text, tone = "light", align = "left", size = "lg", id }) {
  const dark = tone === "dark";
  const centered = align === "center";
  const titleSize = size === "md" ? "text-3xl sm:text-4xl" : "text-3xl sm:text-4xl lg:text-5xl";

  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${dark ? "text-lime" : ""} ${centered ? "justify-center" : ""}`}>
        <span className={`h-px w-8 ${dark ? "bg-lime" : "bg-forest-600"}`} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-4 font-display leading-tight tracking-tight ${titleSize} ${
          dark ? "text-cream" : "text-forest-900"
        }`}
      >
        {title}
      </h2>
      {text && <p className={`mt-5 text-lg ${dark ? "text-cream/75" : "text-muted"}`}>{text}</p>}
    </div>
  );
}
