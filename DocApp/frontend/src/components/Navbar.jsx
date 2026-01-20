import { useState } from "react";
import { Menu, X, Phone, Mail, Clock, MapPin } from "lucide-react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const location = useLocation();
  const isBookAppointmentPage = location.pathname === "/bookappointment";

  const navItems = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Treatments", to: "treatments" },
    { name: "Gallery", to: "gallery" },
    { name: "Testimonials", to: "testimonials" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm shadow-md">
      {/* Top bar */}
      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-6">
              <a
                href="https://maps.app.goo.gl/bt9strnyRpLrvC1k9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-cyan-200 transition-colors duration-300 cursor-pointer"
              >
                <MapPin size={16} />
                <span>Savitri Devi hospital, Uttar Pradesh 226028</span>
              </a>
              <a
                href="tel:+916306335836"
                className="flex items-center gap-2 hover:text-cyan-200 transition-colors duration-300 cursor-pointer"
              >
                <Phone size={16} />
                <span>+91 63063 35836</span>
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=drbasukumar@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-cyan-200 transition-colors duration-300 cursor-pointer"
              >
                <Mail size={16} />
                <span>drbasukumar@gmail.com</span>
              </a>

            </div>
            <div className="flex items-center gap-2 text-sm">
  <Clock size={16} />
  <span>
    OPD: 10:00 AM – 10:00 PM | Emergency: After 10:00 PM | Available 24×7
  </span>
</div>


          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <RouterLink to="/" className="flex items-center group">
              <div className="bg-gradient-to-r from-teal-600 to-cyan-600 p-2 rounded-lg mr-3 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-8 h-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800 group-hover:text-teal-600 transition-colors duration-300">
                  Dr. Basu
                </h1>
                <p className="text-xs text-gray-600">Healthcare Excellence</p>
              </div>
            </RouterLink>
          </div>

          {/* Only show navigation items and book button if not on book appointment page */}
          {!isBookAppointmentPage && (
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

          {/* Mobile menu toggle hidden on book appointment page */}
          {!isBookAppointmentPage && (
            <div className="lg:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-700 hover:text-teal-600 focus:outline-none transition-colors duration-300"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && !isBookAppointmentPage && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg animate-slideDown">
          <div className="px-4 pt-2 pb-4 space-y-1">
            
            {navItems.map((item) => (
              <ScrollLink
                key={item.name}
                to={item.to}
                smooth={true}
                duration={500}
                offset={-80}
                className="relative block px-4 py-3 text-gray-700 font-medium hover:text-teal-600 transition-all duration-300 group cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
                <span className="absolute bottom-1 left-4 w-0 h-0.5 bg-gradient-to-r from-teal-600 to-cyan-600 group-hover:w-[calc(100%-2rem)] transition-all duration-300"></span>
              </ScrollLink>
            ))}
            <div className="pt-4 space-y-2 border-t border-gray-200 mt-4">
              <RouterLink to="/bookappointment" onClick={() => setIsOpen(false)}>
                <button className="px-6 py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105">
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
