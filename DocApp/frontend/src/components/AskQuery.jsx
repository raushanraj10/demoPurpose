import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AskQuery = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      details: [
        "Savitri Hospital ,Goel phase -1 ,Lucknow Ayodhya Road ",
        "In front of BBD University Near Crown Mall,Lucknow ",
        "PIN - 226028",
      ],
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
      details: [
        "OPD Timing : 10 AM - PM",
        "Emergency : After 10 PM",
        "Available 24 x 7",
      ],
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    try {
      const phoneNumber = "916306335836";

      const rawText = `Hello Dr. Basu,

I would like to get in touch regarding a consultation.

Patient Details:
Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}

Subject: ${form.subject}

Message:
${form.message}

Kindly let me know the next steps for consultation or appointment.

Thank you.`;

      const text = encodeURIComponent(rawText);
      const whatsappURL = `https://wa.me/${phoneNumber}?text=${text}`;

      window.open(whatsappURL, "_blank");

      toast.success("Redirecting to WhatsApp...");
      setForm({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative pt-32 py-6 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden"
    >
      <div className="absolute top-20 right-0 w-96 h-40 bg-teal-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-40 bg-cyan-200/30 rounded-full blur-3xl" />

      <div className="relative z-10 container px-6 sm:px-10">
        
       
        <div className="text-center mb-8">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Ask your{" "}
            <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Query
            </span>
          </h2>

          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Ask your questions and connect with the doctor instantly.
          </p>
        </div>

     
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
          
         
          <div className="order-2 lg:order-1 bg-white rounded-3xl shadow-xl p-6 lg:p-8 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Contact Information
            </h3>
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div
                    key={index}
                    className="group flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 transition-all duration-300"
                  >
                    <div
                      className={`w-10 h-10 bg-gradient-to-br ${info.color} rounded-xl flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-md font-bold text-gray-900 mb-1">
                        {info.title}
                      </h4>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="space-y-1 hover:text-teal-600"
                        >
                          {info.details.map((detail, idx) => (
                            <p key={idx} className="text-gray-600 text-sm">
                              {detail}
                            </p>
                          ))}
                        </a>
                      ) : (
                        <div className="space-y-1">
                          {info.details.map((detail, idx) => (
                            <p key={idx} className="text-gray-600 text-sm">
                              {detail}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        
          <div className="order-1 lg:order-2 bg-white rounded-3xl shadow-xl p-6 lg:p-8 border border-gray-100 h-full">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Send us a Message
            </h3>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                placeholder="Name"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none"
              />

              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                placeholder="Email"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none"
              />

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                type="tel"
                placeholder="Phone"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none"
              />

              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                type="text"
                placeholder="Subject"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none"
              />

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="4"
                placeholder="Message"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 outline-none resize-none"
              />

              <button
                type="submit"
                disabled={isSending}
                className={`w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 ${
                  isSending ? "opacity-70" : "hover:shadow-xl"
                }`}
              >
                <span>Send Message</span>
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      <ToastContainer position="top-center" autoClose={3000} />
    </section>
  );
};

export default AskQuery;