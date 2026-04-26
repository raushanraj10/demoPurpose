import { useState } from "react";
import { Menu, X, Phone, Mail, Clock, MapPin, Stethoscope } from "lucide-react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const location = useLocation();

  
  const hideNavItems =
    location.pathname === "/bookappointment" ||
    location.pathname === "/contact";

  const navItems = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Treatments", to: "treatments" },
    { name: "Gallery", to: "gallery" },
    { name: "Testimonials", to: "testimonials" },
    { name: "Location", to: "contact" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm shadow-md">
      
      
      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm font-semibold">
            
            <div className="flex items-center gap-6">
              <a
                href="https://maps.app.goo.gl/bt9strnyRpLrvC1k9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-cyan-200 transition-colors duration-300 cursor-pointer"
              >
                <MapPin size={16} />
                <span className="font-semibold">
                  Savitri Devi hospital, Uttar Pradesh 226028
                </span>
              </a>

              <a
                href="tel:+916306335836"
                className="flex items-center gap-2 hover:text-cyan-200 transition-colors duration-300 cursor-pointer"
              >
                <Phone size={16} />
                <span className="font-semibold">+91 63063 35836</span>
              </a>

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=drbasukumar@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-cyan-200 transition-colors duration-300 cursor-pointer"
              >
                <Mail size={16} />
                <span className="font-semibold">drbasukumar@gmail.com</span>
              </a>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold">
              <Clock size={16} />
              <span className="font-semibold">
                OPD: 10:00 AM – 10:00 PM | Emergency: After 10:00 PM | Available 24×7
              </span>
            </div>

          </div>
        </div>
      </div>

     
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

      
          <div className="flex items-center">
            <RouterLink to="/" className="flex items-center group">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl border border-teal-100 transition-all duration-300 bg-teal-600 group-hover:border-teal-600">
                <Stethoscope className="w-7 h-7 text-white" />
              </div>
              <div className="ml-3">
                <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 group-hover:text-teal-600 transition-colors duration-300">
                  Dr. Basu
                </h1>
                <p className="text-[12px] uppercase tracking-widest font-semibold text-gray-700">
                  Healthcare Excellence
                </p>
              </div>
            </RouterLink>
          </div>

          
          {!hideNavItems && (
            <>
              <div className="hidden lg:flex items-center space-x-1">
                {navItems.map((item) => (
                  <ScrollLink
                    key={item.name}
                    to={item.to}
                    smooth={true}
                    duration={500}
                    offset={-80}
                    className="relative px-4 py-2 text-gray-700 font-medium hover:text-teal-600 transition-colors duration-300 group cursor-pointer"
                  >
                    {item.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-teal-600 to-cyan-600 group-hover:w-full transition-all duration-300"></span>
                  </ScrollLink>
                ))}

                <RouterLink
                  to="/contact"
                  className="relative px-4 py-2 text-gray-700 font-medium hover:text-teal-600 transition-colors duration-300 group"
                >
                  Contact
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-teal-600 to-cyan-600 group-hover:w-full transition-all duration-300"></span>
                </RouterLink>
              </div>

              <div className="hidden lg:flex items-center gap-4">
                <RouterLink to="/bookappointment">
                  <button className="px-6 py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105">
                    Book Appointment
                  </button>
                </RouterLink>
              </div>
            </>
          )}

          {/* Mobile Menu Button */}
          {!hideNavItems && (
            <div className="lg:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-700 hover:text-teal-600"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && !hideNavItems && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 pt-2 pb-4 space-y-1">

            {navItems.map((item) => (
              <ScrollLink
                key={item.name}
                to={item.to}
                smooth={true}
                duration={500}
                offset={-80}
                className="block px-4 py-3 text-gray-700 font-medium hover:text-teal-600"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </ScrollLink>
            ))}

            {/* Contact → AskQuery */}
            <RouterLink
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-gray-700 font-medium hover:text-teal-600"
            >
              Contact
            </RouterLink>

            <div className="pt-4 border-t mt-4">
              <RouterLink to="/bookappointment" onClick={() => setIsOpen(false)}>
                <button className="px-6 py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold rounded-full">
                  Book Appointment
                </button>
              </RouterLink>
            </div>

          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;