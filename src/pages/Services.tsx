import React from "react";
import { 
  Waves, Sparkles, Map, Leaf, 
  Utensils, Ship, ChevronRight, CheckCircle2 
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Reusing assets or using placeholders
import poolImage from '@/assets/room-pool.jpg';
import roomDeluxe from '@/assets/gdecasa-room-deluxe.jpg';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const serviceCategories = [
  {
    title: "Wellness & Rejuvenation",
    description: "Authentic Kerala Ayurvedic treatments designed to restore balance to your body and soul.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80",
    features: ["Traditional Abhyanga Massage", "Shirodhara Therapy", "Yoga & Meditation Sessions", "Herbal Steam Baths"],
    icon: Sparkles,
  },
  {
    title: "Coastal Adventures",
    description: "Explore the rhythmic beauty of Varkala through guided ocean and backwater experiences.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80",
    features: ["Private Mangrove Cruises", "Surfing Lessons", "Guided Cliff Treks", "Sunset Boat Trips"],
    icon: Ship,
  },
  {
    title: "Curated Dining",
    description: "Taste the flavors of Malabar with meals prepared from locally sourced, organic ingredients.",
    image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&q=80",
    features: ["Traditional Sadhya Feast", "Private Balcony Breakfast", "Fresh Seafood Grills", "Cooking Classes"],
    icon: Utensils,
  }
];

const Services = () => {
  return (
	<>
		<Navbar/>
		
	    <div className="bg-sand-dark min-h-screen">
	      {/* Hero Section */}
	      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
	        <div className="absolute inset-0 z-0">
	          <img 
	            src={poolImage} 
	            className="w-full h-full object-cover brightness-50" 
	            alt="Services Hero" 
	          />
	        </div>
	        <div className="relative z-10 text-center px-4">
	          <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">Our Services</h1>
	          <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto font-sans font-light">
	            Beyond just a stay, we offer a collection of curated experiences designed to 
	            immerse you in the heart of Kerala’s culture and serenity.
	          </p>
	        </div>
	      </section>

	      {/* Narrative Services Section */}
	      <section className="py-24 container mx-auto px-6">
	        {serviceCategories.map((service, index) => (
	          <div 
	            key={index} 
	            className={`flex flex-col lg:flex-row items-center gap-12 mb-24 ${
	              index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
	            }`}
	          >
	            {/* Image Side */}
	            <div className="w-full lg:w-1/2">
	              <div className="relative group overflow-hidden rounded-2xl shadow-2xl">
	                <img 
	                  src={service.image} 
	                  alt={service.title} 
	                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
	                />
	                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
	              </div>
	            </div>

	            {/* Content Side */}
	            <div className="w-full lg:w-1/2 space-y-6">
	              <div className="w-12 h-12 bg-gold/10 flex items-center justify-center rounded-full">
	                <service.icon className="text-gold w-6 h-6" />
	              </div>
	              <h2 className="font-serif text-4xl text-primary font-semibold">{service.title}</h2>
	              <p className="text-muted-foreground text-lg leading-relaxed italic">
	                "{service.description}"
	              </p>
	              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
	                {service.features.map((feat) => (
	                  <li key={feat} className="flex items-center gap-3 text-foreground/80">
	                    <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0" />
	                    <span>{feat}</span>
	                  </li>
	                ))}
	              </ul>
	              <Button variant="hero" className="mt-4">
	                Enquire Now <ChevronRight className="ml-2 w-4 h-4" />
	              </Button>
	            </div>
	          </div>
	        ))}
	      </section>

	      {/* Complimentary Services Grid */}
	      <section className="bg-primary py-20 text-white">
	        <div className="container mx-auto px-6">
	          <div className="text-center mb-16">
	            <h2 className="font-serif text-3xl md:text-4xl mb-4">The Little Luxuries</h2>
	            <p className="text-white/70">Complimentary for all our resident guests</p>
	          </div>
	          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
	            {[
	              { icon: Waves, label: "Daily Pool Access" },
	              { icon: Leaf, label: "Organic Garden Tour" },
	              { icon: Map, label: "Local Concierge" },
	              { icon: Utensils, label: "Breakfast Included" },
	            ].map((item, i) => (
	              <div key={i} className="flex flex-col items-center text-center space-y-4 p-6 rounded-xl border border-white/10 hover:bg-white/5 transition-colors">
	                <item.icon className="w-8 h-8 text-gold" />
	                <span className="font-sans font-medium tracking-wide">{item.label}</span>
	              </div>
	            ))}
	          </div>
	        </div>
	      </section>

	      {/* CTA Section */}
	      <section className="py-24 text-center container mx-auto px-6">
	        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-12 shadow-xl border border-gold/20">
	          <h2 className="font-serif text-3xl md:text-4xl text-primary mb-6">Ready to Experience Kerala?</h2>
	          <p className="text-muted-foreground mb-8">
	            Whether it's a wellness retreat or an adventure-filled holiday, 
	            let us personalize your stay at G' De CASA.
	          </p>
	          <div className="flex flex-col sm:flex-row gap-4 justify-center">
	            <Button size="lg" variant="gold">Book Your Stay</Button>
	            <Button size="lg" variant="outline" className="border-primary text-primary">Contact Concierge</Button>
	          </div>
	        </div>
	      </section>
	    </div>

	    <Footer/>
    </>
  );
};

export default Services;