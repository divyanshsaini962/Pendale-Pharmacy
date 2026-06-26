import { motion } from 'motion/react';
import { 
  Heart, 
  Users, 
  Sparkles, 
  ShieldCheck, 
  Plus, 
  ArrowRight,
  UserCheck,
  Stethoscope
} from 'lucide-react';
import { PageType, TEAM_MEMBERS } from '../types';

interface AboutProps {
  setActivePage: (page: PageType) => void;
}

export default function About({ setActivePage }: AboutProps) {
  
  const handleTransferClick = () => {
    setActivePage('transfer-rx');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const values = [
    {
      icon: Heart,
      title: "Patient-First Care",
      desc: "Every recommendation we make and service we provide centers entirely on your physical, emotional, and financial wellbeing.",
      color: "text-emerald-600 bg-emerald-50 border-emerald-100"
    },
    {
      icon: Users,
      title: "Community Focus",
      desc: "We live and work in Brampton. Supporting local charities, local schools, and keeping our neighbors healthy is our pride.",
      color: "text-brand-blue bg-brand-blue-light border-brand-blue-light/50"
    },
    {
      icon: Sparkles,
      title: "Personalized Service",
      desc: "No long lines, automated phone tag, or cold services. We know your family and work proactively to simplify your health regimen.",
      color: "text-amber-600 bg-amber-50 border-amber-100"
    }
  ];

  return (
    <div id="about-page" className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Text Side */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-brand-blue font-bold text-sm tracking-widest uppercase">Our Story</span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-brand-text tracking-tight leading-tight">
              About Pendale Pharmacy
            </h1>
            
            <div className="space-y-4 text-gray-600 text-base sm:text-lg leading-relaxed">
              <p className="font-medium text-brand-text">
                Welcome to Pendale Pharmacy. Our team of pharmacists is dedicated towards helping our patients achieve their health goals.
              </p>
              <p>
                Our patients are the core of our business and so our team has streamlined the process to ensure that you receive the best pharmaceutical care. In contrast to chain pharmacies, we get to know and build relations with our patients, allowing us to give you a customized and high quality pharmaceutical experience unlike any other.
              </p>
              <p>
                We believe that health is a collaborative effort. Our pharmacists do not just dispense medicine—we explain how it works, find ways to save you money on co-payments, monitor side effects, and make sure you feel heard.
              </p>
            </div>
          </div>

          {/* Image Side */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-4 bg-brand-green/5 rounded-3xl rotate-2" />
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600" 
                alt="Pharmacist consult room at Pendale Pharmacy" 
                className="w-full h-[400px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>

        {/* Values Section */}
        <div className="py-16 border-t border-b border-gray-100 mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="font-display text-3xl font-extrabold text-brand-text">
              The Values That Guide Us
            </h2>
            <p className="text-gray-500 text-sm sm:text-base">
              At Pendale Pharmacy, our clinical decisions and relationship standards rest on three core pillars.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, idx) => {
              const IconComp = v.icon;
              return (
                <div key={idx} className="p-8 rounded-2xl border border-gray-100 bg-brand-bg/40 space-y-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${v.color}`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-brand-text">
                    {v.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-brand-blue font-bold text-sm tracking-widest uppercase">Expertise & Care</span>
            <h2 className="font-display text-3xl font-extrabold text-brand-text">
              Meet Our Healthcare Professionals
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Dedicated, compassionate experts working to streamline your clinical pharmacy needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {TEAM_MEMBERS.map((member, idx) => (
              <div key={idx} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-xs flex flex-col sm:flex-row">
                <div className="w-full sm:w-44 h-56 sm:h-auto shrink-0 relative">
                  <img 
                    src={member.imageUrl} 
                    alt={member.name} 
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-lg text-brand-text leading-tight">
                      {member.name}
                    </h3>
                    <p className="text-brand-green text-xs font-extrabold tracking-wider uppercase">
                      {member.role}
                    </p>
                    <p className="text-gray-400 text-[10px] font-bold leading-tight uppercase">
                      {member.qualifications}
                    </p>
                    <p className="text-gray-600 text-xs leading-relaxed pt-1">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Licensing Regulated Body Check */}
        <div className="bg-brand-bg border border-gray-100 rounded-3xl p-8 sm:p-10 mb-16 flex flex-col md:flex-row items-center gap-6 max-w-4xl mx-auto">
          <div className="w-16 h-16 bg-white text-brand-green border border-brand-green/10 rounded-2xl flex items-center justify-center shrink-0 shadow-xs">
            <ShieldCheck className="w-9 h-9" />
          </div>
          <div className="space-y-2 flex-1">
            <h4 className="font-display font-extrabold text-brand-text text-base sm:text-lg">
              Regulated by the Ontario College of Pharmacists
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Pendale Pharmacy operates in full compliance with the guidelines set forth by the Ontario College of Pharmacists (OCP). Every pharmacist on duty is licensed and registered provincially to guarantee the highest level of clinical safety and prescription dispensing accuracy.
            </p>
          </div>
        </div>

        {/* Bottom CTA Block */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-brand-green text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 max-w-4xl mx-auto shadow-xl"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
            Ready to Experience Personalized Pharmacy Care?
          </h2>
          <p className="text-brand-green-light text-sm sm:text-base max-w-2xl mx-auto">
            Switching your prescriptions is incredibly straightforward. It takes less than 5 minutes—we contact your current pharmacy, coordinate transfers, and handle all details.
          </p>
          <div className="pt-2">
            <button
              onClick={handleTransferClick}
              className="w-full sm:w-auto bg-white text-brand-green hover:bg-brand-green-light font-bold px-8 py-3.5 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2 mx-auto cursor-pointer"
            >
              <span>Transfer Your Prescription Today</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
