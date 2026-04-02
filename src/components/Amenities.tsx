import { useState, useRef, useEffect } from "react";
import {
  Waves,
  Utensils,
  Leaf,
  Sailboat,
  TreePalm,
  Sparkles,
  Coffee,
  Wind,
  X,
  PartyPopper,
  House,
  HeartHandshake,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

// Images list
import poolImage from "@/assets/gdecasa-room-deluxe.jpg";
import roomDeluxe from "@/assets/hero-decasa-banner-2.jpg";
import amenitiesMangrove from "@/assets/amenities-mangrove.jpg";
import amenitiesSurfer from "@/assets/amenities-surfer.jpg";
import conferenceHall from "@/assets/conference-hall.jpg";



const amenities = [
  {
    icon: Waves,
    title: "Duplex Pool Room",
    description: "Select villas offer exclusive private pools for an elevated, uninterrupted escape.",
    mainContent: "Indulge in a thoughtfully designed luxury feature that enhances your stay with serenity, sophistication, and the essence of Kerala’s tranquil lifestyle.",
    images: [poolImage, roomDeluxe],
    specialities: ['Exclusive Retreat', 'Curated Experiences', '24/7 Concierge'],
    color: "from-[#4a4a1e]/20 to-[#373716]/10",
  },
  {
    icon: House,
    title: "Duplex Garden Room",
    description: "Select villas open into private garden spaces, offering a serene, nature-embraced escape.",
    mainContent: "Unwind in a thoughtfully designed luxury setting that blends open greens, refined comfort, and the calming rhythm of Kerala’s lush landscape.",
    images: [poolImage],
    specialities: ['Nature-Inspired Retreat', 'Curated Experiences', '24/7 Concierge'],
    color: "from-[#4a4a1e]/20 to-[#373716]/10",
  },
  {
    icon: PartyPopper,
    title: "Private Party / Event Space",
    description: "Exclusive rooftop space offers exclusive, customizable spaces designed for memorable celebrations and refined gatherings.",
    mainContent: "Host your moments in a thoughtfully curated setting that blends elegance, flexibility, and the vibrant spirit of Kerala’s hospitality.",
    images: [conferenceHall],
    specialities: ['Exclusive Venue', 'Curated Experiences', '24/7 Concierge'],
    color: "from-[#4a4a1e]/20 to-[#373716]/10",
  },
  {
    icon: Sparkles,
    title: "Ayurveda & Wellness Spa",
    description: "Premium wellness experiences offer holistic therapies rooted in authentic Ayurvedic traditions for complete rejuvenation.",
    mainContent: "Restore balance in a thoughtfully curated sanctuary that blends ancient healing wisdom, natural therapies, and Kerala’s timeless wellness heritage.",
    images: [roomDeluxe],
    specialities: ['Holistic Healing', 'Curated Experiences', '24/7 Concierge'],
    color: "from-[#4a4a1e]/20 to-[#373716]/10",
  },
  {
    icon: TreePalm,
    title: "Near Varkala Cliff",
    description: "Just moments away lies a quieter, untouched stretch of Varkala, offering discovery beyond the familiar paths.",
    mainContent: "Step into an experience where natural beauty, local charm, and peaceful exploration reveal a more intimate side of Kerala’s coastline.",
    images: [roomDeluxe],
    specialities: ['Hidden Trails', 'Curated Experiences', '24/7 Concierge'],
    color: "from-[#4a4a1e]/20 to-[#373716]/10",
  },
  {
    icon: HeartHandshake,
    title: "Family-Run Hospitality",
    description: "Care and warmth shape every experience, offering guests a genuinely personal and welcoming stay.",
    mainContent: "Feel at home in an environment where thoughtful service, heartfelt connections, and Kerala’s tradition of gracious hosting come together seamlessly.",
    images: [roomDeluxe],
    specialities: ['Personal Touch', 'Curated Experiences', '24/7 Concierge'],
    color: "from-[#4a4a1e]/20 to-[#373716]/10",
  },
  // {
  //   icon: Coffee,
  //   title: "Breakfast Included",
  //   description:
  //     "Start your day with a delicious Kerala breakfast served on your balcony.",
  //   mainContent: "Select villas offer exclusive private pools for an elevated, uninterrupted escape.",
  //   images: [poolImage],
  //   specialities: ['Exclusive Retreat', 'Curated Experiences', '24/7 Concierge'],
  //   color: "from-[#4a4a1e]/20 to-[#373716]/10",
  // },
  {
    icon: Leaf,
    title: "Mangrove Cruises",
    description: "Gentle waterways wind through lush mangroves, revealing a serene world rich in natural beauty and wildlife.",
    mainContent: "Drift through an experience where calm waters, verdant landscapes, and Kerala’s timeless backwater charm create moments of quiet wonder.",
    images: [amenitiesMangrove],
    specialities: ['Nature Immersion', 'Curated Experiences', '24/7 Concierge'],
    color: "from-[#4a4a1e]/20 to-[#373716]/10",
  },
  // {
  //   icon: Wind,
  //   title: "Paragliding",
  //   description:
  //     "Enjoy thrilling paragliding rides with certified instructors and panoramic views.",
  //   mainContent: "Select villas offer exclusive private pools for an elevated, uninterrupted escape.",
  //   images: [roomDeluxe],
  //   specialities: ['Exclusive Retreat', 'Curated Experiences', '24/7 Concierge'],
  //   color: "from-[#4a4a1e]/20 to-[#373716]/10",
  // },
  {
    icon: Sailboat,
    title: "Surfing Adventures",
    description: "Pristine waves and open shores offer thrilling surf experiences for both beginners and seasoned riders.",
    mainContent: "Ride the rhythm of the sea in an experience where energy, freedom, and Kerala’s coastal spirit come together effortlessly.",
    images: [amenitiesSurfer],
    specialities: ['Ocean Thrills', 'Curated Experiences', '24/7 Concierge'],
    color: "from-[#4a4a1e]/20 to-[#373716]/10",
  },
];

const Amenities = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentSlide(0);

    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setActiveIndex(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    
    // Prevent body scroll when modal is open
    if (activeIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = 'auto';
    };
  }, [activeIndex]);

  const activeAmenity = activeIndex !== null ? amenities[activeIndex] : null;

  const handleClick = (index: number) => {
    setActiveIndex(index);
  };

  useEffect(() => {
    if (activeIndex === null || activeAmenity.images.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === activeAmenity.images.length - 1 ? 0 : prev + 1));
    }, 4000); // Change slide every 4 seconds
    
    return () => clearInterval(interval);
  }, [activeIndex, activeAmenity?.images.length]);


  return (
    <section id="amenities" className="py-12 md:py-16 lg:py-24 bg-gradient-to-b from-primary via-primary/95 to-primary/90 overflow-hidden relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 lg:mb-20 px-2">
          <div className="inline-flex items-center justify-center gap-2 text-gold/90 text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.25em] uppercase mb-3 md:mb-4 font-medium">
            <div className="w-4 sm:w-6 md:w-8 h-px bg-gold/40"></div>
            Premium Features
            <div className="w-4 sm:w-6 md:w-8 h-px bg-gold/40"></div>
          </div>
          <h2 className="text-primary-foreground text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif font-semibold mb-4 md:mb-6 leading-tight px-2">
            Amenities & Services
          </h2>
          <p className="text-primary-foreground/80 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto px-2">
            Every detail has been thoughtfully curated to ensure your stay is
            comfortable, memorable, and authentically Kerala.
          </p>
        </div>

        {/* Grid */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 max-w-7xl mx-auto px-2 sm:px-0">
          {amenities.map((amenity, index) => (
            <div
              key={amenity.title}
              onClick={() => handleClick(index)}
              className={`
                cursor-pointer rounded-2xl sm:rounded-3xl backdrop-blur-sm
                transition-all duration-300 ease-out
                relative overflow-hidden
                border border-primary-foreground/10
                hover:border-primary-foreground/20 hover:shadow-xl sm:hover:shadow-2xl hover:shadow-black/10
                p-4 sm:p-5 lg:p-6 bg-gradient-to-br from-primary-foreground/3 to-transparent
                shadow-md sm:shadow-lg
                ${activeIndex !== null ? 'opacity-50 blur-[1px] scale-95' : ''}
                group
                relative
              `}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${amenity.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              {/* Icon with ripple effect */}
              <div className="mb-3 sm:mb-4 relative">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-gold/20 to-gold/10 flex items-center justify-center backdrop-blur-sm border border-gold/20 relative overflow-hidden">
                  <amenity.icon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-gold z-10" />
                  {/* Ripple effect background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/0 via-gold/5 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>

              {/* Content */}
              <div className="space-y-2 sm:space-y-3">
                <h3 className="font-serif text-primary-foreground text-base sm:text-lg lg:text-xl font-semibold group-hover:text-gold transition-colors line-clamp-2">
                  {amenity.title}
                </h3>
                <p className="text-primary-foreground/70 text-xs sm:text-sm leading-relaxed line-clamp-3">
                  {amenity.description}
                </p>
              </div>

              {/* Hover indicator */}
              <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-6 sm:w-8 h-0.5 sm:h-1 bg-gold/40 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Fixed Modal Overlay */}
        {activeIndex !== null && activeAmenity && (
          <>
            {/* Overlay with wave effect */}
            <div className="fixed inset-0 z-40 overflow-hidden">
              {/* Wave effect layer */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-gold/5 opacity-0 animate-wave"></div>
              {/* Main overlay */}
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500" />
            </div>
            
            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6">
              <div
                ref={modalRef}
                className="relative w-full max-w-xl md:max-w-2xl lg:max-w-3xl bg-gradient-to-br from-primary to-primary/95 rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl border border-primary-foreground/20 animate-modal-appear max-h-[90vh] overflow-y-auto"
              >
                {/* Modal Content */}
                <div className="relative">
                  {/* Close button */}
                  <button
                    className="absolute top-2 right-2 sm:top-3 sm:right-3 md:top-4 md:right-4 z-10 p-1.5 sm:p-2 text-primary-foreground/60 hover:text-primary-foreground rounded-full hover:bg-primary-foreground/10 transition-colors bg-primary/50 backdrop-blur-sm"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close"
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                  </button>

                  {/* Modal body */}
                  <div className="p-4 sm:p-5 md:p-6 lg:p-8">
                    {/* Header with icon animation */}
                    <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-5 md:mb-6">
                      <div className="relative flex-shrink-0">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-gold/20 to-gold/10 flex items-center justify-center backdrop-blur-sm border border-gold/20 flex-shrink-0 animate-icon-pulse">
                          <activeAmenity.icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-gold" />
                        </div>
                        {/* Pulsing ring effect */}
                        <div className="absolute inset-0 rounded-xl sm:rounded-2xl border border-gold/30 animate-ping-slow opacity-0"></div>
                      </div>
                      <div className="animate-slide-in flex-1 min-w-0">
                        <h3 className="font-serif text-primary-foreground text-xl sm:text-2xl md:text-3xl font-semibold mb-1 sm:mb-2 leading-tight">
                          {activeAmenity.title}
                        </h3>
                        <p className="text-primary-foreground/70 text-sm sm:text-base md:text-lg leading-relaxed">
                          {activeAmenity.description}
                        </p>
                      </div>
                    </div>

                    {/* Content Grid */}
                    <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 md:gap-8">
                      {/* Left column - Details */}
                      <div className="space-y-4 sm:space-y-5 md:space-y-6 animate-slide-in-delay-1 order-2 lg:order-1">
                        <div className="space-y-3 sm:space-y-4">
                          <p className="text-primary-foreground/80 text-sm sm:text-base leading-relaxed">
                            {activeAmenity.mainContent}
                          </p>
                          <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {activeAmenity.specialities.map((speciality, i) => (
                              <span className="px-2.5 py-1 sm:px-3 sm:py-1.5 bg-gold/10 text-gold text-xs rounded-full border border-gold/20 animate-badge-appear" key={i}>
                                {speciality}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Additional details */}
                        {/*<div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-primary-foreground/10">
                          <h4 className="font-serif text-primary-foreground text-lg sm:text-xl font-semibold">
                            What to Expect
                          </h4>
                          <ul className="space-y-1.5 sm:space-y-2 text-primary-foreground/70">
                            {[
                              "Professional and certified service providers",
                              "All necessary equipment included",
                              "Safety briefing and instructions",
                              "Flexible scheduling options"
                            ].map((item, i) => (
                              <li key={i} className="flex items-start sm:items-center gap-2 animate-list-item-appear" style={{animationDelay: `${0.3 + i * 0.1}s`}}>
                                <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse flex-shrink-0 mt-1 sm:mt-0" />
                                <span className="text-sm sm:text-base">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>*/}
                      </div>

                      {/* Right column - Image Slider */}
                      <div className="space-y-3 sm:space-y-4 animate-slide-in-delay-2 order-1 lg:order-2">
                        <div className="relative">
                          {/* Image Slider Container */}
                          <div className="relative overflow-hidden rounded-xl sm:rounded-2xl group/slider">
                            <div 
                              className="flex transition-transform duration-500 ease-out"
                              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                            >
                              {activeAmenity.images.map((img, i) => (
                                <div
                                  key={i}
                                  className="relative flex-shrink-0 w-full group/image"
                                  style={{ animationDelay: `${0.5 + i * 0.1}s` }}
                                >
                                  <img
                                    src={img}
                                    alt={`${activeAmenity.title} ${i + 1}`}
                                    className="w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-700 group-hover/image:scale-105"
                                    loading="lazy"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                                </div>
                              ))}
                            </div>
                            
                            {/* Navigation Arrows - Show on hover */}
                            {activeAmenity.images.length > 1 && (
                              <>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setCurrentSlide((prev) => (prev === 0 ? activeAmenity.images.length - 1 : prev - 1));
                                  }}
                                  className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-black/60 transition-all duration-300 opacity-0 group-hover/slider:opacity-100 transform -translate-x-4 group-hover/slider:translate-x-0"
                                  aria-label="Previous image"
                                >
                                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                                </button>
                                
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setCurrentSlide((prev) => (prev === activeAmenity.images.length - 1 ? 0 : prev + 1));
                                  }}
                                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-black/60 transition-all duration-300 opacity-0 group-hover/slider:opacity-100 transform translate-x-4 group-hover/slider:translate-x-0"
                                  aria-label="Next image"
                                >
                                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                                </button>
                              </>
                            )}
                            
                            {/* Dot Indicators */}
                            {activeAmenity.images.length > 1 && (
                              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                                {activeAmenity.images.map((_, i) => (
                                  <button
                                    key={i}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setCurrentSlide(i);
                                    }}
                                    className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${
                                      currentSlide === i
                                        ? "bg-white w-4 sm:w-6"
                                        : "bg-white/50 hover:bg-white/80"
                                    }`}
                                    aria-label={`Go to image ${i + 1}`}
                                  />
                                ))}
                              </div>
                            )}
                            
                            {/* Image Counter */}
                            {activeAmenity.images.length > 1 && (
                              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 px-2 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-xs sm:text-sm">
                                {currentSlide + 1} / {activeAmenity.images.length}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Decorative elements */}
        <div className="absolute top-10 left-5 w-48 h-48 sm:w-60 sm:h-60 md:w-72 md:h-72 bg-gold/5 rounded-full blur-2xl sm:blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-5 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-blue-900/5 rounded-full blur-2xl sm:blur-3xl pointer-events-none"></div>
      </div>
    </section>
  );
};

export default Amenities;