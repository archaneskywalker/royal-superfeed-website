import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Star } from "lucide-react";

interface ProductCardProps {
  name: string;
  category: string;
  description: string;
  benefits: string[];
  image: string;
  target: string;
  slug: string;
}

export default function ProductCard({
  name,
  category,
  description,
  benefits,
  image,
  target,
  slug,
}: ProductCardProps) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 card-hover" id={slug}>
      {/* Image Section */}
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#52b788]/30 to-[#e07a5f]/20 z-10" />
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />

        {/* Category Badge */}
        <div className="absolute top-4 right-4 z-20">
          <span className="px-4 py-2 bg-white/95 backdrop-blur-sm rounded-full text-xs font-bold text-[#2d6a4f] shadow-lg">
            {category}
          </span>
        </div>

        {/* Rating */}
        <div className="absolute bottom-4 left-4 z-20 flex items-center space-x-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} className="w-4 h-4 fill-[#f2cc8f] text-[#f2cc8f]" />
          ))}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <h3 className="text-2xl font-black text-[#2d2a26] mb-2 group-hover:text-[#2d6a4f] transition-colors">
          {name}
        </h3>
        <p className="text-[#2d2a26]/60 text-sm mb-4 line-clamp-2 leading-relaxed">
          {description}
        </p>

        {/* Target Info */}
        <div className="flex items-center space-x-2 mb-5 px-4 py-2 bg-[#fef9f3] rounded-xl">
          <div className="w-2 h-2 bg-[#e07a5f] rounded-full" />
          <span className="text-xs font-semibold text-[#2d2a26]/70">{target}</span>
        </div>

        {/* Benefits */}
        <ul className="space-y-2 mb-6">
          {benefits.slice(0, 3).map((benefit, index) => (
            <li key={index} className="flex items-start text-sm text-[#2d2a26]/70">
              <div className="w-5 h-5 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="ml-3">{benefit}</span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Link
          href={`/products#${slug}`}
          className="flex items-center justify-center w-full px-4 py-4 bg-gradient-to-r from-[#2d6a4f] to-[#52b788] hover:from-[#1b4332] hover:to-[#40916c] text-white rounded-xl font-bold transition-all duration-300 transform group-hover:scale-[1.02] shadow-lg shadow-[#2d6a4f]/20"
        >
          Detail Produk
          <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
