import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, Clock, ArrowRight, Youtube, MessageCircle } from "lucide-react";
import { COMPANY, CONTACT, SOCIAL, NAVIGATION } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1b4332] text-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#52b788]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#e07a5f]/10 rounded-full blur-3xl" />

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="relative w-12 h-12">
                <Image
                  src="/images/logo.png"
                  alt="Royal Superfeed Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-white font-black text-lg tracking-tight">{COMPANY.name}</h3>
                <p className="text-xs text-[#f2cc8f] font-semibold tracking-wider uppercase">{COMPANY.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              {COMPANY.description}
            </p>
            <div className="flex space-x-3">
              <a
                href={SOCIAL.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-white/10 hover:bg-[#52b788] rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-white/10 hover:bg-[#52b788] rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={SOCIAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-white/10 hover:bg-[#52b788] rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#f2cc8f] font-bold mb-6 text-lg">Tautan Cepat</h4>
            <ul className="space-y-3">
              {NAVIGATION.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-300 hover:text-[#52b788] transition-all duration-300 flex items-center group"
                  >
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-[#f2cc8f] font-bold mb-6 text-lg">Kontak Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <div className="w-9 h-9 bg-[#52b788]/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-[#52b788]" />
                </div>
                <span className="text-sm text-gray-300">{CONTACT.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-9 h-9 bg-[#52b788]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-[#52b788]" />
                </div>
                <span className="text-sm text-gray-300">{CONTACT.phone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-9 h-9 bg-[#52b788]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-4 h-4 text-[#52b788]" />
                </div>
                <a href={`https://wa.me/${CONTACT.whatsapp.replace(/\+/g, '').replace(/\s/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-300 hover:text-[#52b788] transition-colors">
                  {CONTACT.whatsapp}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-9 h-9 bg-[#52b788]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-[#52b788]" />
                </div>
                <span className="text-sm text-gray-300">{CONTACT.email}</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-9 h-9 bg-[#52b788]/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock className="w-4 h-4 text-[#52b788]" />
                </div>
                <span className="text-sm text-gray-300">{CONTACT.hours}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h4 className="text-[#f2cc8f] font-bold mb-6 text-lg">Mulai Berkolaborasi</h4>
            <p className="text-sm text-gray-300 mb-4">
              Siap untuk meningkatkan kualitas peternakan Anda? Hubungi kami sekarang.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#52b788] to-[#2d6a4f] hover:from-[#52b788]/90 hover:to-[#2d6a4f]/90 text-white rounded-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Hubungi Kami
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              &copy; {currentYear} <span className="text-[#52b788] font-semibold">{COMPANY.name}</span>. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="#" className="text-sm text-gray-400 hover:text-[#52b788] transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-gray-400 hover:text-[#52b788] transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
