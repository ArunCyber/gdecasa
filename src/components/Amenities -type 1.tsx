import { useState } from "react";
import {
  Waves,
  Utensils,
  Wifi,
  Car,
  Leaf,
  Sailboat,
  TreePalm,
  Sparkles,
  Coffee,
  Wind,
} from "lucide-react";

const amenities = [
  {
    icon: Waves,
    title: "Private Pool Access",
    description: "Select villas feature exclusive private pools for ultimate relaxation.",
  },
  {
    icon: Utensils,
    title: "Kerala Cuisine",
    description: "Authentic home-cooked meals prepared with local spices and fresh ingredients.",
  },
  {
    icon: TreePalm,
    title: "Near Varkala Cliff",
    description: "Just 500 meters from the famous Varkala cliff with stunning Arabian Sea views.",
  },
  {
    icon: Sparkles,
    title: "Ayurveda Spa",
    description: "Traditional Ayurvedic treatments and rejuvenating massage therapies.",
  },
  {
    icon: Coffee,
    title: "Breakfast Included",
    description: "Start your day with a delicious Kerala breakfast served on your balcony.",
  },
  {
    icon: Leaf,
    title: "Mangrove Cruise",
    description: "Guided boat cruises through scenic mangroves, offering a peaceful nature experience.",
  },
  {
    icon: Wind,
    title: "Paragliding",
    description: "Enjoy thrilling paragliding rides with certified instructors and panoramic views.",
  },
  {
    icon: Sailboat,
    title: "Parasailing",
    description: "Enjoy an exhilarating parasailing experience with breathtaking aerial views.",
  },
];

const Amenities = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleClick = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="amenities" className="py-24 bg-primary overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-sans text-gold text-sm tracking-[0.25em] uppercase mb-4">
            What We Offer
          </p>
          <h2 className="font-serif text-primary-foreground text-4xl md:text-5xl font-semibold mb-6">
            Amenities & Services
          </h2>
          <p className="font-sans text-primary-foreground/80 text-lg">
            Every detail has been thoughtfully curated to ensure your stay is
            comfortable, memorable, and authentically Kerala.
          </p>
        </div>

        {/* Grid */}
        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {amenities.map((amenity, index) => {
            const isActive = activeIndex === index;
            const isLeft = activeIndex !== null && index < activeIndex;
            const isRight = activeIndex !== null && index > activeIndex;

            return (
              <div
                key={amenity.title}
                onClick={() => handleClick(index)}
                className={`
                  cursor-pointer text-center p-6 rounded-xl
                  transition-all duration-700 ease-in-out
                  bg-primary-foreground/5
                  hover:bg-primary-foreground/10
                  ${isActive ? "scale-125 z-20 bg-primary-foreground/15" : ""}
                  ${
                    isLeft
                      ? "-translate-x-24 opacity-30 blur-sm rotate-[-3deg]"
                      : ""
                  }
                  ${
                    isRight
                      ? "translate-x-24 opacity-30 blur-sm rotate-[3deg]"
                      : ""
                  }
                `}
              >
                <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-gold/20 flex items-center justify-center transition-transform duration-300">
                  <amenity.icon className="w-8 h-8 text-gold" />
                </div>

                <h3 className="font-serif text-primary-foreground text-xl font-semibold mb-3">
                  {amenity.title}
                </h3>

                <p className="font-sans text-primary-foreground/70 text-sm leading-relaxed">
                  {amenity.description}
                </p>

                {/* Expanded content */}
                {isActive && (
                  <div className="mt-4 text-primary-foreground/80 text-sm animate-fadeIn">
                    <p>
                      Experience this premium amenity designed to enhance your
                      stay with comfort, elegance, and local charm.
                    </p>
                    <button
                      className="mt-4 px-4 py-2 text-sm border border-gold text-gold rounded-md hover:bg-gold hover:text-primary transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveIndex(null);
                      }}
                    >
                      Close
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Amenities;