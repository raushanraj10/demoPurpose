import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleScroll = (id) => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-gradient-to-r from-teal-700 to-cyan-700 text-white shadow-[0_-4px_10px_rgba(0,0,0,0.1)]">
      
      <div className="max-w-7xl mx-auto px-6 py-8 md:py-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
        
        <div>
          <h2 className="text-2xl font-semibold mb-3">Dr. Basu</h2>
          <p className="text-sm leading-relaxed text-gray-100">
            Your trusted healthcare partner for expert consultations, modern
            treatments, and compassionate care. We’re dedicated to improving
            your health and well-being with personalized medical solutions.
          </p>
        </div>

       
        <div>
          <h2 className="text-xl font-semibold mb-3">Quick Links</h2>
          <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
            {[
              { name: "Home", id: "home" },
              { name: "About", id: "about" },
              { name: "Treatments", id: "treatments" },
              { name: "Gallery", id: "gallery" },
              { name: "Testimonials", id: "testimonials" },
              { name: "Contact", id: "contact" },
            ].map((item) => (
              <li key={item.name} className="relative group inline-block ">
                <button
                  onClick={() => handleScroll(item.id)}
                  className="hover:text-cyan-200 transition-colors duration-300 relative"
                >
                  {item.name}
                  <span className="absolute left-0 bottom-0 w-full h-[2px] bg-gradient-to-r from-teal-400 to-cyan-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
                </button>
              </li>
            ))}
          </ul>
        </div>

       
        <div>
          <h2 className="text-xl font-semibold mb-3">Contact Us</h2>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <MapPin size={18} />
              <span>Savitri Devi hospital, Uttar Pradesh 226028</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} />
              <a href="tel:+916306335836" className="hover:text-cyan-200 transition-colors">
                +91 63063 35836
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} />
              <a href="mailto:drbasukumar@gmail.com" className="hover:text-cyan-200 transition-colors">
                drbasukumar@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Clock size={18} />
              <span>OPD: 10:00 AM – 10:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-teal-500 my-2 md:my-4 opacity-30"></div>

   
      <div className="max-w-7xl mx-auto px-6 pb-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        
        
        <div className="flex flex-col md:flex-row items-center gap-4">
          <p className="text-gray-100">
            © {new Date().getFullYear()} Dr. Consultation. All rights reserved.
          </p>
          <div className="flex items-center gap-4 border-l border-teal-500/50 pl-4 hidden md:flex">
            <a href="#" className="hover:text-cyan-200 transition-transform hover:scale-110"><Facebook size={18} /></a>
            <a href="#" className="hover:text-cyan-200 transition-transform hover:scale-110"><Instagram size={18} /></a>
            <a href="#" className="hover:text-cyan-200 transition-transform hover:scale-110"><Linkedin size={18} /></a>
            <a href="#" className="hover:text-cyan-200 transition-transform hover:scale-110"><Youtube size={18} /></a>
          </div>
        </div>

        
        <div className="text-gray-100 italic">
          Designed with care by{" "}
          <a 
            href="https://www.prakashai.co.in/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="font-medium hover:text-cyan-200 text-white underline underline-offset-4 decoration-teal-400/50 transition-all"
          >
            Prakash.AI
          </a>
        </div>

        <div className="flex items-center gap-6 md:hidden mt-2">
            <Facebook size={20} />
            <Instagram size={20} />
            <Linkedin size={20} />
            <Youtube size={20} />
        </div>
      </div>
    </footer>
  );
};

export default Footer;