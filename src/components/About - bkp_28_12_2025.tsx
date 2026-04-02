const About = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <div>
              <p className="font-sans text-gold text-sm tracking-[0.25em] uppercase mb-4">
                Welcome to
              </p>
              <h2 className="font-serif text-foreground text-4xl md:text-5xl font-semibold mb-6 leading-tight">
                Your Coastal Sanctuary in Varkala
              </h2>
              <div className="w-20 h-1 bg-primary mb-8" />
              <p className="font-sans text-muted-foreground text-lg leading-relaxed mb-6">
                Varkala isn’t a place you rush through. It’s a coast you ease into.
                <br/>
                <br/>
                The Arabian Sea meets red cliffs that have stood here for centuries, shaping small coves and calm stretches of beach. Mornings feel soft. Afternoons turn warm and bright. Evenings settle in with fishing boats tracing their way back, their lights drifting across the water.
              </p>
              <p className="font-sans text-muted-foreground text-lg leading-relaxed mb-8">
                The cliff paths slow you down, past palm-framed lookouts, small shops carrying the smell of spices, and cafés that open themselves to the breeze. You might catch a gentle wave on a surfboard, share a moment with a coconut seller who knows the ocean well, or wander through a town where everyday life moves with quiet intention.
                <br/>
                <br/>
                Varkala is simple, soulful, and welcoming. It invites you to arrive with curiosity, and stay long enough to listen.
              </p>
              
              {/* Highlights */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { number: "10+", label: "Years of Hospitality" },
                  { number: "500m", label: "From Varkala Beach" },
                  { number: "4.9★", label: "Guest Rating" },
                  { number: "100%", label: "Eco-Friendly" },
                ].map((item) => (
                  <div key={item.label} className="border-l-2 border-primary pl-4">
                    <p className="font-serif text-primary text-3xl font-bold">{item.number}</p>
                    <p className="font-sans text-muted-foreground text-sm">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Image Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-48 bg-muted rounded-lg overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-105"
                    style={{ 
                      backgroundImage: "url('https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?w=400')",
                    }}
                  />
                </div>
                <div className="h-64 bg-muted rounded-lg overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-105"
                    style={{ 
                      backgroundImage: "url('https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?w=400')",
                    }}
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="h-64 bg-muted rounded-lg overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-105"
                    style={{ 
                      backgroundImage: "url('https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400')",
                    }}
                  />
                </div>
                <div className="h-48 bg-muted rounded-lg overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-105"
                    style={{ 
                      backgroundImage: "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400')",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
