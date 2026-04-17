// src/components/Hero/Hero.jsx
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const slides = [
  {
    id: 1,
    badge: "Mega Sale",
    title: "Fashion That\nSpeaks Volumes",
    sub: "Up to 70% off on top fashion brands. Limited time only!",
    cta: "Shop Fashion",
    href: "/category/fashion",
    emoji: "👗",
    gradient: "linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #c084fc 100%)",
  },
  {
    id: 2,
    badge: "New Arrivals",
    title: "Glow Up Your\nSkincare Routine",
    sub: "Premium beauty & skincare products, hand-picked by Rubs",
    cta: "Shop Beauty",
    href: "/category/beauty",
    emoji: "✨",
    gradient: "linear-gradient(135deg, #db2777 0%, #ec4899 50%, #f472b6 100%)",
  },
  {
    id: 3,
    badge: "Electronics Week",
    title: "Tech Deals You\nCan't Miss",
    sub: "Smartphones, laptops, earbuds — best prices guaranteed",
    cta: "Shop Electronics",
    href: "/category/electronics",
    emoji: "📱",
    gradient: "linear-gradient(135deg, #4f46e5 0%, #6366f1 50%, #818cf8 100%)",
  },
  {
    id: 4,
    badge: "Cosy Living",
    title: "Décor That\nFeels Like Home",
    sub: "Artisan decorative picks curated for every style",
    cta: "Shop Decor",
    href: "/category/decorative",
    emoji: "🏮",
    gradient: "linear-gradient(135deg, #c05a2a 0%, #d97706 50%, #fbbf24 100%)",
  },
  {
    id: 5,
    badge: "Fresh Picks",
    title: "Groceries Worth\nCooking With",
    sub: "Organic staples, superfoods, and pantry essentials",
    cta: "Shop Groceries",
    href: "/category/groceries",
    emoji: "🛒",
    gradient: "linear-gradient(135deg, #166534 0%, #16a34a 50%, #4ade80 100%)",
  },
  {
    id: 6,
    badge: "Page Turners",
    title: "Books That\nStay With You",
    sub: "Bestsellers, hidden gems, and everything in between",
    cta: "Shop Books",
    href: "/category/books",
    emoji: "📚",
    gradient: "linear-gradient(135deg, #92400e 0%, #b45309 50%, #d97706 100%)",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
    <section className="relative w-full h-[480px] overflow-hidden">

      {/* Sliding track */}
      <div
        className="flex h-full transition-transform duration-[600ms] ease-[cubic-bezier(0.56,0.03,0.12,1)] will-change-transform"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="flex-shrink-0 w-full h-full flex items-center"
            style={{ background: slide.gradient }}
          >
            <div className="w-full max-w-7xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center justify-between gap-8 py-10 md:py-0">

              {/* Text */}
              <div className="flex flex-col items-center md:items-start gap-4 text-center md:text-left flex-1">
                <span className="inline-block bg-white/25 backdrop-blur-sm text-white text-xs font-medium uppercase tracking-widest px-4 py-1.5 rounded-full border border-white/35">
                  {slide.badge}
                </span>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight whitespace-pre-line">
                  {slide.title}
                </h1>
                <p className="text-white/85 text-base leading-relaxed max-w-sm">
                  {slide.sub}
                </p>
                <Link
                  to={slide.href}
                  className="inline-flex items-center gap-2 bg-white text-gray-900 font-semibold text-sm px-6 py-3 rounded-xl shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200"
                >
                  {slide.cta} <ArrowRight size={17} />
                </Link>
              </div>

              {/* Emoji */}
              <div className="flex-shrink-0">
                <div
                  className="w-44 h-44 md:w-56 md:h-56 rounded-full bg-white/15 backdrop-blur-md border-2 border-white/25 flex items-center justify-center"
                  style={{ animation: "heroFloat 3.5s ease-in-out infinite" }}
                >
                  <span className="text-7xl md:text-8xl select-none leading-none">
                    {slide.emoji}
                  </span>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Left arrow */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/35 text-white flex items-center justify-center hover:bg-white/35 hover:scale-105 transition-all duration-200"
      >
        <ChevronLeft size={22} />
      </button>

      {/* Right arrow */}
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/35 text-white flex items-center justify-center hover:bg-white/35 hover:scale-105 transition-all duration-200"
      >
        <ChevronRight size={22} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full border-none transition-all duration-300 ${
              i === current ? "bg-white w-6" : "bg-white/45 w-2 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      {/* Float keyframe */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-12px); }
        }
      `}</style>

    </section>
  );
};

export default Hero;