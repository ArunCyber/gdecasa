import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import roomDeluxe from "@/assets/gdecasa-room-deluxe.jpg";
import roomPool from "@/assets/hero-decasa-banner-3.jpg";

const rooms = [
  {
    name: "Deluxe Garden Room",
    description: "Spacious rooms overlooking our lush tropical gardens with traditional Kerala architecture and modern amenities.",
    price: "₹4,500",
    perNight: "per night",
    image: roomDeluxe,
    features: ["King-size bed", "Garden view", "Air conditioning", "Free WiFi", "Daily breakfast"],
    popular: false,
    href: "https://www.zotel.ai/hotels/g-de-casa-homestay",
  },
  {
    name: "Private Pool Villa",
    description: "Exclusive villas featuring your own private plunge pool, perfect for a romantic getaway or a luxurious retreat.",
    price: "₹6,500",
    perNight: "per night",
    image: roomPool,
    features: ["Private pool", "King-size bed", "Garden view", "Air conditioning", "Free WiFi", "Daily breakfast"],
    popular: true,
    href: "https://www.zotel.ai/hotels/g-de-casa-homestay",
  },
];

const Rooms = () => {
  return (
    <section id="rooms" className="py-24 bg-sand-dark">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-sans text-gold text-sm tracking-[0.25em] uppercase mb-4">
            Accommodations
          </p>
          <h2 className="font-serif text-foreground text-4xl md:text-5xl font-semibold mb-6">
            Our Rooms & Villas
          </h2>
          <p className="font-sans text-muted-foreground text-lg">
            Choose from our thoughtfully designed spaces, each offering a unique blend 
            of comfort and authentic Kerala charm.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {rooms.map((room) => (
            <div
              key={room.name}
              className={`bg-background rounded-2xl overflow-hidden shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 ${
                room.popular ? "ring-2 ring-gold" : ""
              }`}
            >
              {room.popular && (
                <div className="bg-gold text-foreground text-center py-2 text-sm font-medium tracking-wide">
                  Most Popular
                </div>
              )}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
              <div className="p-8">
                <h3 className="font-serif text-foreground text-2xl font-semibold mb-3">
                  {room.name}
                </h3>
                <p className="font-sans text-muted-foreground mb-6">
                  {room.description}
                </p>
                <ul className="space-y-2 mb-8">
                  {room.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-foreground">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex items-end justify-between">
                  <div>
                    <span className="font-serif text-primary text-3xl font-bold">
                      {room.price}
                    </span>
                    <span className="text-muted-foreground text-sm ml-1">
                      {room.perNight}
                    </span>
                  </div>
                  <a href={room.href} target="_blank" rel="noopener noreferrer">
                    <Button variant={room.popular ? "gold" : "hero"} size="lg">
                      Book Now
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
