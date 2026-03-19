import Image from "next/image";
import SectionHeader from "@/sections/SectionHeader";
import FeatureCard from "@/sections/FeatureCard";
import CTASection from "@/sections/CTASection";
import { QUALITY_INFO } from "@/lib/constants";
import { CheckCircle, Shield, Award, Leaf, Microscope, FileText, Zap, Target, Users } from "lucide-react";

export const metadata = {
  title: "Kualitas & Keberlanjutan - Royal Superfeed",
  description: "Komitmen Royal Superfeed terhadap quality assurance, standar nutrisi, biosecurity, dan praktik keberlanjutan dalam setiap aspek operasional.",
};

export default function Quality() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#52b788] via-[#2d6a4f] to-[#1b4332]" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[url('/images/quality-hero.jpg')] bg-cover bg-center" />
        </div>

        {/* Decorative blobs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#f2cc8f]/20 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#e07a5f]/15 rounded-full blur-3xl animate-blob animation-delay-2000" />

        <div className="relative z-10 text-center px-4">
          <span className="inline-block px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full text-[#f2cc8f] text-sm font-bold mb-6 border border-white/20">
            Komitmen Kami
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-6 leading-tight">
            Kualitas & Keberlanjutan
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Standar tertinggi dalam setiap produk
          </p>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-gradient-to-br from-[#fef9f3] via-[#f4f1de] to-[#e8f5e9] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f2cc8f]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Sertifikasi"
            title="Standar Internasional"
            description="Kami memegang sertifikasi dan standar internasional yang menjamin kualitas dan keamanan produk."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {QUALITY_INFO.certifications.map((cert) => (
              <div
                key={cert.name}
                className="group bg-gradient-to-br from-[#fef9f3] to-[#e8f5e9] rounded-3xl p-10 text-center shadow-lg hover:shadow-2xl transition-all duration-500 card-hover border border-[#52b788]/20"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                  <Award className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-black text-[#2d2a26] mb-3">{cert.name}</h3>
                <p className="text-[#2d2a26]/60">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Practices */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Praktik Kualitas"
            title="Pendekatan Holistik Kami"
            description="Kualitas dan keberlanjutan terintegrasi dalam setiap aspek operasional kami."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group bg-gradient-to-br from-[#fef9f3] to-[#e8f5e9] rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-16 h-16 bg-gradient-to-br from-[#4a9dc4] to-[#2d6a4f] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Quality Assurance</h3>
              <p className="text-[#2d2a26]/60 leading-relaxed text-sm">
                Setiap batch produk melalui pengujian laboratorium untuk memastikan kesesuaian dengan standar.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-[#fef9f3] to-[#e8f5e9] rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-16 h-16 bg-gradient-to-br from-[#52b788] to-[#40916c] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Microscope className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Nutritional Standards</h3>
              <p className="text-[#2d2a26]/60 leading-relaxed text-sm">
                Formulasi pakan dirancang oleh ahli nutrisi dengan standar NRC internasional.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-[#fef9f3] to-[#e8f5e9] rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-16 h-16 bg-gradient-to-br from-[#2d6a4f] to-[#1b4332] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Biosecurity</h3>
              <p className="text-[#2d2a26]/60 leading-relaxed text-sm">
                Protokol biosecurity ketat untuk mencegah kontaminasi dan penyakit.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-[#fef9f3] to-[#e8f5e9] rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-16 h-16 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#2d2a26] mb-3">Sustainability</h3>
              <p className="text-[#2d2a26]/60 leading-relaxed text-sm">
                Penggunaan bahan baku berkelanjutan dan pengelolaan limbah bertanggung jawab.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QA Process */}
      <section className="py-24 bg-gradient-to-br from-[#fef9f3] via-[#f4f1de] to-[#e8f5e9] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f2cc8f]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-5 py-2 bg-gradient-to-r from-[#52b788]/10 to-[#2d6a4f]/10 rounded-full text-[#2d6a4f] text-sm font-bold mb-6 border border-[#52b788]/30">
                🔬 Quality Control
              </span>
              <h2 className="text-4xl sm:text-5xl font-black text-[#2d2a26] mb-8 leading-tight">
                Proses Quality Assurance
              </h2>
              <p className="text-[#2d2a26]/60 leading-relaxed mb-10 text-lg">
                Setiap batch produk melalui rangkaian pengujian ketat di laboratorium kami
                untuk memastikan kesesuaian dengan standar nutrisi dan keamanan.
              </p>

              <div className="space-y-6">
                {[
                  { step: 1, title: "Raw Material Inspection", desc: "Pemeriksaan bahan baku incoming untuk memastikan kualitas dan keamanan" },
                  { step: 2, title: "In-Process Testing", desc: "Monitoring berkelanjutan selama proses produksi untuk konsistensi" },
                  { step: 3, title: "Final Product Analysis", desc: "Pengujian komprehensif produk akhir untuk parameter nutrisi" },
                  { step: 4, title: "Release & Traceability", desc: "Produk dirilis setelah semua parameter terpenuhi" },
                ].map((item) => (
                  <div key={item.step} className="flex items-start space-x-5 p-5 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#2d6a4f]/30">
                      <span className="text-white font-black text-lg">{item.step}</span>
                    </div>
                    <div>
                      <h4 className="font-black text-[#2d2a26] mb-1 text-lg">{item.title}</h4>
                      <p className="text-[#2d2a26]/60 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#52b788]/30 to-[#e07a5f]/20 z-10" />
              <Image
                src="/images/qa-lab.jpg"
                alt="Quality Assurance Lab"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Nutritional Standards */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Standar Nutrisi"
            title="Formulasi Berbasis Sains"
            description="Setiap formula pakan dirancang berdasarkan standar nutrisi internasional dan riset terkini."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group bg-gradient-to-br from-[#fef9f3] to-[#e8f5e9] rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="text-5xl font-black gradient-text mb-3 group-hover:scale-110 transition-transform duration-300">21-23%</div>
              <div className="text-[#2d2a26] font-bold mb-3">Protein Starter</div>
              <p className="text-[#2d2a26]/60 text-sm">
                Untuk pertumbuhan optimal anak ayam di fase awal
              </p>
            </div>

            <div className="group bg-gradient-to-br from-[#fef9f3] to-[#e8f5e9] rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="text-5xl font-black gradient-text mb-3 group-hover:scale-110 transition-transform duration-300">17-19%</div>
              <div className="text-[#2d2a26] font-bold mb-3">Protein Grower</div>
              <p className="text-[#2d2a26]/60 text-sm">
                Nutrisi seimbang untuk masa pertumbuhan
              </p>
            </div>

            <div className="group bg-gradient-to-br from-[#fef9f3] to-[#e8f5e9] rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="text-5xl font-black gradient-text mb-3 group-hover:scale-110 transition-transform duration-300">3.5-4%</div>
              <div className="text-[#2d2a26] font-bold mb-3">Kalsium Layer</div>
              <p className="text-[#2d2a26]/60 text-sm">
                Untuk cangkang telur kuat dan produksi optimal
              </p>
            </div>

            <div className="group bg-gradient-to-br from-[#fef9f3] to-[#e8f5e9] rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="text-5xl font-black gradient-text mb-3 group-hover:scale-110 transition-transform duration-300">100%</div>
              <div className="text-[#2d2a26] font-bold mb-3">NRC Standard</div>
              <p className="text-[#2d2a26]/60 text-sm">
                Sesuai standar National Research Council
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Biosecurity Measures */}
      <section className="py-24 bg-gradient-to-br from-[#2d6a4f] via-[#1b4332] to-[#0d281d] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#f2cc8f]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Biosecurity"
            title="Keamanan Hayati Ketat"
            description="Protokol biosecurity komprehensif untuk mencegah kontaminasi dan penyakit."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-colors">
              <div className="w-16 h-16 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#52b788]/30">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-white mb-3">Akses Terbatas</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Kontrol akses ketat ke area produksi dan peternakan dengan disinfeksi wajib.
              </p>
            </div>

            <div className="group bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-colors">
              <div className="w-16 h-16 bg-gradient-to-br from-[#f2cc8f] to-[#e07a5f] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#f2cc8f]/30">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-white mb-3">Sanitasi Rutin</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Jadwal disinfeksi dan sanitasi teratur untuk semua fasilitas.
              </p>
            </div>

            <div className="group bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-colors">
              <div className="w-16 h-16 bg-gradient-to-br from-[#4a9dc4] to-[#2d6a4f] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#4a9dc4]/30">
                <Microscope className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-black text-white mb-3">Health Monitoring</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Monitoring kesehatan hewan dan pengujian penyakit secara berkala.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Practices */}
      <section className="py-24 bg-gradient-to-br from-[#fef9f3] via-[#f4f1de] to-[#e8f5e9] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f2cc8f]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Keberlanjutan"
            title="Praktik Ramah Lingkungan"
            description="Kami berkomitmen untuk operasi bisnis yang berkelanjutan dan bertanggung jawab."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              {[
                { icon: Leaf, color: "from-[#52b788] to-[#2d6a4f]", title: "Pengelolaan Limbah", desc: "Limbah produksi dan kotoran ayam diolah menjadi pupuk organik berkualitas" },
                { icon: Zap, color: "from-[#f2cc8f] to-[#e07a5f]", title: "Efisiensi Energi", desc: "Panel surya dan peralatan hemat energi untuk mengurangi emisi karbon" },
                { icon: Target, color: "from-[#4a9dc4] to-[#2d6a4f]", title: "Konservasi Air", desc: "Sistem daur ulang air untuk meminimalkan konsumsi sumber daya air" },
                { icon: Users, color: "from-[#e07a5f] to-[#d66a4f]", title: "Kemitraan Lokal", desc: "Memberdayakan peternak lokal melalui program kemitraan dan pelatihan" },
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-5 p-6 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-[#2d2a26] mb-2">{item.title}</h3>
                    <p className="text-[#2d2a26]/60 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#52b788]/30 to-[#e07a5f]/20 z-10" />
              <Image
                src="/images/sustainability.jpg"
                alt="Sustainability Practices"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Pelajari Lebih Lanjut Tentang Standar Kami"
        description="Tim kami siap memberikan informasi detail tentang praktik kualitas dan keberlanjutan kami."
        buttonText="Hubungi Kami"
        buttonHref="/contact"
      />
    </>
  );
}
