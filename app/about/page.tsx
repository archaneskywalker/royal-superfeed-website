import Image from "next/image";
import SectionHeader from "@/sections/SectionHeader";
import FeatureCard from "@/sections/FeatureCard";
import CTASection from "@/sections/CTASection";
import { VISION_MISSION, CORE_VALUES, COMPANY } from "@/lib/constants";
import { CheckCircle, Award, Users, Lightbulb, Heart, Target } from "lucide-react";

export const metadata = {
  title: "Tentang Kami - Royal Superfeed",
  description: "Mengenal lebih dekat Royal Superfeed, perusahaan agribisnis yang berkomitmen terhadap kualitas dan keberlanjutan sejak 2005.",
};

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2d6a4f] via-[#1b4332] to-[#0d281d]" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[url('/images/about-hero.jpg')] bg-cover bg-center" />
        </div>

        {/* Decorative blobs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#52b788]/20 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#f2cc8f]/15 rounded-full blur-3xl animate-blob animation-delay-2000" />

        <div className="relative z-10 text-center px-4">
          <span className="inline-block px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full text-[#f2cc8f] text-sm font-bold mb-6 border border-white/20">
            Profil Perusahaan
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-6 leading-tight">
            Tentang Kami
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Membangun industri peternakan Indonesia sejak 2005
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-24 bg-gradient-to-br from-[#fef9f3] via-[#f4f1de] to-[#e8f5e9] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f2cc8f]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader
                subtitle="Profil Perusahaan"
                title="Royal Superfeed"
                description={COMPANY.description}
                align="left"
              />
              <p className="text-[#2d2a26]/60 leading-relaxed mb-6 text-lg">
                Berdiri sejak tahun 2005, Royal Superfeed telah berkembang menjadi salah satu
                produsen pakan ternak terpercaya di Indonesia. Dengan fasilitas produksi modern
                dan tim ahli yang berpengalaman, kami terus berkomitmen untuk menyediakan produk
                berkualitas tinggi bagi industri peternakan nasional.
              </p>
              <p className="text-[#2d2a26]/60 leading-relaxed mb-8 text-lg">
                Kami mengintegrasikan dua unit bisnis utama: produksi pakan ternak dan peternakan
                ayam petelur. Integrasi vertikal ini memungkinkan kami untuk mengontrol kualitas
                di setiap tahap produksi, dari pemilihan bahan baku hingga produk akhir.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-white rounded-2xl shadow-md">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-[#2d2a26] font-bold">ISO 22000 Certified</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-white rounded-2xl shadow-md">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-[#2d2a26] font-bold">GMP Compliant</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-white rounded-2xl shadow-md">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-[#2d2a26] font-bold">HACCP Certified</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-white rounded-2xl shadow-md">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-[#2d2a26] font-bold">100% Quality Guarantee</span>
                </div>
              </div>
            </div>

            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#52b788]/30 to-[#e07a5f]/20 z-10" />
              <Image
                src="/images/about-facility.jpg"
                alt="Royal Superfeed Facility"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Vision */}
            <div className="group bg-gradient-to-br from-[#fef9f3] to-[#f4f1de] rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-16 h-16 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-black text-[#2d2a26] mb-4">Visi Kami</h3>
              <p className="text-[#2d2a26]/60 leading-relaxed text-lg">
                {VISION_MISSION.vision}
              </p>
            </div>

            {/* Mission */}
            <div className="group bg-gradient-to-br from-[#fef9f3] to-[#f4f1de] rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-16 h-16 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-black text-[#2d2a26] mb-4">Misi Kami</h3>
              <ul className="space-y-4">
                {VISION_MISSION.mission.map((item, index) => (
                  <li key={index} className="flex items-start space-x-4 p-4 bg-white rounded-2xl shadow-md">
                    <div className="w-3 h-3 bg-[#e07a5f] rounded-full mt-2 flex-shrink-0" />
                    <span className="text-[#2d2a26] font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-gradient-to-br from-[#fef9f3] via-[#f4f1de] to-[#e8f5e9] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f2cc8f]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Nilai Inti"
            title="Prinsip yang Memandu Kami"
            description="Setiap keputusan dan tindakan kami didasarkan pada nilai-nilai inti yang kuat."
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
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-br from-[#2d6a4f] via-[#1b4332] to-[#0d281d] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#f2cc8f]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl sm:text-6xl font-black text-[#f2cc8f] mb-3">18+</div>
              <div className="text-white/70 font-semibold text-sm uppercase tracking-wider">Tahun Pengalaman</div>
            </div>
            <div className="text-center">
              <div className="text-5xl sm:text-6xl font-black text-[#f2cc8f] mb-3">50+</div>
              <div className="text-white/70 font-semibold text-sm uppercase tracking-wider">Ton Kapasitas/Hari</div>
            </div>
            <div className="text-center">
              <div className="text-5xl sm:text-6xl font-black text-[#f2cc8f] mb-3">100K+</div>
              <div className="text-white/70 font-semibold text-sm uppercase tracking-wider">Ekor Ayam Petelur</div>
            </div>
            <div className="text-center">
              <div className="text-5xl sm:text-6xl font-black text-[#f2cc8f] mb-3">500+</div>
              <div className="text-white/70 font-semibold text-sm uppercase tracking-wider">Mitra Peternak</div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Fasilitas Kami"
            title="Infrastruktur Modern"
            description="Fasilitas produksi dan peternakan kami dilengkapi dengan teknologi terkini untuk memastikan kualitas produk yang konsisten."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="relative h-56">
                <div className="absolute inset-0 bg-gradient-to-br from-[#52b788]/30 to-[#e07a5f]/20 z-10" />
                <Image
                  src="/images/facility-feed-mill.jpg"
                  alt="Pabrik Pakan"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-black text-[#2d2a26] mb-3">Pabrik Pakan</h3>
                <p className="text-[#2d2a26]/60 leading-relaxed">
                  Fasilitas produksi dengan kapasitas 50 ton/hari, dilengkapi sistem kontrol kualitas otomatis.
                </p>
              </div>
            </div>

            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="relative h-56">
                <div className="absolute inset-0 bg-gradient-to-br from-[#52b788]/30 to-[#e07a5f]/20 z-10" />
                <Image
                  src="/images/facility-layer-house.jpg"
                  alt="Kandang Layer"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-black text-[#2d2a26] mb-3">Kandang Layer Modern</h3>
                <p className="text-[#2d2a26]/60 leading-relaxed">
                  Sistem battery cage dengan feeding dan watering otomatis untuk kesejahteraan ayam optimal.
                </p>
              </div>
            </div>

            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="relative h-56">
                <div className="absolute inset-0 bg-gradient-to-br from-[#52b788]/30 to-[#e07a5f]/20 z-10" />
                <Image
                  src="/images/facility-lab.jpg"
                  alt="Laboratorium"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-black text-[#2d2a26] mb-3">Laboratorium QC</h3>
                <p className="text-[#2d2a26]/60 leading-relaxed">
                  Lab quality control untuk pengujian nutrisi dan keamanan setiap batch produk.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Ingin Belajar Lebih Lanjut Tentang Kami?"
        description="Tim kami siap menjawab pertanyaan Anda dan memberikan informasi lebih detail tentang operasional kami."
        buttonText="Hubungi Kami"
        buttonHref="/contact"
      />
    </>
  );
}
