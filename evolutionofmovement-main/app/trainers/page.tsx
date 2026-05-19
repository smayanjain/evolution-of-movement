'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Activity, Award, HeartPulse, X } from 'lucide-react';

const trainers = [
  {
    name: "Umar Khan [Founder]",
    role: "Senior Strength Coach | Rehab Specialist | Performance Mentor",
    category: "Strength Training",
    exp: "17+ Years Transforming Bodies, Performance & Lifestyles",
    specialization: "With over 17 years in the fitness industry, Umar Khan bridges elite performance training with clinical rehabilitation. He doesn’t just build workouts — he designs complete lifestyle solutions rooted in science and human behavior.\n\nGlobal Credentials:\n• Certified Strength & Conditioning Specialist – UK\n• Advanced Nutrition Certification – UK\n• Rehab Science & Rehabilitation – Australia\n• Myofascial Release Techniques – Australia\n• Kickboxing Level 1 & 2 – India\n\nWho He Trains:\n• Athletes: Strength & conditioning for tennis, squash, football, and cricket players\n• Geriatric Population: Safe, effective training to restore mobility, balance, and independence\n• General Population: Fat loss, muscle gain, pain-free movement, and lifestyle coaching\n\nPhilosophy: “Training should add to your life, not consume it. The best program is the one you’ll follow for 20 years.”",
    image: "/trainers/Umar.jpeg"
  },
  {
    name: "Lokesh Rai [Co Founder]",
    role: "Senior strength and conditioning coach",
    category: "Strength Training",
    exp: "18 years of experience as a Fitness professional",
    specialization: "His expertise as a Personal Trainer/Strength and Conditioning coach is enhancing Individual fitness levels through scientific Evidence based customised training, Injury prevention & rehab( partnering with physios). He is an ACSM certified Personal Trainer & a certified yoga practitioner.\n\nHe believes In Empowering clients to achieve sustainable, long-term health improvements rather than just temporary physical changes.",
    image: "/trainers/Lokesh.png"
  },
  {
    name: "Nikita Chavan",
    role: "Physiotherapy Specialist",
    category: "Physiotherapy",
    exp: "5+ years of experience",
    specialization: "• With over five years of experience in Musculoskeletal Physiotherapy.\n\n• Her expertise includes post-operative rehabilitation, prehabilitation, and on-field injury management.\n\n• She is also a certified practitioner in dry needling and therapeutic taping.\n\n• She believes that pain is multifactorial and adopts a personalized, patient-centered approach, creating tailormade rehabilitation programs for every individual to ensure effective and long term outcomes.",
    image: "/trainers/Nikita.jpeg"
  },
  {
    name: "Jai Joshi",
    role: "Sports and Musculoskeletal Physiotherapist",
    category: "Physiotherapy",
    exp: "4+ Years of Experience",
    specialization: "Jai Joshi is a Sports and Musculoskeletal Physiotherapist with over 4 years of experience in injury rehabilitation and pain management. He currently serves as the Head of Rehabilitation for Maharashtra Football and has worked with national-level football teams and elite athletes.\n\nHe has successfully treated and rehabilitated national-level players across sports, including cricket, boxing, golf, and tennis, helping them recover from injuries and return to peak performance. Alongside athletes, he also works with individuals dealing with back pain, neck pain, postural issues, joint pain, and post-operative rehabilitation.\n\nWith a strong emphasis on understanding the person behind the pain, Dr. Jai combines evidence-based rehabilitation with a practical, movement focused approach to help people move better, recover stronger, and stay active in the long run.",
    image: "/trainers/Jai.png"
  },
  {
    name: "Nidhi Shetty",
    role: "Physiotherapy Specialist",
    category: "Physiotherapy",
    exp: "3+ years of experience in Musculoskeletal and Sports Physiotherapy",
    specialization: "Her expertise includes the assessment and treatment of spine-related conditions, along with rehabilitation for sports and musculoskeletal injuries. She is also trained in dry needling, cupping therapy, therapeutic taping, myofascial release, manual therapy for peripheral joints, and is a certified fitness instructor from the Indian Academy of Fitness Training.\n\nShe focuses on identifying the root cause of pain and dysfunction, combining evidence-based treatment with individualized rehabilitation plans to help patients recover efficiently, restore movement, and achieve long-term wellness.",
    image: "/trainers/Nidhi.jpeg"
  },
  {
    name: "Sahil Shirsat",
    role: "Therapeutic Massage Specialist",
    category: "Massage Therapy",
    exp: "3+ Years Experience",
    specialization: "Sahil brings a calm, intuitive touch to every session. He specializes in deep tissue, sports recovery, and stress-relief massage.\n\nSahil believes massage is not a luxury — it’s essential body maintenance. He tailors each session to your pain points, posture, and lifestyle so you leave feeling lighter, looser, and restored.\n\nExpertise: Deep Tissue • Sports Massage • Swedish • Body Stress Release",
    image: "/trainers/Sahil.jpeg"
  },
  {
    name: "Aparna Patra",
    role: "Senior Massage Therapist",
    category: "Massage Therapy",
    exp: "4+ Years Experience",
    specialization: "Aparna combines 4 years of clinical expertise with a deeply nurturing approach. She’s known for her ability to release chronic tension and improve mobility through targeted myofascial work and therapeutic massage.\n\nWhether you’re recovering from workouts, desk-job stiffness, or just need to reset, Aparna designs each session around your body’s needs that day.\n\nExpertise: Therapeutic Massage • Myofascial Release • Relaxation Therapy • Pain Management",
    image: "/trainers/Aparna.jpg"
  }
];

const categories = ["All", "Physiotherapy", "Strength Training", "Massage Therapy"];

export default function TrainersPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedTrainer, setSelectedTrainer] = useState<typeof trainers[0] | null>(null);

  const filteredTrainers = activeCategory === "All"
    ? trainers
    : trainers.filter(t => t.category === activeCategory);

  const getCategoryCount = (cat: string) => {
    if (cat === "All") return trainers.length;
    return trainers.filter(t => t.category === cat).length;
  };

  return (
    <div className="flex flex-col w-full font-sans min-h-screen bg-gray-50">

      {/* 1. SECTION HEADER */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-green-50 text-green-700 font-bold text-xs uppercase tracking-widest border border-green-200 shadow-sm"
          >
            <ShieldCheck size={16} /> Our Expert Team
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight"
          >
            Meet Our Experts
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg lg:text-xl text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed mt-6"
          >
            Certified professionals dedicated to your recovery, strength, and performance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-px w-full max-w-md mx-auto bg-gray-200 mt-8"
          />
        </div>
      </section>

      {/* 2. MAIN TRAINER GRID WITH FILTERS */}
      <section className="relative pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gray-50">
        <div className="max-w-7xl mx-auto relative z-10">

          {/* FILTER TABS */}
          <div className="mb-16 mt-4">
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 overflow-x-auto pb-4 hide-scrollbar">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 shadow-sm hover:shadow-md ${isActive
                      ? "bg-blue-600 text-white shadow-blue-500/20"
                      : "bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200"
                      }`}
                  >
                    {cat} <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${isActive ? 'bg-white/20' : 'bg-gray-100'}`}>
                      {getCategoryCount(cat)}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
            <AnimatePresence mode="popLayout">
              {filteredTrainers.map((trainer) => (
                <motion.div
                  key={trainer.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group bg-white rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col border border-gray-100"
                >
                  {/* Image Container */}
                  <div className="relative overflow-hidden bg-gray-100">
                    <Image
                      src={trainer.image}
                      alt={trainer.name}
                      width={500}
                      height={500}
                      className="h-[320px] w-full object-cover object-[center_top] transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none"></div>
                  </div>

                  {/* Content Container */}
                  <div className="p-6 md:p-8 flex flex-col flex-grow text-left">
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold text-gray-900 tracking-tight">{trainer.name}</h3>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">{trainer.role}</p>
                    </div>

                    <div className="flex-grow space-y-4 mb-6">
                      {trainer.exp && (
                        <div>
                          <span className="inline-flex items-center px-4 py-1.5 bg-green-50 text-green-700 text-xs font-bold rounded-full border border-green-100 uppercase tracking-widest">
                            {trainer.exp}
                          </span>
                        </div>
                      )}

                      <div>
                        <p className="text-sm text-gray-500 font-medium line-clamp-3 leading-relaxed">
                          {trainer.specialization}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedTrainer(trainer)}
                      className="mt-auto w-full py-3 px-6 bg-white text-blue-600 border border-blue-200 hover:bg-blue-50 hover:border-blue-300 font-bold rounded-xl transition-all duration-300 uppercase tracking-widest text-xs flex items-center justify-center group-hover:shadow-md"
                    >
                      View Profile
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Visual Break */}
      <div className="border-t border-gray-200 my-10 max-w-7xl mx-auto w-full"></div>

      {/* 3. CLIENT RESULTS STRIP */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Real Results. Real Recovery.</h2>
            <p className="text-lg text-gray-500 font-medium">Backed by data and driven by human-centric care.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { number: "500+", text: "Clients Recovered" },
              { number: "10,000+", text: "Sessions Delivered" },
              { number: "4.9★", text: "Client Satisfaction" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-10 rounded-2xl bg-white shadow-sm border border-gray-100 flex flex-col items-center justify-center space-y-4 hover:shadow-md transition-shadow duration-300"
              >
                <span className="text-4xl lg:text-5xl font-extrabold text-blue-600 tracking-tight">{stat.number}</span>
                <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">{stat.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY TRUST OUR TRAINERS SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight">Why Trust Our Experts</h2>
            <p className="text-lg text-gray-500 font-medium max-w-2xl mx-auto">Medical grade precision applied to everyday movement and performance.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { icon: Award, title: "Certified Experts", text: "All trainers are clinically trained and certified professionals." },
              { icon: HeartPulse, title: "Injury-Focused Approach", text: "Programs designed with physiotherapy-backed safety." },
              { icon: Activity, title: "Proven Experience", text: "Years of hands-on experience across recovery and performance." }
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-gray-50 p-10 rounded-3xl border border-gray-100 text-center hover:bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-white text-blue-600 rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6 border border-gray-100">
                  <card.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{card.title}</h3>
                <p className="text-gray-600 font-medium leading-relaxed">{card.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            Start Your Recovery Journey Today
          </h2>
          <p className="text-xl text-gray-600 font-medium leading-relaxed max-w-2xl mx-auto">
            Work with certified experts dedicated to your performance, recovery, and long-term health.
          </p>
          <div className="pt-4">
            <a
              href="https://wa.me/919820289337?text=Hi%20I%20want%20to%20book%20a%20consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-blue-600 to-[#1F3C88] text-white px-10 py-5 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 uppercase tracking-widest inline-flex items-center justify-center gap-2"
            >
              Book Your First Consultation
            </a>
          </div>
        </div>
      </section>

      {/* MODAL */}
      <AnimatePresence>
        {selectedTrainer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md"
            onClick={() => setSelectedTrainer(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, type: "spring", bounce: 0.3 }}
              className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Scrollable Content */}
              <div className="overflow-y-auto hide-scrollbar flex-grow">
                {/* Image Section */}
                <div className="w-full relative bg-gray-50 flex items-center justify-center overflow-hidden border-b border-gray-100">
                  <div className="absolute inset-0 bg-gray-200/50 backdrop-blur-3xl"></div>
                  <Image
                    src={selectedTrainer.image}
                    alt={selectedTrainer.name}
                    width={800}
                    height={800}
                    className="relative z-10 w-full h-auto max-h-[500px] object-contain shadow-sm"
                    priority
                  />
                </div>

                {/* Details Section */}
                <div className="p-8 sm:p-10 text-left">
                  <div className="mb-6">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">{selectedTrainer.name}</h2>
                    <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mt-2">{selectedTrainer.role}</p>
                  </div>

                  {selectedTrainer.exp && (
                    <div className="mb-8">
                      <span className="inline-flex items-center px-4 py-2 bg-green-50 text-green-700 text-xs font-bold rounded-full border border-green-100 uppercase tracking-widest">
                        {selectedTrainer.exp}
                      </span>
                    </div>
                  )}

                  <div>
                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Expertise & Background</h4>
                    <p className="text-base sm:text-lg text-gray-600 font-medium whitespace-pre-line leading-relaxed">
                      {selectedTrainer.specialization}
                    </p>
                  </div>
                </div>
              </div>

              {/* Close Button - Enhanced and Z-indexed */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTrainer(null);
                }}
                className="absolute top-6 right-6 z-[100] p-3 bg-white/95 hover:bg-white text-gray-900 rounded-full shadow-2xl border border-gray-100 transition-all duration-300 hover:scale-110 active:scale-95 group backdrop-blur-sm cursor-pointer"
                title="Close Profile"
              >
                <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
