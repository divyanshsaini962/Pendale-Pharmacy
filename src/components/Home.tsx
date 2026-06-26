import { motion } from 'motion/react';
import { 
  Truck, 
  Baby, 
  Heart, 
  Sparkles, 
  CheckCircle, 
  ArrowRight, 
  MessageSquare, 
  Star, 
  MapPin, 
  Phone, 
  Clock, 
  Pill, 
  Package, 
  HeartPulse, 
  ClipboardCheck, 
  Droplets, 
  Activity, 
  Smile,
  Users
} from 'lucide-react';
import { PageType, GOOGLE_REVIEWS, SERVICES_DATA, PRODUCT_CATEGORIES } from '../types';

interface HomeProps {
  setActivePage: (page: PageType) => void;
}

export default function Home({ setActivePage }: HomeProps) {
  
  const handleTransferClick = () => {
    setActivePage('transfer-rx');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServicesClick = () => {
    setActivePage('services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHomeHealthClick = () => {
    setActivePage('home-health');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAboutClick = () => {
    setActivePage('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Why choose us cards
  const whyChooseUs = [
    {
      icon: Truck,
      title: "Free Local Delivery",
      desc: "We deliver your prescriptions right to your door in Brampton at no extra cost. Same-day available.",
      color: "bg-emerald-50 text-brand-green border-emerald-100"
    },
    {
      icon: Smile,
      title: "Senior Co-Payment Waived",
      desc: "We waive prescription co-payments for seniors. We believe high-quality healthcare should be accessible.",
      color: "bg-blue-50 text-brand-blue border-blue-100"
    },
    {
      icon: Users,
      title: "We Know You",
      desc: "Unlike major chains, we prioritize building genuine relationships with our patients. You are never a number.",
      color: "bg-amber-50 text-amber-700 border-amber-100"
    },
    {
      icon: HeartPulse,
      title: "Complete Wellness Care",
      desc: "From full medication reviews to custom blister packs and diabetes education — complete healthcare support.",
      color: "bg-rose-50 text-rose-600 border-rose-100"
    }
  ];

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
      default: return Pill;
    }
  };

  return (
    <div id="home-page" className="overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-white via-brand-blue-light/20 to-brand-green-light/20 pt-12 pb-20 md:py-24 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Text Side */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-brand-green-light text-brand-green rounded-full text-xs sm:text-sm font-bold border border-brand-green/10"
              >
                <Sparkles className="w-4 h-4" />
                <span>Now Accepting New Patients in Brampton</span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-text tracking-tight leading-tight"
              >
                Your Trusted <br />
                <span className="text-brand-green">Community Pharmacy</span> <br />
                in Brampton
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-gray-600 text-lg sm:text-xl leading-relaxed max-w-2xl"
              >
                Personalized care, free prescription delivery, and a dedicated team that knows you by name — not just another number. Experience independent pharmacy care.
              </motion.p>

              {/* CTAs */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
              >
                <button
                  id="hero-transfer-cta"
                  onClick={handleTransferClick}
                  className="bg-brand-green hover:bg-brand-green-dark text-white text-base font-bold px-8 py-4 rounded-2xl shadow-lg shadow-brand-green/20 hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
                >
                  <span>Transfer Your Prescription</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  id="hero-services-cta"
                  onClick={handleServicesClick}
                  className="bg-white hover:bg-gray-50 text-gray-800 border-2 border-gray-200 text-base font-bold px-8 py-4 rounded-2xl shadow-xs hover:border-brand-green transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Our Services</span>
                </button>
              </motion.div>

              {/* Trust badges */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-gray-100"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-brand-green shrink-0" />
                  <span className="text-xs font-bold text-gray-700">Licensed Pharmacy</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-brand-green shrink-0" />
                  <span className="text-xs font-bold text-gray-700">Free Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-brand-green shrink-0" />
                  <span className="text-xs font-bold text-gray-700">Seniors Waived Co-pay</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-brand-green shrink-0" />
                  <span className="text-xs font-bold text-gray-700">💬 WhatsApp Active</span>
                </div>
              </motion.div>
            </div>

            {/* Image Side */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 relative"
            >
              {/* Decorative background shape */}
              <div className="absolute -inset-4 bg-brand-green/5 rounded-3xl -rotate-2 scale-105" />
              <div className="absolute -inset-4 bg-brand-blue/5 rounded-3xl rotate-2 scale-105" />
              
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="/railstick_tablet.png" 
                  alt="Railstick Tablet" 
                  className="w-full h-[450px] object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating pill highlight card */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl flex items-center gap-4 border border-white/40">
                  <div className="w-12 h-12 bg-brand-green-light rounded-xl flex items-center justify-center text-brand-green shrink-0">
                    <Truck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-brand-text">Same-Day Brampton Delivery</h4>
                    <p className="text-xs text-gray-500 font-medium">Free of charge right to your doorstep</p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US (4 cards) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-text">
              Care That Goes <span className="text-brand-green">Above and Beyond</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              As an independent pharmacy, we make health decisions personal. We offer specialized services to make sure you get premium boutique care without extra costs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05)" }}
                  className={`p-8 rounded-2xl border bg-white flex flex-col justify-between transition-all duration-300 h-full`}
                >
                  <div className="space-y-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${card.color}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-brand-text">
                      {card.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. SERVICES OVERVIEW (grid of 6 main services) */}
      <section className="py-20 bg-brand-bg border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl space-y-4">
              <span className="text-brand-blue font-bold text-sm tracking-widest uppercase">Professional Care</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-text">
                Complete Pharmacy Services
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Your health is our single highest priority. We offer a full spectrum of pharmaceutical services matching the largest chains, with personal touch.
              </p>
            </div>
            <div>
              <button 
                onClick={handleServicesClick}
                className="inline-flex items-center gap-2 text-brand-green hover:text-brand-green-dark font-bold hover:underline cursor-pointer group shrink-0"
              >
                <span>View All Services</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Grid of 6 services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.slice(0, 6).map((srv) => {
              const IconComp = getServiceIcon(srv.icon);
              return (
                <div 
                  key={srv.id}
                  className="bg-white p-8 rounded-2xl shadow-xs border border-gray-100 hover:shadow-lg hover:border-brand-green-light transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-brand-green-light/60 text-brand-green rounded-xl flex items-center justify-center group-hover:bg-brand-green group-hover:text-white transition-colors duration-300">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-brand-text group-hover:text-brand-green transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {srv.shortDesc}
                    </p>
                  </div>
                  <div className="pt-6">
                    <button 
                      onClick={handleServicesClick}
                      className="text-brand-blue text-xs font-extrabold tracking-wider uppercase flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. ABOUT SNAPSHOT */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Image side */}
            <div className="lg:col-span-5 relative order-last lg:order-first">
              <div className="absolute -inset-4 bg-brand-green/5 rounded-3xl -rotate-2" />
              <div className="relative rounded-3xl overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=800" 
                  alt="Pendale Pharmacy storefront and medication organization" 
                  className="w-full h-[400px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Text side */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-brand-blue font-bold text-sm tracking-widest uppercase">Our Philosophy</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-text leading-tight">
                More Than a Pharmacy — <br />
                We're Your Health Partner
              </h2>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                Welcome to Pendale Pharmacy. Our team of pharmacists is dedicated towards helping our patients achieve their health goals. Unlike chain pharmacies, we get to know and build relations with our patients, allowing us to give you a customized and high quality pharmaceutical experience unlike any other.
              </p>
              <p className="text-gray-600 text-base leading-relaxed">
                We believe healthcare should be humble, straightforward, and supportive. Whether you need assistance filing insurance, coordination with family physicians, or detailed injection tutorials, we are here to walk with you every step of the way.
              </p>
              <div className="pt-2">
                <button
                  onClick={handleAboutClick}
                  className="inline-flex items-center gap-2 bg-brand-green/10 text-brand-green hover:bg-brand-green hover:text-white transition-all duration-300 font-bold px-6 py-3 rounded-xl cursor-pointer"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. HOME HEALTH CARE PRODUCTS */}
      <section className="py-20 bg-brand-bg border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-brand-blue font-bold text-sm tracking-widest uppercase">In-Store Availability</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-text">
              Home Health Care Products
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              We supply medical accessories and equipment to support comfort, safety, and recovery in your home.
            </p>
          </div>

          {/* 4 Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {PRODUCT_CATEGORIES.map((prod) => (
              <div 
                key={prod.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-brand-green shadow-xs hover:shadow-lg transition-all duration-300 group flex flex-col h-full cursor-pointer"
                onClick={handleHomeHealthClick}
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={prod.unsplashUrl} 
                    alt={prod.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <h4 className="absolute bottom-4 left-4 text-white font-display font-bold text-lg">
                    {prod.title}
                  </h4>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {prod.description}
                  </p>
                  <span className="text-brand-green font-bold text-xs flex items-center gap-1 group-hover:gap-2 transition-all">
                    <span>Browse Options</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center bg-white p-6 rounded-2xl border border-gray-100 max-w-2xl mx-auto">
            <p className="text-gray-700 font-medium">
              📍 Visit us in-store to browse our full range or call us at <a href="tel:9057896500" className="text-brand-green font-bold hover:underline">905-789-6500</a> to check exact stock.
            </p>
          </div>

        </div>
      </section>

      {/* 6. GOOGLE REVIEWS SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl space-y-4">
              <span className="text-brand-blue font-bold text-sm tracking-widest uppercase">Verified Patient Reviews</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-text">
                What Our Patients Say ⭐
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Real feedback from members of our Brampton community. We work hard everyday to provide exceptional, patient-centered care.
              </p>
            </div>
            
            {/* Rating summary */}
            <div className="bg-brand-green-light border border-brand-green/10 p-5 rounded-2xl flex items-center gap-4 shrink-0">
              <div className="w-12 h-12 bg-brand-green text-white rounded-xl flex items-center justify-center font-display font-bold text-xl">
                5.0
              </div>
              <div>
                <div className="flex items-center text-amber-500 mb-0.5">
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                </div>
                <span className="text-xs font-bold text-gray-700">Google Business Rating</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {GOOGLE_REVIEWS.map((rev) => (
              <div 
                key={rev.id}
                className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow relative"
              >
                {/* 5 stars */}
                <div className="space-y-4">
                  <div className="flex text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed italic">
                    "{rev.text}"
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-gray-50 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-brand-green text-white font-display font-bold text-xs flex items-center justify-center">
                    {rev.avatarUrl}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-brand-text">{rev.author}</h4>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{rev.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. WHATSAPP CTA STRIP (green bg) */}
      <section className="bg-brand-green text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="space-y-2">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                Have a Quick Question? Message Us!
              </h3>
              <p className="text-brand-green-light text-sm sm:text-base max-w-xl">
                Need to confirm if your prescription is ready, or checking item availability? Chat directly with our pharmacist on WhatsApp.
              </p>
            </div>
            <div className="shrink-0 flex flex-col items-center gap-2">
              <a 
                href="https://wa.me/16476416560" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20ba5a] text-white text-base font-extrabold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3 transform hover:-translate-y-0.5"
              >
                <MessageSquare className="w-6 h-6 fill-white text-[#25D366]" />
                <span>Message +1 (647) 641-6560</span>
              </a>
              <span className="text-xs text-brand-green-light font-medium">
                We usually respond within minutes during business hours
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 8. LOCATION + HOURS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Info and Hours */}
            <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-brand-blue font-bold text-sm tracking-widest uppercase">Come Visit Us</span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-text">
                  Visit Us in Brampton
                </h2>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  We are conveniently located on Bovaird Drive West in Brampton, easily accessible with spacious parking and transit access. Come by for consultations or a free blood pressure reading!
                </p>
              </div>

              {/* Quick Details */}
              <div className="space-y-4 p-6 bg-brand-bg rounded-2xl border border-gray-100">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-brand-text">Address</h4>
                    <p className="text-xs text-gray-500 mt-0.5">831 Bovaird Drive West, Brampton, Ontario L6X 0T9</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-brand-text">Phone / WhatsApp Contact</h4>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Phone: <a href="tel:9057896500" className="hover:underline text-brand-green font-bold">905-789-6500</a><br />
                      WhatsApp: <a href="https://wa.me/16476416560" target="_blank" rel="noopener noreferrer" className="hover:underline text-brand-green font-bold">+1 (647) 641-6560</a>
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-brand-text">Hours</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Monday to Saturday: 10:00 AM – 6:00 PM<br />Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setActivePage('contact')}
                  className="w-full sm:w-auto bg-brand-blue hover:bg-brand-blue-dark text-white font-bold px-6 py-3.5 rounded-xl transition-all duration-300 text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Get Driving Directions</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="lg:col-span-7 h-[350px] lg:h-auto min-h-[400px] rounded-3xl overflow-hidden shadow-xl border border-gray-100 relative">
              <iframe
                title="Pendale Pharmacy Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2884.2259160534293!2d-79.8058204233633!3d43.705886671099616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b14421b452819%3A0xc6cb526fa743b35d!2s831%20Bovaird%20Dr%20W%2C%20Brampton%2C%20ON%20L6X%200T9!5e0!3m2!1sen!2sca!4v1710000000000!5m2!1sen!2sca"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
