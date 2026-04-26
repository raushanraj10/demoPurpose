import React, { useEffect, useState } from "react";
import gallery1 from "../assets/images/gallery1.jpeg";
import gallery2 from "../assets/images/gallery2.jpeg";
import gallery3 from "../assets/images/gallery3.jpeg";
import gallery4 from "../assets/images/gallery4.jpeg";
import gallery5 from "../assets/images/gallery5.jpeg";
import gallery6 from "../assets/images/gallery6.jpeg";
import gallery7 from "../assets/images/gallery7.jpeg";


const galleryImages = [gallery1,gallery2,gallery3,gallery4,gallery5,gallery6,gallery7];

const Gallery = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  useEffect(() => {
  if (activeIndex !== null) {
    document.body.style.overflow = "hidden"; 
  } else {
    document.body.style.overflow = "auto"; 
  }

  return () => {
    document.body.style.overflow = "auto";
  };
}, [activeIndex]);


  return (
    <section id="gallery" className="relative py-10 bg-gradient-to-br from-white via-gray-100 to-teal-50 overflow-hidden">
     
      <div className="absolute -top-20 -left-32 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-32 bg-teal-400/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-6 sm:px-10">
       
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Memorable{" "}
            <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Moments
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600 text-lg leading-relaxed">
            A visual glimpse into achievements, events, and precious memories
            from the neurologist’s journey and patient care.
          </p>
        </div>

        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galleryImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className="group relative rounded-3xl overflow-hidden shadow-lg border border-teal-100 transition-transform duration-300 hover:scale-105 hover:shadow-xl"
              aria-label={`Gallery image ${idx + 1}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500 via-cyan-500 to-teal-500 opacity-0 group-hover:opacity-10 transition-all duration-300"></div>
              <img
                src={img}
                alt={`Gallery item ${idx + 1}`}
                className="w-full h-48 md:h-56 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/40 to-transparent text-white opacity-0 group-hover:opacity-100 transition">
                <span className="font-semibold">View Photo</span>
              </div>
            </button>
          ))}
        </div>

      
        {activeIndex !== null && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="relative">
             
              <button
                onClick={() => setActiveIndex(null)}
                className="absolute -top-6 -right-6 bg-white text-gray-800 text-2xl font-bold rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:bg-gray-200 transition"
                aria-label="Close image"
              >
                &times;
              </button>

              
              <img
                src={galleryImages[activeIndex]}
                alt={`Large gallery ${activeIndex + 1}`}
                className="max-w-[90vw] max-h-[60vh] rounded-3xl shadow-2xl border-4 border-teal-200 object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
