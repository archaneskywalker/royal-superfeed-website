import Image from "next/image";
import Link from "next/link";
import HeroSection from "@/sections/HeroSection";
import SectionHeader from "@/sections/SectionHeader";
import ProductCard from "@/sections/ProductCard";
import FeatureCard from "@/sections/FeatureCard";
import BusinessUnitCard from "@/sections/BusinessUnitCard";
import CTASection from "@/sections/CTASection";
import Stat from "@/sections/Stat";
import ScrollImage from "@/components/ScrollImage";
import {
  PRODUCTS,
  BUSINESS_UNITS,
  CORE_VALUES,
  COMPANY,
} from "@/lib/constants";
import { ArrowRight, TrendingUp, Shield, Users, Award, Zap, Leaf, Target } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Quality Feed for Quality Life"
        subtitle="Sejak 2005"
        description="Royal Superfeed adalah perusahaan agribisnis terkemuka yang berkomitmen menyediakan solusi pakan berkualitas tinggi dan produk peternakan untuk mendukung industri Indonesia."
        backgroundImage="/images/hero-bg.png"
      />

      {/* About Section with Stats */}
      <section className="py-24 bg-gradient-to-br from-[#fef9f3] via-[#f4f1de] to-[#e8f5e9] relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f2cc8f]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Tentang Kami"
            title="Perusahaan Agribisnis Modern"
            description={COMPANY.description}
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            <Stat value="18+" label="Tahun Pengalaman" />
            <Stat value="50" label="Ton/Hari Kapasitas" suffix="+" />
            <Stat value="100K" label="Ekor Ayam Petelur" />
            <Stat value="90K" label="Telur/Hari" suffix="+" />
          </div>
        </div>

        {/* Scroll Animated Image - Feed Production */}
        <div className="relative mt-24 max-w-5xl mx-auto">
          <ScrollImage
            src="/images/feed-animation-1.png"
            alt="Feed Production"
            animationType="fade-up"
            className="relative w-full h-[300px] md:h-[400px]"
          />
        </div>
      </section>

      {/* Business Units Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Unit Bisnis"
            title="Dua Pilar Utama Kami"
            description="Kami mengintegrasikan produksi pakan dengan peternakan untuk menjamin kualitas dari hulu ke hilir."
          />

          <div className="space-y-20">
            {BUSINESS_UNITS.map((unit, index) => (
              <BusinessUnitCard
                key={unit.title}
                {...unit}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Scroll Animated Image - Egg Farm */}
        <div className="relative mt-24 max-w-5xl mx-auto">
          <ScrollImage
            src="/images/egg-animation-1.png"
            alt="Layer Farm"
            animationType="scale-up"
            className="relative w-full h-[300px] md:h-[400px]"
          />
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 bg-gradient-to-br from-[#2d6a4f] via-[#1b4332] to-[#0d281d] relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#f2cc8f]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Nilai Inti"
            title="Prinsip yang Memandu Kami"
            description="Setiap keputusan dan tindakan kami didasarkan pada nilai-nilai inti yang kuat."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((value) => (
              <FeatureCard
                key={value.title}
                title={value.title}
                description={value.description}
                icon={value.icon}
              />
            ))}
          </div>
        </div>

        {/* Scroll Animated Image - Quality */}
        <div className="relative mt-24 max-w-4xl mx-auto">
          <ScrollImage
            src="/images/quality-animation.png"
            alt="Quality Standards"
            animationType="fade-up"
            className="relative w-full h-[250px] md:h-[350px]"
          />
        </div>
      </section>

      {/* Product Highlight Section */}
      <section className="py-24 bg-gradient-to-br from-[#fef9f3] via-[#f4f1de] to-[#fef9f3] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#e07a5f]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#52b788]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Produk Unggulan"
            title="Solusi Pakan Berkualitas"
            description="Produk pakan ternak kami diformulasikan dengan standar nutrisi internasional untuk hasil optimal."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.slice(0, 6).map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                slug={product.id}
              />
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              href="/products"
              className="group inline-flex items-center px-8 py-5 bg-gradient-to-r from-[#2d6a4f] to-[#52b788] hover:from-[#1b4332] hover:to-[#40916c] text-white rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl shadow-[#2d6a4f]/30"
            >
              Lihat Semua Produk
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Scroll Animated Image - Feed Products */}
        <div className="relative mt-24 max-w-4xl mx-auto">
          <ScrollImage
            src="/images/feed-animation-2.png"
            alt="Feed Products"
            animationType="fade-right"
            className="relative w-full h-[250px] md:h-[350px]"
          />
        </div>
      </section>

      {/* Operational Excellence Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Keunggulan Operasional"
            title="Kualitas dari Hulu ke Hilir"
            description="Kami mengintegrasikan seluruh rantai produksi untuk menjamin kualitas dan konsistensi produk."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group text-center p-8 bg-gradient-to-br from-[#fef9f3] to-[#f4f1de] rounded-3xl hover:shadow-xl transition-all duration-500 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Efisiensi Tinggi</h3>
              <p className="text-[#2d2a26]/60 leading-relaxed">Proses produksi teroptimasi untuk hasil maksimal</p>
            </div>

            <div className="group text-center p-8 bg-gradient-to-br from-[#fef9f3] to-[#f4f1de] rounded-3xl hover:shadow-xl transition-all duration-500 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Quality Control</h3>
              <p className="text-[#2d2a26]/60 leading-relaxed">Pengujian ketat di setiap tahap produksi</p>
            </div>

            <div className="group text-center p-8 bg-gradient-to-br from-[#fef9f3] to-[#f4f1de] rounded-3xl hover:shadow-xl transition-all duration-500 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Tim Ahli</h3>
              <p className="text-[#2d2a26]/60 leading-relaxed">Didukung oleh ahli nutrisi dan veterinari</p>
            </div>

            <div className="group text-center p-8 bg-gradient-to-br from-[#fef9f3] to-[#f4f1de] rounded-3xl hover:shadow-xl transition-all duration-500 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Sertifikasi</h3>
              <p className="text-[#2d2a26]/60 leading-relaxed">ISO 22000, GMP, dan HACCP certified</p>
            </div>
          </div>
        </div>

        {/* Scroll Animated Image - Egg Products */}
        <div className="relative mt-24 max-w-4xl mx-auto">
          <ScrollImage
            src="/images/egg-animation-2.png"
            alt="Egg Products"
            animationType="fade-left"
            className="relative w-full h-[250px] md:h-[350px]"
          />
        </div>
      </section>

      {/* Why Choose Us Banner */}
      <section className="py-20 bg-gradient-to-r from-[#e07a5f] via-[#f2cc8f] to-[#52b788] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-16 h-16 bg-white/30 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-white mb-2">Pengiriman Cepat</h3>
              <p className="text-white/80 text-sm">Distribusi tepat waktu ke seluruh wilayah</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-white/30 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-white mb-2">Harga Kompetitif</h3>
              <p className="text-white/80 text-sm">Penawaran terbaik untuk kualitas premium</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-white/30 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-white mb-2">Ramah Lingkungan</h3>
              <p className="text-white/80 text-sm">Praktik berkelanjutan untuk masa depan</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Siap untuk Berkemitraan dengan Kami?"
        description="Hubungi kami untuk mendapatkan informasi lebih lanjut tentang produk dan layanan kami."
        buttonText="Hubungi Kami Sekarang"
        buttonHref="/contact"
      />
    </>
  );
}
