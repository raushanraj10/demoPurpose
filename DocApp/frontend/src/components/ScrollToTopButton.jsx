import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const ScrollToTopButton = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 200);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

 
  const smoothScrollToTop = () => {
    const scrollStep = -window.scrollY / 25; 
    const scrollInterval = setInterval(() => {
      if (window.scrollY !== 0) {
        window.scrollBy(0, scrollStep);
      } else {
        clearInterval(scrollInterval);
      }
    }, 16); 
  };

  return show ? (
    <button
      onClick={smoothScrollToTop}
      className="fixed bottom-41 right-8 z-50 rounded-full bg-teal-600 text-white p-3 shadow-lg hover:bg-teal-700 transition-transform duration-300 hover:scale-110"
      title="Scroll to top"
    >
      <ArrowUp size={24} />
    </button>
  ) : null;
};

export default ScrollToTopButton;
