import Image from "next/image";
import { CheckCircle } from "lucide-react";

interface BusinessUnitCardProps {
  title: string;
  description: string;
  image: string;
  features: string[];
  index: number;
}

export default function BusinessUnitCard({
  title,
  description,
  image,
  features,
  index,
}: BusinessUnitCardProps) {
  const isEven = index % 2 === 0;

  return (
    <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-16`}>
      {/* Image */}
      <div className="w-full lg:w-1/2">
        <div className="relative h-80 sm:h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#52b788]/30 to-[#e07a5f]/20 z-10" />
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />

          {/* Floating badge */}
          <div className="absolute bottom-6 left-6 z-20 px-5 py-3 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-[#52b788] rounded-full animate-pulse" />
              <span className="text-sm font-bold text-[#2d6a4f]">Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="w-full lg:w-1/2 space-y-6">
        <div>
          <h3 className="text-3xl sm:text-4xl font-black text-[#2d2a26] mb-4 leading-tight">
            {title}
          </h3>
          <p className="text-[#2d2a26]/60 leading-relaxed text-lg">{description}</p>
        </div>

        <ul className="space-y-4">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
              <div className="w-8 h-8 bg-gradient-to-br from-[#52b788] to-[#2d6a4f] rounded-xl flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <span className="text-[#2d2a26] font-semibold">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
