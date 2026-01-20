import React from "react";
import { GraduationCap, Award, Briefcase, Users, BookOpen, Heart } from "lucide-react";
import doctorImage from "../assets/images/dr_basu_image.jpg";

const About = () => {
  const qualifications = [
    {
      icon: GraduationCap,
      title: "Educational Excellence",
      items: [
        "MBBS",
        "FIIM",
        "FICM",
        "Gold Medalist in Internal Medicine & Critical Care Medicine",
      ],
    },
    {
      icon: Briefcase,
      title: "Professional Experience",
      items: [
        "Ex-Doctor at R.M.L. Hospital, Lucknow",
        "Ex-Doctor at Sahara Hospital, Lucknow",
        "Ex-Doctor at Max Superspeciality Hospital, Lucknow",
        "Managing Director at Savitri Hospital & Trauma Centre, Lucknow",
      ],
    },
    {
      icon: Award,
      title: "Specializations",
      items: [
        "General Medicine & Internal Medicine",
        "Critical Care & Emergency Management",
        "Comprehensive Patient Diagnosis",
        "Preventive & Lifestyle Medicine",
      ],
    },
  ];

  const achievements = [
    { icon: Users, number: "10000+", label: "Patients Treated", color: "from-teal-500 to-cyan-500" },
    { icon: Award, number: "15+", label: "Years of Medical Practice", color: "from-cyan-500 to-blue-500" },
    { icon: BookOpen, number: "20+", label: "Medical Conferences Attended", color: "from-blue-500 to-indigo-500" },
    { icon: Heart, number: "99%", label: "Patient Satisfaction Rate", color: "from-pink-500 to-rose-500" },
  ];

  return (
    <section id="about" className="relative py-10 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-40 bg-teal-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-0 w-96 h-40 bg-cyan-200/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 container px-6 sm:px-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Know Your{" "}
            <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Doctor
            </span>
          </h2>
        </div>

        {/* Profile Image & About Section */}
        <div className="mb-24">
          <div className="bg-white rounded-3xl shadow-xl p-10 lg:p-16 border border-gray-100">
            <div className="flex flex-col lg:flex-row items-center gap-12 mb-16">
              {/* Doctor Image */}
              <img
                src={doctorImage}
                alt="Dr. Basu Kumar Singh"
                className="w-64 h-80 lg:w-80 lg:h-96 rounded-3xl object-cover shadow-xl border-4 border-white"
              />
              {/* Doctor Information */}
              <div className="text-center lg:text-left lg:max-w-4xl">
                <h3 className="text-3xl font-bold text-gray-900 mb-3">Dr. Basu Kumar Singh</h3>
                <p className="text-gray-700 mb-2 font-medium">
                  Managing Director, Savitri Hospital & Trauma Centre, Lucknow
                </p>
                <p className="text-gray-600 mb-2">MBBS, FIIM, FICM (General Physician)</p>
                <p className="text-gray-600 mb-4">
                  Gold Medalist in Internal Medicine & Critical Care Medicine
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Dr. Singh has served at leading institutions including R.M.L. Hospital, Sahara Hospital, 
                  and Max Superspeciality Hospital in Lucknow. His expertise in internal medicine and 
                  critical care makes him one of the most trusted names in healthcare across Uttar Pradesh.
                </p>
              </div>
            </div>

            {/* Qualifications Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
              {qualifications.map((qual, index) => {
                const Icon = qual.icon;
                return (
                  <div key={index} className="group hover:scale-105 transition-transform duration-300">
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-teal-500/50 transition-shadow duration-300`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4">{qual.title}</h3>
                      <ul className="space-y-2">
                        {qual.items.map((item, idx) => (
                          <li
                            key={idx}
                            className="text-gray-600 text-sm flex items-start lg:items-center justify-start gap-2"
                          >
                            <span className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-1.5 lg:mt-0 flex-shrink-0"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Achievements Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-transparent overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                ></div>
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${achievement.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{achievement.number}</div>
                  <div className="text-sm text-gray-600 font-medium">{achievement.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
