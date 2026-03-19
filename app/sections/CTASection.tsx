import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  backgroundImage?: string;
}

export default function CTASection({
  title,
  description,
  buttonText,
  buttonHref,
  backgroundImage,
}: CTASectionProps) {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2d6a4f] via-[#1b4332] to-[#0d281d]" />

      {/* Animated blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#52b788]/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#f2cc8f]/15 rounded-full blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-[#e07a5f]/10 rounded-full blur-3xl animate-blob animation-delay-4000" />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.05]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full text-[#f2cc8f] text-sm font-bold mb-6 border border-white/20">
          Mulai Sekarang
        </span>

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
          {title}
        </h2>
        <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={buttonHref}
            className="group w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-[#f2cc8f] to-[#e07a5f] hover:from-[#e8c57f] hover:to-[#d66a4f] text-white rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-[#e07a5f]/40 flex items-center justify-center"
          >
            {buttonText}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
          <div className="flex items-center space-x-2 text-white/60">
            <div className="w-2 h-2 bg-[#52b788] rounded-full animate-pulse" />
            <span className="text-sm font-medium">Respon Cepat</span>
          </div>
          <div className="flex items-center space-x-2 text-white/60">
            <div className="w-2 h-2 bg-[#52b788] rounded-full animate-pulse animation-delay-500" />
            <span className="text-sm font-medium">Konsultasi Gratis</span>
          </div>
          <div className="flex items-center space-x-2 text-white/60">
            <div className="w-2 h-2 bg-[#52b788] rounded-full animate-pulse animation-delay-1000" />
            <span className="text-sm font-medium">Harga Kompetitif</span>
          </div>
        </div>
      </div>
    </section>
  );
}
