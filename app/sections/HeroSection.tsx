import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowDown } from "lucide-react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  description: string;
  backgroundImage?: string;
  videoUrl?: string;
}

export default function HeroSection({
  title,
  subtitle,
  description,
  backgroundImage,
  videoUrl,
}: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      {backgroundImage ? (
        <div className="absolute inset-0">
          <Image
            src={backgroundImage}
            alt="Royal Superfeed Background"
            fill
            className="object-cover"
            priority
          />
          {/* Dark overlay for better text readability - strengthened */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/75 to-black/85" />
          {/* Additional vignette effect */}
          <div className="absolute inset-0 bg-radial-gradient from-black/40 via-transparent to-black/60" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#2d6a4f] via-[#1b4332] to-[#0d281d]" />
      )}

      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#2d6a4f]/30 via-transparent to-[#2d6a4f]/30" />

      {/* Animated blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#52b788]/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#f2cc8f]/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-[#e07a5f]/15 rounded-full blur-3xl animate-blob animation-delay-4000" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge - Enhanced contrast */}
        <div className="inline-flex items-center mb-8 animate-fade-in-up">
          <span className="px-6 py-3 bg-white/30 backdrop-blur-md rounded-full text-white text-sm font-bold border border-white/50 shadow-2xl">
            {subtitle}
          </span>
        </div>

        {/* Main Title - Enhanced contrast with brighter white */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-[0.9] tracking-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {title}
        </h1>

        {/* Description - Enhanced contrast */}
        <p className="text-lg sm:text-xl text-white max-w-3xl mx-auto mb-12 leading-relaxed font-medium animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <Link
            href="/products"
            className="group w-full sm:w-auto px-8 py-5 bg-gradient-to-r from-[#52b788] to-[#2d6a4f] hover:from-[#40916c] hover:to-[#1b4332] text-white rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-black/50 flex items-center justify-center"
          >
            Lihat Produk
            <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-5 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white border-2 border-white/50 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            Hubungi Kami
          </Link>
        </div>

        {/* Stats - Enhanced contrast */}
        <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mt-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="text-3xl sm:text-4xl font-black text-[#f2cc8f]">18+</div>
            <div className="text-xs sm:text-sm text-white font-semibold mt-1">Tahun Pengalaman</div>
          </div>
          <div className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="text-3xl sm:text-4xl font-black text-[#f2cc8f]">100K+</div>
            <div className="text-xs sm:text-sm text-white font-semibold mt-1">Ayam Petelur</div>
          </div>
          <div className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="text-3xl sm:text-4xl font-black text-[#f2cc8f]">90K+</div>
            <div className="text-xs sm:text-sm text-white font-semibold mt-1">Telur/Hari</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Enhanced visibility */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-white mb-2 tracking-wider uppercase">Scroll</span>
          <ArrowDown className="w-6 h-6 text-white" />
        </div>
      </div>
    </section>
  );
}
