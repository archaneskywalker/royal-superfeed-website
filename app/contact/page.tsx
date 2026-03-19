"use client";

import { useState } from "react";
import SectionHeader from "@/sections/SectionHeader";
import { CONTACT } from "@/lib/constants";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        subject: "",
        message: "",
      });
    }, 3000);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4a9dc4] via-[#2d6a4f] to-[#1b4332]" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[url('/images/contact-hero.jpg')] bg-cover bg-center" />
        </div>

        {/* Decorative blobs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#f2cc8f]/20 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#e07a5f]/15 rounded-full blur-3xl animate-blob animation-delay-2000" />

        <div className="relative z-10 text-center px-4">
          <span className="inline-block px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full text-[#f2cc8f] text-sm font-bold mb-6 border border-white/20">
            💬 Hubungi Kami
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-6 leading-tight">
            Kontak
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Kami siap melayani kebutuhan dan pertanyaan Anda
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 bg-gradient-to-br from-[#fef9f3] via-[#f4f1de] to-[#e8f5e9] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f2cc8f]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
                <h2 className="text-3xl font-black text-[#2d2a26] mb-2">
                  Kirim Pesan
                </h2>
                <p className="text-[#2d2a26]/60 mb-8">
                  Isi formulir di bawah ini dan tim kami akan segera menghubungi Anda.
                </p>

                {isSubmitted ? (
                  <div className="flex items-center justify-center py-16">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#2d6a4f]/30">
                        <CheckCircle className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-2xl font-black text-[#2d2a26] mb-3">
                        Pesan Terkirim!
                      </h3>
                      <p className="text-[#2d2a26]/60">
                        Terima kasih telah menghubungi kami. Tim kami akan segera merespons.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-bold text-[#2d2a26] mb-2">
                          Nama Lengkap *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-5 py-4 bg-[#fef9f3] border-2 border-[#f2cc8f]/30 rounded-xl focus:ring-2 focus:ring-[#52b788] focus:border-transparent transition-all text-[#2d2a26] font-medium"
                          placeholder="John Doe"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-bold text-[#2d2a26] mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-5 py-4 bg-[#fef9f3] border-2 border-[#f2cc8f]/30 rounded-xl focus:ring-2 focus:ring-[#52b788] focus:border-transparent transition-all text-[#2d2a26] font-medium"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-bold text-[#2d2a26] mb-2">
                          Nomor Telepon
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-5 py-4 bg-[#fef9f3] border-2 border-[#f2cc8f]/30 rounded-xl focus:ring-2 focus:ring-[#52b788] focus:border-transparent transition-all text-[#2d2a26] font-medium"
                          placeholder="+62 xxx xxxx xxxx"
                        />
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-sm font-bold text-[#2d2a26] mb-2">
                          Nama Perusahaan
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-5 py-4 bg-[#fef9f3] border-2 border-[#f2cc8f]/30 rounded-xl focus:ring-2 focus:ring-[#52b788] focus:border-transparent transition-all text-[#2d2a26] font-medium"
                          placeholder="PT. Contoh"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-bold text-[#2d2a26] mb-2">
                        Subjek *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-5 py-4 bg-[#fef9f3] border-2 border-[#f2cc8f]/30 rounded-xl focus:ring-2 focus:ring-[#52b788] focus:border-transparent transition-all text-[#2d2a26] font-medium"
                      >
                        <option value="">Pilih Subjek</option>
                        <option value="products">Informasi Produk</option>
                        <option value="partnership">Kemitraan Bisnis</option>
                        <option value="distribution">Distribusi</option>
                        <option value="support">Dukungan Teknis</option>
                        <option value="other">Lainnya</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-bold text-[#2d2a26] mb-2">
                        Pesan *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-5 py-4 bg-[#fef9f3] border-2 border-[#f2cc8f]/30 rounded-xl focus:ring-2 focus:ring-[#52b788] focus:border-transparent transition-all text-[#2d2a26] font-medium resize-none"
                        placeholder="Tuliskan pesan Anda di sini..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-6 py-5 bg-gradient-to-r from-[#52b788] to-[#2d6a4f] hover:from-[#40916c] hover:to-[#1b4332] disabled:from-gray-400 disabled:to-gray-500 text-white rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-[1.02] shadow-xl shadow-[#2d6a4f]/30 flex items-center justify-center"
                    >
                      {isSubmitting ? (
                        <span>Mengirim...</span>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Kirim Pesan
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl shadow-xl p-8">
                <h3 className="text-2xl font-black text-[#2d2a26] mb-8">
                  Informasi Kontak
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#2d6a4f]/30">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2d2a26] mb-1">Alamat</h4>
                      <p className="text-sm text-[#2d2a26]/60">{CONTACT.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#2d6a4f]/30">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2d2a26] mb-1">Telepon</h4>
                      <p className="text-sm text-[#2d2a26]/60">{CONTACT.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#2d6a4f]/30">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2d2a26] mb-1">Email</h4>
                      <p className="text-sm text-[#2d2a26]/60">{CONTACT.email}</p>
                      <p className="text-xs text-[#2d2a26]/50">Sales: {CONTACT.sales}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#2d6a4f]/30">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2d2a26] mb-1">Jam Operasional</h4>
                      <p className="text-sm text-[#2d2a26]/60">{CONTACT.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="relative h-64">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.26149919596!2d110.421797!3d-6.993889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e708b51103a987f%3A0x284871088e52c612!2sSemarang%2C%20Semarang%20City%2C%20Central%20Java!5e0!3m2!1sen!2sid!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm text-[#2d2a26]/60 text-center">
                    Lokasi pabrik dan kantor pusat kami di Jawa Tengah
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Contact Options */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Layanan Pelanggan"
            title="Kanal Komunikasi Lainnya"
            description="Selain formulir kontak, Anda juga dapat menghubungi kami melalui berbagai kanal berikut."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group text-center p-10 bg-gradient-to-br from-[#fef9f3] to-[#e8f5e9] rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Phone className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-black text-[#2d2a26] mb-3">Telepon Langsung</h3>
              <p className="text-[#2d2a26]/60 mb-4">
                Hubungi kami langsung untuk respons cepat
              </p>
              <a href={`tel:${CONTACT.phone}`} className="text-[#52b788] font-bold hover:text-[#2d6a4f] transition-colors text-lg">
                {CONTACT.phone}
              </a>
            </div>

            <div className="group text-center p-10 bg-gradient-to-br from-[#fef9f3] to-[#e8f5e9] rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-[#4a9dc4] to-[#2d6a4f] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#2d6a4f]/30">
                <Mail className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-black text-[#2d2a26] mb-3">Email</h3>
              <p className="text-[#2d2a26]/60 mb-4">
                Kirim email untuk inquiry detail
              </p>
              <a href={`mailto:${CONTACT.email}`} className="text-[#4a9dc4] font-bold hover:text-[#2d6a4f] transition-colors text-lg">
                {CONTACT.email}
              </a>
            </div>

            <div className="group text-center p-10 bg-gradient-to-br from-[#fef9f3] to-[#fef4e6] rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 card-hover">
              <div className="w-20 h-20 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#25D366]/30">
                <MessageCircle className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-black text-[#2d2a26] mb-3">WhatsApp</h3>
              <p className="text-[#2d2a26]/60 mb-4">
                Chat langsung untuk respons cepat
              </p>
              <a href={`https://wa.me/${CONTACT.whatsapp.replace(/\+/g, '').replace(/\s/g, '')}`} className="text-[#25D366] font-bold hover:text-[#128C7E] transition-colors text-lg">
                {CONTACT.whatsapp}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
