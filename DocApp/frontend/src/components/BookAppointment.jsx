import React, { useState } from "react";
import { Calendar, Clock, User, Mail, Phone, Users, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const timeSlots = [
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
  "04:00 PM - 05:00 PM",
  "05:00 PM - 06:00 PM",
];

const BookAppointment = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    date: "",
    timeSlot: "",
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    referredBy: "",
  });

  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);

    try {
      const response = await fetch("http://localhost:5000/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        toast.success("Appointment booked successfully!");
        setForm({
          date: "",
          timeSlot: "",
          name: "",
          email: "",
          phone: "",
          age: "",
          gender: "",
          referredBy: "",
        });
      } else {
        const data = await response.json();
        toast.error(data.error || "Failed to book appointment.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.",error.message);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-white to-cyan-50 py-24 sm:py-20 md:py-28 lg:py-40 px-4 sm:px-6 md:px-10">
      {/* Background texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/white-paper.png')] opacity-40 pointer-events-none"></div>

      {/* Form container */}
      <div className="relative z-10 w-full max-w-md sm:max-w-xl lg:max-w-3xl bg-white/70 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-2xl p-6 sm:p-10 md:p-12 lg:p-14 transition-transform duration-300 hover:scale-[1.01]">
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="mb-6 flex items-center gap-2 text-teal-600 hover:text-cyan-600 font-medium transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>

        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-center mb-8 sm:mb-10 text-gray-900 tracking-tight">
          Book Your{" "}
          <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Appointment</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          {/* Date */}
          <div>
  <label className="flex items-center gap-2 text-gray-700 font-medium mb-2 text-sm sm:text-base">
    <Calendar className="w-5 h-5 text-cyan-600" /> Select Date
  </label>
  <input
  type="date"
  name="date"
  value={form.date}
  onChange={e => {
    const selected = new Date(e.target.value);
    if (selected.getDay() === 0) {
      toast.error("Sundays are not available. Please pick another date.");
      setForm({ ...form, date: "" });
    } else {
      setForm({ ...form, date: e.target.value });
    }
  }}
  required
  min={new Date().toISOString().split("T")[0]}
  className="w-full rounded-lg border border-gray-300 px-3 sm:px-4 py-2.5 sm:py-3 text-gray-900 focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition-all"
  onKeyDown={e => e.preventDefault()} // prevent manual typing but keep calendar popup working
/>

</div>


          {/* Time Slot */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-2 text-sm sm:text-base">
              <Clock className="w-5 h-5 text-cyan-600" /> Select Time Slot
            </label>
            <select
              name="timeSlot"
              value={form.timeSlot}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-3 sm:px-4 py-2.5 sm:py-3 text-gray-900 focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition-all"
            >
              <option value="">Choose a time slot</option>
              {timeSlots.map((slot, idx) => (
                <option key={idx} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          {/* Full Name */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-2 text-sm sm:text-base">
              <User className="w-5 h-5 text-cyan-600" /> Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="w-full rounded-lg border border-gray-300 px-3 sm:px-4 py-2.5 sm:py-3 text-gray-900 focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition-all"
            />
          </div>

          {/* Age & Gender */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center gap-2 text-gray-700 font-medium mb-2 text-sm sm:text-base">
                <Users className="w-5 h-5 text-cyan-600" /> Age
              </label>
              <input
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
                placeholder="Enter your age"
                required
                className="w-full rounded-lg border border-gray-300 px-3 sm:px-4 py-2.5 sm:py-3 text-gray-900 focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-700 font-medium mb-2 text-sm sm:text-base">
                <Users className="w-5 h-5 text-cyan-600" /> Gender
              </label>
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-3 sm:px-4 py-2.5 sm:py-3 text-gray-900 focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition-all"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-2 text-sm sm:text-base">
              <Mail className="w-5 h-5 text-cyan-600" /> Email Address
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-gray-300 px-3 sm:px-4 py-2.5 sm:py-3 text-gray-900 focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition-all"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-2 text-sm sm:text-base">
              <Phone className="w-5 h-5 text-cyan-600" /> Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              required
              className="w-full rounded-lg border border-gray-300 px-3 sm:px-4 py-2.5 sm:py-3 text-gray-900 focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition-all"
            />
          </div>

          {/* Referred By */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 font-medium mb-2 text-sm sm:text-base">
              <User className="w-5 h-5 text-cyan-600" /> Referred By
            </label>
            <input
              type="text"
              name="referredBy"
              value={form.referredBy}
              onChange={handleChange}
              placeholder="Enter doctor's name or source"
              className="w-full rounded-lg border border-gray-300 px-3 sm:px-4 py-2.5 sm:py-3 text-gray-900 focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition-all"
            />
          </div>

          {/* Submit */}
          <div className="flex justify-center ">
            <button
              type="submit"
              disabled={isSending}
              className={`w-full px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-teal-500 to-cyan-600 rounded-xl shadow-lg transition-transform ${
                isSending ? "opacity-60 cursor-not-allowed" : "hover:shadow-2xl hover:-translate-y-1"
              }`}
            >
              Confirm Appointment
            </button>
          </div>
        </form>
      </div>
      <ToastContainer position="top-center" autoClose={3000} />
    </section>
  );
};

export default BookAppointment;
