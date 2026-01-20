import  { useState, useRef, useEffect } from "react";
import {Quote } from "lucide-react";

const testimonials = [
  {
    name: "Anil Kumar",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    title: "Stroke Recovery Patient",
    text: "Dr. Consultation and team gave new hope when we had none left. The attention to detail, accurate diagnosis and continuous encouragement truly brought me back to life.",
  },
  {
    name: "Priya Singh",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    title: "Epilepsy Treatment",
    text: "Excellent care and compassion. Dr. Consultation truly listens and personalizes treatment. My quality of life has improved dramatically. Forever grateful!",
  },
  {
    name: "Mukesh Sharma",
    photo: "https://randomuser.me/api/portraits/men/22.jpg",
    title: "Migraine Relief",
    text: "After years of suffering, I finally found lasting relief. The holistic approach and following up after recovery was world-class.",
  },
  {
    name: "Rita Bhattacharya",
    photo: "https://randomuser.me/api/portraits/women/65.jpg",
    title: "Movement Disorder Patient",
    text: "The staff, the care, and the doctor's reputation speak for themselves. Transparent process, best in Patna region—highly recommended!",
  },
];

const Testimonials = () => {
  const [idx, setIdx] = useState(0);
  const intervalRef = useRef();

  useEffect(() => {
    intervalRef.current = setInterval(() => setIdx(i => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <section id="testimonials" className="relative bg-gradient-to-br from-teal-50 via-white to-cyan-50 py-10 overflow-hidden">
      {/* Decorative accents */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-teal-200/20 rounded-full blur-2xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-44 bg-cyan-200/20 rounded-full blur-3xl"></div>
      <div className="container mx-auto relative z-10 px-6 sm:px-10">
        {/* Testimonials header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Patient <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">Stories</span>
          </h2>
          <p className="max-w-xl mx-auto text-gray-600 text-lg leading-relaxed">
            Real experiences. Real results. See what patients and families say about Dr. Consultation.
          </p>
        </div>
        {/* Testimonial card and carousel */}
        <div className="max-w-xl mx-auto flex flex-col items-center relative">
          <div className="bg-white rounded-3xl shadow-xl border border-teal-100 p-8 min-h-[270px] relative flex flex-col justify-between">
            <div>
              <Quote className="absolute -top-4 -left-4 text-cyan-400 w-10 h-10 opacity-60" />
              <p className="text-gray-700 text-lg font-medium  font-serif min-h-[120px]">
                "{testimonials[idx].text}"
              </p>
            </div>
            {/* User photo, name and title aligned horizontally at bottom */}
            <div className="flex items-center gap-4 mt-8 ">
              <img
                src={testimonials[idx].photo}
                alt={testimonials[idx].name}
                className="w-14 h-14 rounded-full border-2 border-cyan-200 shadow object-cover"
              />
              <div>
                <div className="font-bold text-teal-700">{testimonials[idx].name}</div>
                <div className="text-teal-500 text-xs font-semibold">{testimonials[idx].title}</div>
              </div>
            </div>
          </div>
          {/* Carousel controls */}
          
          {/* Dots */}
          <div className="flex gap-2 mt-6 justify-center">
            {testimonials.map((_, tIdx) => (
              <button
                key={tIdx}
                className={`w-4 h-4 rounded-full transition border-2 border-cyan-200 ring-1 ring-cyan-100 ${idx === tIdx ? "bg-teal-500" : "bg-white"}`}
                aria-label={`Go to testimonial ${tIdx + 1}`}
                onClick={() => setIdx(tIdx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

