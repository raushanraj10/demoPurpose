import React, { useState } from "react";
import {
  Brain,
  Activity,
  Stethoscope,
  AlertCircle,
  HeartPulse,
} from "lucide-react";

const Treatments = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const treatments = [
    {
      image: "https://images.pexels.com/photos/7088531/pexels-photo-7088531.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Stroke Management",
      category: "emergency",
      description: "Comprehensive acute stroke care including thrombolysis, mechanical thrombectomy, and rehabilitation planning.",
      features: ["24/7 Emergency Care", "Advanced Imaging", "Rehabilitation Support"],
      color: "from-red-500 to-orange-500",
    },
    {
      image: "https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Epilepsy & Seizures",
      category: "chronic",
      description: "Expert diagnosis and treatment of all types of seizure disorders with personalized medication management.",
      features: ["EEG Monitoring", "Medication Management", "Lifestyle Counseling"],
      color: "from-yellow-500 to-amber-500",
    },
    {
      image: "https://images.pexels.com/photos/7551662/pexels-photo-7551662.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Movement Disorders",
      category: "chronic",
      description: "Specialized care for Parkinson's disease, tremors, dystonia, and other movement-related conditions.",
      features: ["Parkinson's Care", "Tremor Treatment", "Botox Therapy"],
      color: "from-teal-500 to-cyan-500",
    },
    
    {
      image: "https://images.pexels.com/photos/7551679/pexels-photo-7551679.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Neuromuscular Disorders",
      category: "specialized",
      description: "Comprehensive care for conditions affecting nerves, muscles, and neuromuscular junction.",
      features: ["EMG Testing", "Nerve Conduction", "Physical Therapy"],
      color: "from-green-500 to-emerald-500",
    },
    {
      image: "https://images.pexels.com/photos/3768131/pexels-photo-3768131.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Dementia & Memory",
      category: "chronic",
      description: "Early detection and management of Alzheimer's, dementia, and cognitive decline.",
      features: ["Cognitive Testing", "Memory Care", "Family Counseling"],
      color: "from-violet-500 to-purple-500",
    },
    {
      image: "https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Multiple Sclerosis",
      category: "specialized",
      description: "Long-term management of MS with disease-modifying therapies and symptom control.",
      features: ["Disease Monitoring", "Immunotherapy", "Symptom Management"],
      color: "from-pink-500 to-rose-500",
    },
    {
      image: "https://images.pexels.com/photos/7551655/pexels-photo-7551655.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Neuropathy",
      category: "chronic",
      description: "Treatment of peripheral nerve damage causing pain, numbness, and weakness.",
      features: ["Pain Management", "Nerve Testing", "Treatment Plans"],
      color: "from-orange-500 to-red-500",
    },
    {
      image: "https://images.pexels.com/photos/4021773/pexels-photo-4021773.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "General Neurology",
      category: "general",
      description: "Comprehensive evaluation and treatment of all neurological conditions and symptoms.",
      features: ["Full Assessment", "Diagnostic Testing", "Treatment Planning"],
      color: "from-cyan-500 to-blue-500",
    },
  ];

  const categories = [
    { id: "all", label: "All Treatments", icon: Brain },
    { id: "emergency", label: "Emergency Care", icon: AlertCircle },
    { id: "chronic", label: "Chronic Conditions", icon: Activity },
    { id: "specialized", label: "Specialized Care", icon: Stethoscope },
    { id: "general", label: "General Care", icon: HeartPulse },
  ];

  const filteredTreatments =
    activeCategory === "all"
      ? treatments
      : treatments.filter((t) => t.category === activeCategory);

  return (
    <section id="treatments" className="relative py-10 bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-40 left-0 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 right-0 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Comprehensive{" "}
            <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Treatments
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Expert neurological care across a wide spectrum of conditions, utilizing
            the latest evidence-based treatments and personalized care plans.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`group flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg shadow-teal-500/30"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-teal-300"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {filteredTreatments.map((treatment, index) => {
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent overflow-hidden hover:-translate-y-2"
              >
                {/* Card Header with Image - IMAGE BIGGER */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={treatment.image}
                    alt={treatment.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${treatment.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
                  <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-6">
                    <h3 className="text-2xl font-bold text-white drop-shadow-lg">
                      {treatment.title}
                    </h3>
                  </div>
                </div>

                {/* Card Body - SMALLER */}
                <div className="p-4">
                  <p className="text-gray-600 leading-relaxed mb-2">
                    {treatment.description}
                  </p>
                </div>

                {/* Features List - COMPACT */}
                <div className="px-4 pb-8">
                  <div className="space-y-1">
                    {treatment.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-sm text-gray-700"
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${treatment.color}`}
                        ></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Treatments;


