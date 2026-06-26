import { motion } from 'motion/react';
import { 
  Pill, 
  Package, 
  Truck, 
  HeartPulse, 
  ClipboardCheck, 
  Droplets, 
  Activity, 
  MessageSquareText, 
  ChevronRight, 
  Sparkles,
  PhoneCall,
  MessageCircle,
  ShieldAlert,
  Baby
} from 'lucide-react';
import { PageType, SERVICES_DATA } from '../types';

interface ServicesProps {
  setActivePage: (page: PageType) => void;
}

export default function Services({ setActivePage }: ServicesProps) {

  // Helper to get service icon
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Pill': return Pill;
      case 'Package': return Package;
      case 'Truck': return Truck;
      case 'HeartPulse': return HeartPulse;
      case 'ClipboardCheck': return ClipboardCheck;
      case 'Droplets': return Droplets;
      case 'Activity': return Activity;
      case 'MessageSquareText': return MessageSquareText;
      default: return Pill;
    }
  };

  const handleTransferClick = () => {
    setActivePage('transfer-rx');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactClick = () => {
    setActivePage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="services-page" className="py-12 sm:py-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-brand-green-light text-brand-green rounded-full text-xs sm:text-sm font-bold border border-brand-green/10"
          >
            <Sparkles className="w-4 h-4" />
            <span>Regulated by OCP Ontario</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl sm:text-5xl font-extrabold text-brand-text tracking-tight"
          >
            Complete Pharmacy Services in Brampton
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg sm:text-xl leading-relaxed"
          >
            Personalized, professional care tailored to your family's needs. We make managing your health seamless, comfortable, and affordable.
          </motion.p>
        </div>

        {/* Dynamic Detailed Services List */}
        <div className="space-y-12 mb-20">
          {SERVICES_DATA.map((srv, index) => {
            const IconComponent = getServiceIcon(srv.icon);
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className={`bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xs hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center`}
              >
                {/* Icon & Title block */}
                <div className={`lg:col-span-5 space-y-4 ${isEven ? 'lg:order-first' : 'lg:order-last'}`}>
                  <div className="w-16 h-16 bg-brand-green-light text-brand-green rounded-2xl flex items-center justify-center">
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-text">
                    {srv.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                    {srv.fullDesc}
                  </p>
                  
                  {/* Service Specific Quick Actions */}
                  <div className="pt-2 flex flex-wrap gap-3">
                    {srv.id === 'prescription-services' || srv.id === 'compliance-packaging' || srv.id === 'free-prescription-delivery' ? (
                      <button
                        onClick={handleTransferClick}
                        className="bg-brand-green hover:bg-brand-green-dark text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
                      >
                        Transfer Prescription Now
                      </button>
                    ) : (
                      <button
                        onClick={handleContactClick}
                        className="bg-brand-blue hover:bg-brand-blue-dark text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
                      >
                        Inquire Online
                      </button>
                    )}
                    <a 
                      href="tel:9057896500"
                      className="border border-gray-200 hover:border-brand-green hover:bg-gray-50 text-gray-700 text-xs font-bold px-4 py-2.5 rounded-lg transition-all flex items-center gap-1.5"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-brand-blue" />
                      <span>Call Pharmacy</span>
                    </a>
                  </div>
                </div>

                {/* Bullet details block */}
                <div className="lg:col-span-7 bg-brand-bg/50 border border-gray-100 p-6 sm:p-8 rounded-2xl">
                  <h3 className="font-display text-sm font-extrabold text-brand-blue uppercase tracking-wider mb-4">
                    Key Features & Benefits
                  </h3>
                  <ul className="space-y-3.5">
                    {srv.bulletPoints.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-brand-green-light text-brand-green flex items-center justify-center shrink-0 mt-0.5">
                          <ChevronRight className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                        <span className="text-gray-700 text-sm sm:text-base font-medium">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Senior Services Highlight Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-radial from-brand-green-dark to-brand-green text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/5 rounded-full blur-2xl" />
          <div className="absolute -left-12 -top-12 w-64 h-64 bg-brand-blue/10 rounded-full blur-2xl" />

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            <span className="bg-white/15 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest text-brand-green-light">
              👴 Special Services for Seniors
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
              Waived Co-Payments & Complete Care for Seniors
            </h2>
            <p className="text-brand-green-light text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
              We understand that managing multiple health conditions and prescriptions can be challenging as we age. At Pendale Pharmacy, we go the extra mile for our senior patients to ensure absolute peace of mind.
            </p>

            {/* Quick features grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 text-left">
              <div className="bg-white/10 backdrop-blur-xs p-5 rounded-xl border border-white/10">
                <h4 className="font-bold text-sm text-brand-green-light mb-1">💰 Waived Co-Payments</h4>
                <p className="text-xs text-white/80 leading-relaxed">We waive Ontario drug co-payments for eligible senior cards, ensuring zero out-of-pocket stress.</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xs p-5 rounded-xl border border-white/10">
                <h4 className="font-bold text-sm text-brand-green-light mb-1">📦 Free Blister Packaging</h4>
                <p className="text-xs text-white/80 leading-relaxed">Perfect, error-free dosing calendars organized by morning, noon, evening, and bedtime. No setup fee.</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xs p-5 rounded-xl border border-white/10">
                <h4 className="font-bold text-sm text-brand-green-light mb-1">🚗 Home Delivery</h4>
                <p className="text-xs text-white/80 leading-relaxed">Free prescription delivery straight to your living room door anywhere in Brampton, ON.</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xs p-5 rounded-xl border border-white/10">
                <h4 className="font-bold text-sm text-brand-green-light mb-1">🩺 Medication Reviews</h4>
                <p className="text-xs text-white/80 leading-relaxed">Comprehensive private consultations to double-check safety, interactions, and ease of use.</p>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleTransferClick}
                className="w-full sm:w-auto bg-white text-brand-green hover:bg-brand-green-light text-sm font-bold px-8 py-3.5 rounded-xl shadow-lg transition-colors cursor-pointer"
              >
                Register Your Family Member
              </button>
              <a
                href="https://wa.me/16476416560"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto border border-white/30 hover:bg-white/10 text-white text-sm font-bold px-8 py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
