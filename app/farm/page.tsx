import Image from "next/image";
import SectionHeader from "@/sections/SectionHeader";
import CTASection from "@/sections/CTASection";
import { FARM_OPERATIONS, BUSINESS_UNITS } from "@/lib/constants";
import { Egg, TrendingUp, Shield, Heart, Thermometer, Users, Leaf, Droplet, Sun, Play } from "lucide-react";

export const metadata = {
  title: "Peternakan Ayam Petelur - Royal Superfeed",
  description: "Fasilitas peternakan ayam petelur modern dengan populasi 100.000 ekor, menghasilkan 90.000 butir telur segar berkualitas premium setiap hari.",
};

export default function Farm() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#e07a5f] via-[#d66a4f] to-[#c25a3f]" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[url('/images/farm-hero.jpg')] bg-cover bg-center" />
        </div>

        {/* Decorative blobs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#f2cc8f]/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#52b788]/20 rounded-full blur-3xl animate-blob animation-delay-2000" />

        <div className="relative z-10 text-center px-4">
          <span className="inline-block px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full text-[#f2cc8f] text-sm font-bold mb-6 border border-white/20">
            Layer Farm
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-6 leading-tight">
            Peternakan Ayam Petelur
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Subsidiary Royal Superfeed - Telur segar berkualitas premium
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-24 bg-gradient-to-br from-[#fef9f3] via-[#fef4e6] to-[#fef9f3] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#f2cc8f]/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#52b788]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader
                subtitle="Layer Farm"
                title="Fasilitas Peternakan Modern"
                description={BUSINESS_UNITS[1].description}
                align="left"
              />
              <p className="text-[#2d2a26]/60 leading-relaxed mb-6 text-lg">
                Peternakan ayam petelur Royal Superfeed berlokasi di kawasan dengan lingkungan
                asri dan jauh dari permukiman penduduk. Kami menerapkan sistem biosecurity ketat
                untuk mencegah kontaminasi dan penyakit.
              </p>
              <p className="text-[#2d2a26]/60 leading-relaxed mb-8 text-lg">
                Dengan populasi 100.000 ekor ayam petelur, kami memproduksi sekitar 90.000 butir
                telur segar setiap hari. Telur dipanen secara berkala, dibersihkan, disortir
                berdasarkan ukuran dan kualitas, kemudian didistribusikan dalam kondisi segar.
              </p>
            </div>
            <div className="relative h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#f2cc8f]/30 to-[#e07a5f]/20 z-10" />
              <Image
                src="/images/farm-aerial.jpg"
                alt="Farm Aerial View"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            <div className="text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl font-black text-[#e07a5f] mb-3">100K</div>
              <div className="text-[#2d2a26]/60 font-semibold text-sm uppercase tracking-wider">Populasi Ayam</div>
            </div>
            <div className="text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl font-black text-[#e07a5f] mb-3">90K</div>
              <div className="text-[#2d2a26]/60 font-semibold text-sm uppercase tracking-wider">Telur/Hari</div>
            </div>
            <div className="text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl font-black text-[#e07a5f] mb-3">5 Ha</div>
              <div className="text-[#2d2a26]/60 font-semibold text-sm uppercase tracking-wider">Luas Fasilitas</div>
            </div>
            <div className="text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl font-black text-[#e07a5f] mb-3">90%</div>
              <div className="text-[#2d2a26]/60 font-semibold text-sm uppercase tracking-wider">Hen House Production</div>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Stages */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Proses Produksi"
            title="Tahapan Peternakan"
            description="Dari DOC (Day Old Chick) hingga produksi telur, setiap tahap dipantau dengan ketat untuk hasil optimal."
          />

          <div className="space-y-8">
            {FARM_OPERATIONS.stages.map((stage, index) => (
              <div
                key={stage.title}
                className="group bg-gradient-to-br from-[#fef9f3] to-[#fef4e6] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  <div className="relative h-64 lg:h-80 order-2 lg:order-1">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#f2cc8f]/30 to-[#e07a5f]/20 z-10" />
                    <Image
                      src={stage.image}
                      alt={stage.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center order-1 lg:order-2">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#e07a5f] to-[#d66a4f] rounded-full flex items-center justify-center text-white font-black text-xl shadow-lg">
                        {index + 1}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-black text-[#2d2a26]">{stage.title}</h3>
                    </div>
                    <p className="text-[#2d2a26]/60 leading-relaxed text-lg">{stage.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-br from-[#fef9f3] via-[#f4f1de] to-[#e8f5e9] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f2cc8f]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Keunggulan"
            title="Fasilitas & Teknologi Modern"
            description="Kami menginvestasikan teknologi terbaik untuk kesejahteraan ayam dan kualitas telur optimal."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-16 h-16 bg-gradient-to-br from-[#4a9dc4] to-[#2d6a4f] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Thermometer className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Climate Control</h3>
              <p className="text-[#2d2a26]/60 text-sm leading-relaxed">
                Sistem ventilasi dan kontrol suhu otomatis untuk kenyamanan ayam optimal.
              </p>
            </div>

            <div className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-16 h-16 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Auto Feeding</h3>
              <p className="text-[#2d2a26]/60 text-sm leading-relaxed">
                Sistem feeding otomatis dengan sensor untuk distribusi pakan merata dan efisien.
              </p>
            </div>

            <div className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-16 h-16 bg-gradient-to-br from-[#2d6a4f] to-[#1b4332] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Biosecurity</h3>
              <p className="text-[#2d2a26]/60 text-sm leading-relaxed">
                Protokol keamanan hayati ketat dengan disinfeksi rutin dan akses terbatas.
              </p>
            </div>

            <div className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-16 h-16 bg-gradient-to-br from-[#e07a5f] to-[#d66a4f] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#e07a5f]/30">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Animal Welfare</h3>
              <p className="text-[#2d2a26]/60 text-sm leading-relaxed">
                Kesejahteraan ayam menjadi prioritas dengan kepadatan kandang yang sesuai standar.
              </p>
            </div>

            <div className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-16 h-16 bg-gradient-to-br from-[#f2cc8f] to-[#e07a5f] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#e07a5f]/30">
                <Egg className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Egg Processing</h3>
              <p className="text-[#2d2a26]/60 text-sm leading-relaxed">
                Fasilitas cleaning, grading, dan packing telur dengan standar higiene tinggi.
              </p>
            </div>

            <div className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-16 h-16 bg-gradient-to-br from-[#52b788] to-[#40916c] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Expert Team</h3>
              <p className="text-[#2d2a26]/60 text-sm leading-relaxed">
                Didukung oleh veterinari dan teknisi berpengalaman dalam poultry farming.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Egg Quality Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative h-48 rounded-2xl overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#f2cc8f]/30 to-[#e07a5f]/20 z-10" />
                  <Image
                    src="/images/fresh-eggs.jpg"
                    alt="Fresh Eggs"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="relative h-48 rounded-2xl overflow-hidden group mt-8">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#f2cc8f]/30 to-[#e07a5f]/20 z-10" />
                  <Image
                    src="/images/egg-grading.jpg"
                    alt="Egg Grading"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="relative h-48 rounded-2xl overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#f2cc8f]/30 to-[#e07a5f]/20 z-10" />
                  <Image
                    src="/images/egg-packing.jpg"
                    alt="Egg Packing"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="relative h-48 rounded-2xl overflow-hidden group mt-8">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#f2cc8f]/30 to-[#e07a5f]/20 z-10" />
                  <Image
                    src="/images/egg-quality.jpg"
                    alt="Quality Check"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-block px-5 py-2 bg-gradient-to-r from-[#f2cc8f]/10 to-[#e07a5f]/10 rounded-full text-[#e07a5f] text-sm font-bold mb-6 border border-[#e07a5f]/30">
                Kualitas Premium
              </span>
              <h2 className="text-4xl sm:text-5xl font-black text-[#2d2a26] mb-8 leading-tight">
                Kualitas Telur Premium
              </h2>
              <p className="text-[#2d2a26]/60 leading-relaxed mb-8 text-lg">
                Telur dari Royal Superfeed Farm memiliki kualitas premium dengan ciri-ciri:
              </p>
              <ul className="space-y-4">
                {[
                  "Cangkang kuat dan bersih tanpa retak",
                  "Kuning telur berwarna oranye cerah",
                  "Putih telur kental dan jernih",
                  "Segar dengan daya simpan optimal",
                  "Bebas dari bakteri patogen",
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-4 p-4 bg-gradient-to-br from-[#fef9f3] to-[#fef4e6] rounded-2xl">
                    <div className="w-7 h-7 bg-gradient-to-br from-[#e07a5f] to-[#d66a4f] rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-[#2d2a26] font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-24 bg-gradient-to-br from-[#fef9f3] via-[#f4f1de] to-[#e8f5e9] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f2cc8f]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Keberlanjutan"
            title="Peternakan Ramah Lingkungan"
            description="Kami berkomitmen untuk menjalankan operasi peternakan yang berkelanjutan dan bertanggung jawab terhadap lingkungan."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Leaf className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Waste Management</h3>
              <p className="text-[#2d2a26]/60 text-sm">
                Pengolahan kotoran ayam menjadi pupuk organik berkualitas tinggi.
              </p>
            </div>

            <div className="group text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-[#f2cc8f] to-[#e07a5f] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#e07a5f]/30">
                <Sun className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Solar Energy</h3>
              <p className="text-[#2d2a26]/60 text-sm">
                Panel surya untuk mengurangi konsumsi listrik dari jaringan.
              </p>
            </div>

            <div className="group text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-[#4a9dc4] to-[#2d6a4f] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Droplet className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Water Conservation</h3>
              <p className="text-[#2d2a26]/60 text-sm">
                Sistem daur ulang air untuk efisiensi konsumsi air.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Tour CTA */}
      <section className="py-24 bg-gradient-to-br from-[#0c0d08] via-[#1a1710] to-[#0c0d08] relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-[#d4a847]/30 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#4a8c42]/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-[#d4a847]/20 rounded-full text-[#d4a847] text-sm font-bold mb-6 border border-[#d4a847]/30">
            <Play className="w-4 h-4" />
            <span>Interactive 3D Experience</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 leading-tight">
            Tur Virtual 3D Kandang
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Jelajahi fasilitas kandang kami secara interaktif dengan teknologi 3D.
            Lihat langsung bagaimana telur diproduksi dan dikumpulkan secara otomatis.
          </p>
          <a
            href="/farm-tour"
            className="inline-flex items-center gap-3 px-8 py-5 bg-gradient-to-r from-[#d4a847] to-[#4a8c42] hover:from-[#c49837] hover:to-[#3a7c32] text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-[#4a8c42]/30"
          >
            <Play className="w-5 h-5" />
            Mulai Tur 3D
          </a>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Tertarik dengan Produk Telur Kami?"
        description="Telur segar Royal Superfeed tersedia untuk distribusi rutin. Hubungi kami untuk informasi lebih lanjut."
        buttonText="Hubungi Kami"
        buttonHref="/contact"
      />
    </>
  );
}
