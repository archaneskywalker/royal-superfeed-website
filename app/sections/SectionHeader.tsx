interface SectionHeaderProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: "left" | "center" | "right";
  light?: boolean;
}

export default function SectionHeader({
  subtitle,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeaderProps) {
  const alignClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <div className={`max-w-4xl mx-auto mb-16 ${alignClasses[align]}`}>
      {subtitle && (
        <span className="inline-block px-5 py-2 bg-gradient-to-r from-[#52b788]/10 to-[#2d6a4f]/10 rounded-full text-[#2d6a4f] text-sm font-bold mb-6 border border-[#52b788]/30">
          {subtitle}
        </span>
      )}
      <h2 className={`text-4xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight tracking-tight ${
        light ? "text-white" : "text-[#2d2a26]"
      }`}>
        {title}
      </h2>
      {description && (
        <p className={`text-lg leading-relaxed ${
          light ? "text-white/70" : "text-[#2d2a26]/60"
        }`}>
          {description}
        </p>
      )}
    </div>
  );
}
