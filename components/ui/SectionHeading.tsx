interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div className={`${isCentered ? "text-center" : "text-left"} ${className}`}>
      <div
        className={`mb-2 inline-flex items-center gap-3 text-xs font-bold tracking-[0.14em] text-[#B5653A] uppercase ${
          isCentered ? "justify-center" : "justify-start"
        }`}
      >
        {isCentered && <span className="h-px w-8 bg-[#B5653A]/60" aria-hidden="true" />}
        <span>{eyebrow}</span>
        <span className="h-px w-8 bg-[#B5653A]/60" aria-hidden="true" />
      </div>
      <h2 className="font-serif text-3xl font-bold tracking-tight text-[#2B2B2B] sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}
