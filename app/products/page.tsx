import Image from "next/image";
import SectionHeader from "@/sections/SectionHeader";
import ProductCard from "@/sections/ProductCard";
import CTASection from "@/sections/CTASection";
import { PRODUCTS } from "@/lib/constants";
import { CheckCircle, Award, Beaker, TrendingUp, Star } from "lucide-react";

export const metadata = {
  title: "Produk - Royal Superfeed",
  description: "Berbagai produk pakan ternak berkualitas tinggi untuk ayam starter, grower, layer, dan konsentrat. Formulasi nutrisi optimal untuk hasil maksimal.",
};

export default function Products() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#52b788] via-[#2d6a4f] to-[#1b4332]" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[url('/images/products-hero.jpg')] bg-cover bg-center" />
        </div>

        {/* Decorative blobs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#f2cc8f]/20 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#e07a5f]/15 rounded-full blur-3xl animate-blob animation-delay-2000" />

        <div className="relative z-10 text-center px-4">
          <span className="inline-block px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full text-[#f2cc8f] text-sm font-bold mb-6 border border-white/20">
            Katalog Produk
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-6 leading-tight">
            Produk Kami
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Solusi pakan berkualitas untuk kebutuhan peternakan Anda
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-24 bg-gradient-to-br from-[#fef9f3] via-[#f4f1de] to-[#e8f5e9] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f2cc8f]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Katalog Produk"
            title="Pakan Ternak Berkualitas"
            description="Setiap produk kami diformulasikan dengan standar nutrisi internasional untuk mendukung produktivitas ternak optimal."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <div id={product.id} className="scroll-mt-24">
                <ProductCard
                  key={product.id}
                  {...product}
                  slug={product.id}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Kategori"
            title="Produk Berdasarkan Kategori"
            description="Pilih kategori pakan yang sesuai dengan kebutuhan ternak Anda."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Starter Feed */}
            <div className="group bg-gradient-to-br from-[#fef9f3] to-[#e8f5e9] rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover border border-[#52b788]/20">
              <div className="w-16 h-16 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-[#2d2a26] mb-3">Pakan Starter</h3>
              <p className="text-[#2d2a26]/60 text-sm mb-4">
                Untuk anak ayam usia 0-4 minggu dengan protein tinggi 21-23%
              </p>
              <div className="flex items-center space-x-2 text-sm">
                <Star className="w-4 h-4 fill-[#f2cc8f] text-[#f2cc8f]" />
                <span className="text-[#2d2a26] font-semibold">Royal Starter Feed</span>
              </div>
            </div>

            {/* Grower Feed */}
            <div className="group bg-gradient-to-br from-[#fef9f3] to-[#fef4e6] rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover border border-[#f2cc8f]/20">
              <div className="w-16 h-16 bg-gradient-to-br from-[#f2cc8f] to-[#e07a5f] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#e07a5f]/30">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-black text-[#2d2a26] mb-3">Pakan Grower</h3>
              <p className="text-[#2d2a26]/60 text-sm mb-4">
                Untuk ayam remaja usia 5-16 minggu dengan nutrisi seimbang
              </p>
              <div className="flex items-center space-x-2 text-sm">
                <Star className="w-4 h-4 fill-[#f2cc8f] text-[#f2cc8f]" />
                <span className="text-[#2d2a26] font-semibold">Royal Grower Feed</span>
              </div>
            </div>

            {/* Layer Feed */}
            <div className="group bg-gradient-to-br from-[#fef9f3] to-[#fef4e6] rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover border border-[#e07a5f]/20">
              <div className="w-16 h-16 bg-gradient-to-br from-[#e07a5f] to-[#d66a4f] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#e07a5f]/30">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-black text-[#2d2a26] mb-3">Pakan Layer</h3>
              <p className="text-[#2d2a26]/60 text-sm mb-4">
                Untuk ayam petelur usia 17+ minggu dengan kalsium tinggi
              </p>
              <div className="flex items-center space-x-2 text-sm">
                <Star className="w-4 h-4 fill-[#f2cc8f] text-[#f2cc8f]" />
                <span className="text-[#2d2a26] font-semibold">Royal Layer Feed</span>
              </div>
            </div>

            {/* Concentrate */}
            <div className="group bg-gradient-to-br from-[#fef9f3] to-[#e8f4f8] rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover border border-[#4a9dc4]/20">
              <div className="w-16 h-16 bg-gradient-to-br from-[#4a9dc4] to-[#2d6a4f] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Beaker className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-black text-[#2d2a26] mb-3">Konsentrat</h3>
              <p className="text-[#2d2a26]/60 text-sm mb-4">
                Suplemen bernutrisi tinggi sebagai pelengkap pakan
              </p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm">
                  <Star className="w-4 h-4 fill-[#f2cc8f] text-[#f2cc8f]" />
                  <span className="text-[#2d2a26] font-semibold">Royal Concentrate</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Star className="w-4 h-4 fill-[#f2cc8f] text-[#f2cc8f]" />
                  <span className="text-[#2d2a26] font-semibold">Royal Premix</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-24 bg-gradient-to-br from-[#2d6a4f] via-[#1b4332] to-[#0d281d] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#f2cc8f]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
                  Komitmen Kualitas di Setiap Batch
                </h2>
                <p className="text-white/70 leading-relaxed mb-8 text-lg">
                  Setiap produk Royal Superfeed melalui proses quality control yang ketat di
                  laboratorium kami. Kami memastikan setiap batch memenuhi standar nutrisi yang
                  telah ditetapkan sebelum didistribusikan ke pelanggan.
                </p>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-[#52b788]/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0 border border-[#52b788]/30">
                      <Beaker className="w-7 h-7 text-[#52b788]" />
                    </div>
                    <div>
                      <h4 className="font-black text-white mb-1 text-lg">Lab Testing</h4>
                      <p className="text-white/60 text-sm">Pengujian laboratorium untuk setiap batch produksi</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-[#f2cc8f]/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0 border border-[#f2cc8f]/30">
                      <Award className="w-7 h-7 text-[#f2cc8f]" />
                    </div>
                    <div>
                      <h4 className="font-black text-white mb-1 text-lg">Certified</h4>
                      <p className="text-white/60 text-sm">Sertifikasi ISO 22000, GMP, dan HACCP</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-[#e07a5f]/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0 border border-[#e07a5f]/30">
                      <CheckCircle className="w-7 h-7 text-[#e07a5f]" />
                    </div>
                    <div>
                      <h4 className="font-black text-white mb-1 text-lg">Quality Guarantee</h4>
                      <p className="text-white/60 text-sm">Jaminan kualitas 100% atau uang kembali</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative h-80 lg:h-96 rounded-2xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-[#52b788]/30 to-[#e07a5f]/20 z-10" />
                <Image
                  src="/images/quality-control.jpg"
                  alt="Quality Control Lab"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packaging Info */}
      <section className="py-24 bg-gradient-to-br from-[#fef9f3] via-[#f4f1de] to-[#fef9f3] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Kemasan"
            title="Opsi Kemasan Produk"
            description="Kami menyediakan berbagai ukuran kemasan untuk memenuhi kebutuhan berbagai skala peternakan."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group text-center p-10 bg-gradient-to-br from-[#fef9f3] to-[#e8f5e9] rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-24 h-24 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <span className="text-3xl font-black text-white">5kg</span>
              </div>
              <h3 className="text-2xl font-black text-[#2d2a26] mb-3">Kemasan Kecil</h3>
              <p className="text-[#2d2a26]/60 mb-4 font-semibold">5 kg - 10 kg</p>
              <p className="text-sm text-[#2d2a26]/50">
                Cocok untuk peternak kecil atau trial produk
              </p>
            </div>

            <div className="group text-center p-10 bg-gradient-to-br from-[#fef9f3] to-[#fef4e6] rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 card-hover border-2 border-[#f2cc8f]">
              <div className="absolute top-4 right-4 px-4 py-2 bg-gradient-to-r from-[#f2cc8f] to-[#e07a5f] rounded-full text-white text-xs font-bold">
                POPULAR
              </div>
              <div className="w-24 h-24 bg-gradient-to-br from-[#f2cc8f] to-[#e07a5f] rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#e07a5f]/30">
                <span className="text-3xl font-black text-white">25kg</span>
              </div>
              <h3 className="text-2xl font-black text-[#2d2a26] mb-3">Kemasan Medium</h3>
              <p className="text-[#2d2a26]/60 mb-4 font-semibold">25 kg</p>
              <p className="text-sm text-[#2d2a26]/50">
                Paling populer untuk peternak menengah
              </p>
            </div>

            <div className="group text-center p-10 bg-gradient-to-br from-[#fef9f3] to-[#fef4e6] rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-24 h-24 bg-gradient-to-br from-[#e07a5f] to-[#d66a4f] rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#e07a5f]/30">
                <span className="text-3xl font-black text-white">50kg</span>
              </div>
              <h3 className="text-2xl font-black text-[#2d2a26] mb-3">Kemasan Besar</h3>
              <p className="text-[#2d2a26]/60 mb-4 font-semibold">50 kg - 1 ton</p>
              <p className="text-sm text-[#2d2a26]/50">
                Ideal untuk peternakan skala besar
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Tertarik dengan Produk Kami?"
        description="Hubungi tim sales kami untuk mendapatkan informasi harga dan katalog lengkap produk Royal Superfeed."
        buttonText="Hubungi Sales"
        buttonHref="/contact"
      />
    </>
  );
}
