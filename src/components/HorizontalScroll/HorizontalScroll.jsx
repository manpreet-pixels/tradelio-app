"use client";

import { useEffect, useRef, useState } from "react";

export default function HorizontalScroll() {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate scroll progress when section is in view
      if (rect.top < windowHeight && rect.bottom > 0) {
        const scrolled = windowHeight - rect.top;
        const total = windowHeight + rect.height;
        const progress = Math.min(Math.max(scrolled / total, 0), 1);
        targetProgressRef.current = progress;
      }
    };

    // Smooth animation loop
    const animate = () => {
      const current = currentProgressRef.current;
      const target = targetProgressRef.current;

      // Smooth interpolation (adjust 0.1 for faster/slower smoothing)
      const smoothing = 0.1;
      const newProgress = current + (target - current) * smoothing;

      currentProgressRef.current = newProgress;
      setScrollProgress(newProgress);

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  // Calculate transform values - all images move in the same direction
  const getTransform = () => {
    // Start from right (100%) and move to left (-50%) as user scrolls
    const movement = scrollProgress * 150; // Total movement distance
    return `translateX(${100 - movement}%)`;
  };

  const images = [
    {
      src: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=800&h=600&fit=crop",
      alt: "Business professional on phone",
    },
    {
      src: "https://images.unsplash.com/photo-1530041539828-114de669390e?w=800&h=600&fit=crop",
      alt: "Veterinarian with puppy",
    },
    {
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
      alt: "Smiling professional",
    },
    {
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
      alt: "Smiling professional",
    },
    {
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
      alt: "Smiling professional",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative pt-0 pb-10 lg:pt-10 lg:pb-20 overflow-hidden"
    >
      <div className="relative h-[250px] md:h-[500px] lg:h-[600px]">
          <div className="flex items-center justify-center h-full">
            {images.map((image, index) => (
              <div
                key={index}
                className="relative flex-shrink-0 w-[45%] lg:w-[35%] h-[200px] md:h-[400px] lg:h-[650px]"
                style={{
                  transform: getTransform(),
                  willChange: "transform",
                }}
              >
                <div className="relative w-full h-full overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
              </div>
            ))}
          </div>
        </div>
    </section>
  );
}
