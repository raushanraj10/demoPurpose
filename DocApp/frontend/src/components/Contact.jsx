import React from "react";

const Contact = () => {
  return (
    <section className="relative py-10 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
      
      <div className="absolute top-20 right-0 w-96 h-40 bg-teal-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-40 bg-cyan-200/30 rounded-full blur-3xl" />

      <div className="relative z-10 container px-6 sm:px-10">
        
        <div className="text-center mb-10">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Location</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Visit us at our hospital for consultation and treatment.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-4 sm:p-6 border border-gray-100 overflow-hidden">
          <div className="w-full h-[400px] rounded-xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.4660110874115!2d81.0560907!3d26.8887017!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399958a0706a4533%3A0x92fb09690ecf97f4!2sSavitri%20Devi%20hospital!5e0!3m2!1sen!2sin!4v1760378117480!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Clinic Location"
            ></iframe>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
