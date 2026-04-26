import React, { useState } from "react";
import {
  Brain,
  Activity,
  Stethoscope,
  AlertCircle,
  HeartPulse,
} from "lucide-react";

import asthma from "../assets/images/asthma.jpg"
import bp from "../assets/images/bp.jpg"
import breath_issue from "../assets/images/breath_issue.jpg"
import breathing_emergency from "../assets/images/breathing_emergency.jpg"
import cold_cough from "../assets/images/cold_cough.jpg"
import constipation from "../assets/images/constipation.jpg"
import diabetes from "../assets/images/diabetes.jpg"
import fever from "../assets/images/fever.jpg"
import heart_attack from "../assets/images/heart_attack.jpg"
import heart_failure from "../assets/images/heart_failure.jpg"
import icu from "../assets/images/icu.jpg"
import jaundice from "../assets/images/jaundice.jpg"
import kidney from "../assets/images/kidney.jpg"
import malaria from "../assets/images/malaria.jpg"
import vomit from "../assets/images/vomit.jpg"

const Treatments = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const treatments = [
  
  {
    image: diabetes,
    title: "Diabetes Care",
    category: "chronic",
    description: "Management of high blood sugar levels to prevent long-term complications.",
    features: ["Sugar Monitoring", "Insulin Therapy", "Diet Control"],
    color: "from-red-500 to-orange-500",
  },
  {
    image: bp,
    title: "Blood Pressure & Thyroid",
    category: "chronic",
    description: "Treatment of hypertension and thyroid imbalances with regular monitoring.",
    features: ["BP Monitoring", "Hormone Tests", "Medication"],
    color: "from-yellow-500 to-amber-500",
  },
  {
    image: asthma,
    title: "Asthma & COPD",
    category: "chronic",
    description: "Long-term breathing disorder management to improve lung function.",
    features: ["Inhaler Support", "Lung Tests", "Emergency Care"],
    color: "from-teal-500 to-cyan-500",
  },
  {
    image: kidney,
    title: "Kidney & Liver Care",
    category: "chronic",
    description: "Treatment for kidney-related issues and liver diseases including jaundice.",
    features: ["Kidney Tests", "Liver Function", "Medical Support"],
    color: "from-green-500 to-emerald-500",
  },

  
  {
    image: heart_attack,
    title: "Heart & Chest Care",
    category: "heart_lung",
    description: "Evaluation and treatment of chest pain and heart-related conditions.",
    features: ["ECG", "Heart Monitoring", "Emergency Support"],
    color: "from-violet-500 to-purple-500",
  },
  {
    image: breath_issue,
    title: "Breathing & Lung Issues",
    category: "heart_lung",
    description: "Care for shortness of breath, pneumonia, and respiratory infections.",
    features: ["Oxygen Therapy", "Chest X-ray", "Respiratory Care"],
    color: "from-indigo-500 to-blue-500",
  },
  {
    image: heart_failure,
    title: "Heart Failure Management",
    category: "heart_lung",
    description: "Advanced care for patients with heart failure and chronic cardiac issues.",
    features: ["Cardiac Monitoring", "Medication", "Lifestyle Care"],
    color: "from-pink-500 to-rose-500",
  },


  {
    image: constipation,
    title: "Acidity & Gas Issues",
    category: "digestive",
    description: "Treatment for acidity, gas, and digestive discomfort.",
    features: ["Diet Plan", "Medication", "Lifestyle Advice"],
    color: "from-orange-500 to-red-500",
  },
  {
    image: vomit,
    title: "Vomiting & Diarrhea",
    category: "digestive",
    description: "Care for dehydration, infections, and stomach-related illness.",
    features: ["Fluid Therapy", "Medication", "Diagnosis"],
    color: "from-yellow-500 to-amber-500",
  },
  {
    image: constipation,
    title: "Constipation & Weight Loss",
    category: "digestive",
    description: "Treatment for chronic constipation and unexplained weight loss.",
    features: ["Gut Health", "Screening", "Diet Care"],
    color: "from-teal-500 to-cyan-500",
  },

 
  {
    image: icu,
    title: "Emergency & ICU Care",
    category: "emergency",
    description: "Immediate treatment for severe infections, low BP, unconsciousness, and sepsis.",
    features: ["24/7 ICU", "Critical Care", "Life Support"],
    color: "from-red-600 to-orange-600",
  },
  {
    image: breathing_emergency,
    title: "Breathing Emergencies",
    category: "emergency",
    description: "Urgent care for breathing difficulty and respiratory distress.",
    features: ["Ventilator Support", "Oxygen Supply", "Rapid Response"],
    color: "from-purple-500 to-pink-500",
  },

 
  {
    image:fever,
    title: "Fever & Viral Infections",
    category: "general",
    description: "Treatment for fever, viral infections, and seasonal illnesses.",
    features: ["Diagnosis", "Medication", "Recovery Care"],
    color: "from-cyan-500 to-blue-500",
  },
  {
    image: malaria,
    title: "Typhoid, Dengue & Malaria",
    category: "general",
    description: "Diagnosis and treatment of mosquito-borne and infectious diseases.",
    features: ["Blood Tests", "Monitoring", "Medication"],
    color: "from-green-500 to-emerald-500",
  },
  {
    image:cold_cough,
    title: "Cold, Cough & Fatigue",
    category: "general",
    description: "Care for cough, cold, weakness, fatigue, and dizziness.",
    features: ["Symptom Relief", "Medication", "Health Boost"],
    color: "from-indigo-500 to-blue-500",
  },
  {
  image: jaundice,
  title: "Jaundice Treatment",
  category: "digestive",
  description: "Diagnosis and treatment of jaundice caused by liver dysfunction or infection.",
  features: ["Liver Function Test", "Bilirubin Check", "Medical Treatment"],
  color: "from-yellow-500 to-orange-500",
}
];

  const categories = [
    { id: "all", label: "All Services", icon: Brain },
    { id: "chronic", label: "Chronic Diseases", icon: Activity },
    { id: "heart_lung", label: "Heart & Lung Care", icon: HeartPulse },
    { id: "digestive", label: "Stomach & Body", icon: Stethoscope },
    { id: "emergency", label: "Emergency & ICU", icon: AlertCircle },
    { id: "general", label: "Common Illness", icon: Activity },
  ];

  const filteredTreatments =
    activeCategory === "all"
      ? treatments
      : treatments.filter((t) => t.category === activeCategory);

  return (
    <section id="treatments" className="relative py-10 bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-hidden">
     
      <div className="absolute top-40 left-0 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 right-0 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-6 sm:px-10">
       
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

        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {filteredTreatments.map((treatment, index) => {
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent overflow-hidden hover:-translate-y-2"
              >
               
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

               
                <div className="p-4">
                  <p className="text-gray-600 leading-relaxed mb-2">
                    {treatment.description}
                  </p>
                </div>

               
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


