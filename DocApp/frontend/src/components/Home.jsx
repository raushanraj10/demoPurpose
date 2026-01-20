import React from "react";
import doctorImage from "../assets/images/dr_basu_image.jpg";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center text-white overflow-hidden pt-16 sm:pb-6 lg:pt-28 md:pt-0 ">
      {/* Gradient overlay background */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-900 via-slate-800 to-slate-900"></div>
      
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>

      {/* Content Grid */}
      <div className="relative z-10 container mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start py-12 lg:ml-32 ">
        
        {/* Right side - Doctor image (shows first on mobile) */}
        <div className="flex justify-center lg:justify-end order-1 lg:order-2">
          <div className="relative group">
            {/* Decorative elements */}
            <div className="absolute -inset-4 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-3xl opacity-30 blur-2xl group-hover:opacity-50 transition-opacity duration-500"></div>
            
            {/* Image container */}
            <div className="relative bg-gradient-to-br from-teal-500/20 to-cyan-500/20 p-2 rounded-3xl backdrop-blur-sm border border-teal-400/30 lg:mr-32 ">
              <img
                src={doctorImage}
                alt="Doctor"
               className="w-64 sm:w-72 md:w-80 lg:w-[22rem] lg:h-[32rem] object-cover rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"

              />
              
              {/* Floating badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 lg:left-24 lg:translate-x-0 lg:-bottom-6 bg-white text-gray-900 px-4 py-2 sm:px-6 sm:py-4 rounded-2xl shadow-xl">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div>
                    {/* <div className="text-xs sm:text-sm font-semibold">Available Today</div> */}
                    <div className="text-[11px] sm:text-xs text-gray-600">Available 24 X 7</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Left side - Text (shows second on mobile) */}
        <div className="text-center mt-2 lg:text-left space-y-2 order-2 lg:order-1 lg:my-auto">
          <div className="inline-block">
            <span className="text-teal-400 text-sm font-semibold tracking-widest uppercase border border-teal-400/30 px-4 py-2 rounded-full bg-teal-400/10 backdrop-blur-sm">
              General Physician
            </span>
          </div>
          
          <h1 className="text-3xl sm:text-3xl lg:text-6xl xl:text-6xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-white via-teal-100 to-cyan-200 bg-clip-text text-transparent">
              Dr. Basu Kumar Singh
            </span>
          </h1>

          <div className="space-y-3">
            <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-teal-300 leading-relaxed">
             MANAGING DIRECTOR (Savitri Hospital & Trauma centre)
            </p>
            <p className="text-base sm:text-lg lg:text-xl text-cyan-200 leading-relaxed">
              Ex - Doctor at R.M.L. Hospital, Lucknow
            </p>
            <p className="text-base sm:text-lg lg:text-xl text-cyan-200 leading-relaxed">
              Ex - Doctor at Sahara Hospital, Lucknow
            </p>
            <p className="text-base sm:text-lg lg:text-xl text-cyan-200 leading-relaxed">
              Ex - Doctor at Max Superspeciality Hospital, Lucknow
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
            <Link to="/bookappointment">
              <button className="group relative px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-full shadow-lg shadow-teal-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/60 hover:scale-105 overflow-hidden">
              <span className="relative z-10">Book Appointment</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button> 
            </Link>           
          </div>
        </div>
      </div>

      
    </section>
  );
};

export default Home;
