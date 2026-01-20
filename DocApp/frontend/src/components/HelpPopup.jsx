import React, { useState } from "react";
import { Headphones, XCircle, Phone, Mail } from "lucide-react";

const HelpPopup = () => {
  const [show, setShow] = useState(false);

  return (
    <>
      {/* Floating Help Button */}
      <button
        onClick={() => setShow(true)}
        className="fixed bottom-24 right-8 z-50 rounded-full bg-teal-600 text-white p-3 shadow-lg hover:bg-teal-700 transition-transform duration-300 hover:scale-110"
        title="Need Assistance?"
      >
        <Headphones size={24} />
      </button>

      {/* Popup Card */}
      {show && (
        <div
          className="fixed bottom-30 right-22 w-72 bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 z-[1001]"
          style={{ animation: "slideUp 0.3s ease-out" }}
        >
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-gray-800 text-lg flex items-center gap-2">
              <Headphones size={20} className="text-teal-600" />
              Support Center
            </h3>
            <button
              onClick={() => setShow(false)}
              className="text-gray-400 hover:text-gray-800 transition-colors"
              title="Close"
            >
              <XCircle size={20} />
            </button>
          </div>

          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            Need assistance? Support team is here to help you with any
            queries or technical issues. Feel free to reach out through the
            following channels:
          </p>

          <div className="space-y-2 text-gray-700 text-sm">
            <p className="flex items-center gap-2">
              <Phone size={16} className="text-teal-600" />
              <span>+91 63063 35836</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail size={16} className="text-teal-600" />
              <span>drbasukumar@gmail.com</span>
            </p>
          </div>
        </div>
      )}

      {/* Slide Animation */}
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </>
  );
};

export default HelpPopup;
