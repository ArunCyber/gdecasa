import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

import hero1 from "@/assets/hero-decasa-banner.jpg";
import hero2 from "@/assets/hero-decasa-banner-2.jpg";
import hero3 from "@/assets/hero-decasa-banner-3.jpg";

const images = [hero1, hero2, hero3];

const zoomDirections = [
  "center",
  // "left",
  // "right",
  // "top",
  // "bottom",
]

const getZoomStyle = (direction, duration) => {
  let transformOrigin = "center";

  switch (direction) {
    case "left":
      transformOrigin = "left center";
      break;
    case "right":
      transformOrigin = "right center";
      break;
    case "top":
      transformOrigin = "center top";
      break;
    case "bottom":
      transformOrigin = "center bottom";
      break;
    default:
      transformOrigin = "center";
  }

  return {
    transformOrigin,
    animation: `zoomIn ${duration}ms linear forwards`,
  };
};

const SLIDE_DURATION = 7000; // ms — same as your interval

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % images.length),
      SLIDE_DURATION        // 👈 matches zoom animation
    );

    return () => clearInterval(timer);
  }, []);

return (
  <section
    id="home"
    className="relative min-h-screen flex items-center justify-center overflow-hidden"
  >
    {/* 🔄 Zoom Slider */}
    <div className="absolute inset-0">
      {images.map((img, i) => {
        const zoom = zoomDirections[i % zoomDirections.length];
        const isActive = i === index;

        return (
          <div
            key={i}
            className={`
              absolute inset-0 bg-cover bg-center bg-no-repeat
              transition-all
              duration-1000
              ease-[cubic-bezier(0.4,0.0,0.2,1)]
              ${isActive ? "opacity-100 blur-0 scale-100" : "opacity-0 blur-sm scale-[1.02]"}
            `}
            style={{
              backgroundImage: `url(${img})`,
              transform: "scale(1.12)",
              ...(isActive ? getZoomStyle(zoom, SLIDE_DURATION) : {}),
            }}
          />
        );
      })}

      <div className="absolute inset-0 bg-gradient-to-b from-ocean-dark/60 via-ocean-dark/40 to-ocean-dark/70" />
    </div>

    {/* Content (unchanged) */}
    <div className="relative z-10 container mx-auto px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <p className="font-sans text-sand/90 text-sm md:text-base tracking-[0.3em] uppercase mb-6 animate-fade-up">
          Varkala, Kerala
        </p>

        <h1 className="font-serif text-sand text-5xl md:text-7xl lg:text-8xl font-semibold leading-tight mb-6 animate-fade-up delay-100">
          G' De CASA
        </h1>

        <p className="font-sans text-sand/85 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up delay-200">
          <strong>Where Quiet Luxury Finds Its Shore</strong>
          <br />
          Luxury Duplex Residences, just a stroll away from the unseen side of Varkala
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up delay-300">
          <a
            href="https://www.zotel.ai/hotels/g-de-casa-homestay"
            target="_blank"
            rel="noreferrer"
          >
            <Button variant="hero" size="xl">
              Reserve Your Stay
            </Button>
          </a>

          {/*<a href="#rooms">
            <Button variant="heroOutline" size="xl">
              Explore Rooms
            </Button>
          </a>*/}
        </div>
      </div>
    </div>

    {/* 🔘 Dot Indicators */}
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
      {images.map((_, i) => (
        <button
          key={i}
          onClick={() => setIndex(i)}
          className={`w-3 h-3 rounded-full transition-all ${
            index === i
              ? "bg-sand w-6"
              : "bg-sand/40 hover:bg-sand/70"
          }`}
        />
      ))}
    </div>
  </section>
);
};

export default Hero;
