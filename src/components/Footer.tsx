import { Facebook, Instagram, Twitter } from "lucide-react";
import logoWhite from "@/assets/logo-white.svg";

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-ocean-dark py-16">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              {/*<h3 className="font-serif text-sand text-3xl font-semibold mb-4">
                G' De CASA
              </h3>*/}
            <img 
              className="h-9 md:h-12 w-auto"
              src={logoWhite}
              alt="Company Logo"
            />
              <p className="font-sans text-sand/70 mb-6 max-w-md">
                Experience the magic of Varkala at our boutique homestay. 
                Where the cliffs meet the sea, and memories are made.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-sand/10 flex items-center justify-center hover:bg-sand/20 transition-colors"
                >
                  <Facebook className="w-5 h-5 text-sand" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-sand/10 flex items-center justify-center hover:bg-sand/20 transition-colors"
                >
                  <Instagram className="w-5 h-5 text-sand" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-sand/10 flex items-center justify-center hover:bg-sand/20 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-sand fill-current"
                  >
                    <path d="M18.244 3H21L13.637 12.205 21.39 21H15.83l-4.568-5.705L6.3 21H3.54l7.8-9.838L3 3h5.683l4.153 5.152L18.244 3z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-sans text-sand font-medium mb-4">Quick Links</h4>
              <ul className="space-y-3">
                {["Home", "About Us", "Our Rooms", "Amenities", "Contact"].map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(" ", "")}`}
                      className="font-sans text-sand/70 hover:text-sand transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Experience */}
            <div>
              <h4 className="font-sans text-sand font-medium mb-4">Experiences</h4>
              <ul className="space-y-3">
                {[
                  "Private Pool Villas",
                  "Ayurveda Treatments",
                  "Beach Activities",
                  "Temple Visits",
                  "Backwater Cruises",
                ].map((item) => (
                  <li key={item}>
                    <span className="font-sans text-sand/70">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-sand/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-sans text-sand/50 text-sm">
              © {currentYear} G' De CASA Homestay. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="font-sans text-sand/50 text-sm hover:text-sand/70 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="font-sans text-sand/50 text-sm hover:text-sand/70 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
