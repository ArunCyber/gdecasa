import varakalaImg01 from '@/assets/Varkala-beach-01.jpg'
import varakalaImg02 from '@/assets/Varkala-beach-02.jpg'
import varakalaImg03 from '@/assets/Varkala-beach-03.jpg'
import varakalaImg04 from '@/assets/Varkala-beach-04.jpg'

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
            </div>

            {/* Image Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-48 bg-muted rounded-lg overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-105"
                    style={{
                      backgroundImage: `url(${varakalaImg02})`,
                    }}
                  />
                </div>
                <div className="h-64 bg-muted rounded-lg overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-105"
                    style={{ 
                      backgroundImage: `url(${varakalaImg03})`,
                    }}
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="h-64 bg-muted rounded-lg overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-105"
                    style={{ 
                      backgroundImage: `url(${varakalaImg01})`,
                    }}
                  />
                </div>
                <div className="h-48 bg-muted rounded-lg overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-105"
                    style={{ 
                      backgroundImage: `url(${varakalaImg04})`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Family-Run Hospitality",
                text: "Warm, personal care from hosts who treat you like family",
              },
              {
                title: "Newly Opened Stay",
                text: "Thoughtfully designed spaces, fresh and welcoming",
              },
              {
                title: "Steps from Varkala Beach",
                text: "A short, easy walk to the shoreline and cliff views",
              },
              {
                title: "Curated Experiences",
                text: "Handpicked moments that combine adventure and relaxed living",
              },
            ].map((item) => (
              <div key={item.title} className="border-l-2 border-primary pl-4">
                <p className="font-serif text-primary text-xl font-semibold">
                  {item.title}
                </p>
                <p className="font-sans text-muted-foreground text-sm mt-1">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
