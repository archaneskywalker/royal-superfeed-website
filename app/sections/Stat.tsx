interface StatProps {
  value: string;
  label: string;
  suffix?: string;
}

export default function Stat({ value, label, suffix }: StatProps) {
  return (
    <div className="text-center group">
      <div className="text-5xl sm:text-6xl font-black mb-3 group-hover:scale-110 transition-transform duration-300">
        <span className="gradient-text">{value}</span>
        {suffix && <span className="text-3xl text-[#2d6a4f]">{suffix}</span>}
      </div>
      <div className="text-[#2d2a26]/60 font-semibold text-sm uppercase tracking-wider">{label}</div>
    </div>
  );
}
