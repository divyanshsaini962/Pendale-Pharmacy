import { motion } from 'motion/react';
import { 
  Accessibility, 
  Activity, 
  Ambulance, 
  Layers, 
  PhoneCall, 
  MapPin, 
  Check, 
  Sparkles,
  Info
} from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../types';

export default function HomeHealth() {
  
  // Helper to get category icon
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Accessibility': return Accessibility;
      case 'Activity': return Activity;
      case 'Ambulance': return Ambulance;
      case 'Layers': return Layers;
      default: return Accessibility;
    }
  };

  return (
    <div id="home-health-page" className="py-12 sm:py-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue-light text-brand-blue rounded-full text-xs sm:text-sm font-bold border border-brand-blue/10"
          >
            <Sparkles className="w-4 h-4" />
            <span>High Quality Medical Equipment</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl sm:text-5xl font-extrabold text-brand-text tracking-tight"
          >
            Home Health Care Products
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg sm:text-xl leading-relaxed"
          >
            Enhancing comfort, independence, and safety in your daily life. Visit us in-store to browse our full selection or talk to our fitting specialists.
          </motion.p>
        </div>

        {/* Product Categories Section */}
        <div className="grid grid-cols-1 gap-16 mb-20">
          {PRODUCT_CATEGORIES.map((prod, index) => {
            const IconComp = getCategoryIcon(prod.icon);
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={prod.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-xs hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Image & Header Side */}
                <div className={`lg:col-span-5 relative h-64 lg:h-auto min-h-[300px] ${isEven ? 'lg:order-first' : 'lg:order-last'}`}>
                  <img 
                    src={prod.unsplashUrl} 
                    alt={prod.title} 
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Tint overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-brand-text/80 via-brand-text/40 to-transparent" />
                  
                  {/* Floating Title block */}
                  <div className="absolute bottom-6 left-6 right-6 lg:bottom-10 lg:left-10 text-white space-y-2">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white mb-2">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                      {prod.title}
                    </h2>
                  </div>
                </div>

                {/* Content Side */}
                <div className="lg:col-span-7 p-6 sm:p-10 space-y-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      {prod.longDescription}
                    </p>

                    {/* Subcategories grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                      {prod.subcategories.map((sub, sIdx) => (
                        <div key={sIdx} className="space-y-2 bg-brand-bg/60 p-4 rounded-xl border border-gray-50">
                          <h4 className="font-display font-bold text-sm text-brand-green">
                            {sub.name}
                          </h4>
                          <ul className="space-y-1.5">
                            {sub.items.map((item, itemIdx) => (
                              <li key={itemIdx} className="flex items-center gap-2 text-xs text-gray-700 font-medium">
                                <Check className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Fittings Callout */}
                  {prod.id === 'compression-stockings' && (
                    <div className="bg-brand-blue-light/50 border border-brand-blue/10 rounded-xl p-4 flex items-start gap-3 mt-4">
                      <Info className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                      <p className="text-xs text-brand-blue-dark font-medium leading-relaxed">
                        <strong>Fitting Service:</strong> Our trained pharmacy team performs professional compression fittings to guarantee perfect pressure and comfort. Walk-in or schedule an appointment.
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Contact and Availability Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-md text-center space-y-6 max-w-4xl mx-auto"
        >
          <div className="w-12 h-12 bg-brand-green-light text-brand-green rounded-full flex items-center justify-center mx-auto">
            <PhoneCall className="w-6 h-6" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-text">
            Check Stock & Availability Instantly
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base max-w-2xl mx-auto">
            Some specialty home health care products or custom compression levels may need to be specially measured or ordered. Give us a call or stop by in-person and we will secure exactly what you need.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href="tel:9057896500"
              className="w-full sm:w-auto bg-brand-green hover:bg-brand-green-dark text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Call Us: 905-789-6500</span>
            </a>
            <a
              href="https://wa.me/16476416560"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>WhatsApp Message</span>
            </a>
          </div>

          <div className="text-xs text-gray-400 font-medium flex items-center justify-center gap-2 pt-2">
            <MapPin className="w-4 h-4 text-brand-blue" />
            <span>Store address: 831 Bovaird Drive West, Brampton ON</span>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
