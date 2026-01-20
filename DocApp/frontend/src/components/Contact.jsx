import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["Savitri Hospital ,Goel phase -1 ,Lucknow Ayodhya Road ","In front of BBD University Near Crown Mall,Lucknow ","PIN - 226028"],
      color: "from-teal-500 to-cyan-500",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["+91 63063 35836"],
      color: "from-cyan-500 to-blue-500",
      link: "tel:+916306335836",
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["drbasukumar@gmail.com"],
      color: "from-blue-500 to-indigo-500",
      link: "https://mail.google.com/mail/?view=cm&fs=1&to=drbasukumar@gmail.com",
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["OPD Timing : 10 AM - PM","Emergency : After 10 PM" ,"Available 24 x 7"],
      color: "from-pink-500 to-rose-500",
    },
  ];

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSending(true);

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        toast.success("You have successfully sent the message!");
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.",error.message);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-10 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-40 bg-teal-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-40 bg-cyan-200/30 rounded-full blur-3xl" />

      <div className="relative z-10 container px-6 sm:px-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Get in{" "}
            <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            We're here to help. Reach out to us for appointments, inquiries, or any questions you may have.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Contact Information</h3>
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div key={index} className="group flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-all duration-300">
                    <div className={`w-12 h-12 bg-gradient-to-br ${info.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">{info.title}</h4>
                      {info.link ? (
                        <a href={info.link} className="space-y-1 hover:text-teal-600 transition-colors duration-300">
                          {info.details.map((detail, idx) => (
                            <p key={idx} className="text-gray-600 text-sm">{detail}</p>
                          ))}
                        </a>
                      ) : (
                        <div className="space-y-1">
                          {info.details.map((detail, idx) => (
                            <p key={idx} className="text-gray-600 text-sm">{detail}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-10 border border-gray-100 h-full">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Send us a Message</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                placeholder="Name"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none transition-all duration-300"
              />
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                placeholder="Email"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none transition-all duration-300"
              />
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                type="tel"
                placeholder="Phone"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none transition-all duration-300"
              />
              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                type="text"
                placeholder="Subject"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none transition-all duration-300"
              />
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="5"
                placeholder="Message"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none transition-all duration-300 resize-none"
              />
              <button
                type="submit"
                disabled={isSending}
                className={`w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group ${
                  isSending ? "opacity-70 cursor-not-allowed" : "hover:shadow-xl"
                }`}
              >
                <span>Send Message</span>
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </form>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100 overflow-hidden">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Location</h3>
          <div className="w-full h-80 bg-gray-200 rounded-xl overflow-hidden">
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

      <ToastContainer position="top-center" autoClose={3000} />
    </section>
  );
};

export default Contact;
