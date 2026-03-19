"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface ScrollImageProps {
  src: string;
  alt: string;
  className?: string;
  animationType?: "fade-up" | "fade-down" | "fade-left" | "fade-right" | "scale-up" | "rotate" | "float";
  threshold?: number;
  priority?: boolean;
  width?: number;
  height?: number;
}

export default function ScrollImage({
  src,
  alt,
  className = "",
  animationType = "fade-up",
  threshold = 0.1,
  priority = false,
  width,
  height,
}: ScrollImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold]);

  const animationClasses = {
    "fade-up": "opacity-0 translate-y-20",
    "fade-down": "opacity-0 -translate-y-20",
    "fade-left": "opacity-0 translate-x-20",
    "fade-right": "opacity-0 -translate-x-20",
    "scale-up": "opacity-0 scale-50",
    "rotate": "opacity-0 rotate-12 scale-90",
    "float": "opacity-0 translate-y-10",
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${className} ${
        isVisible ? "opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0" : animationClasses[animationType]
      }`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-contain ${animationType === "float" && isVisible ? "animate-float" : ""}`}
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  );
}
