import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageType } from './types';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Home from './components/Home';
import Services from './components/Services';
import HomeHealth from './components/HomeHealth';
import About from './components/About';
import TransferRx from './components/TransferRx';
import Contact from './components/Contact';
import { X, ShieldCheck, Heart } from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState<PageType>('home');
  const [showLegalModal, setShowLegalModal] = useState<'privacy' | 'terms' | null>(null);

  // SEO Optimization & Title Management based on Active Page
  useEffect(() => {
    let title = "Pendale Pharmacy | Community Pharmacy in Brampton Ontario";
    let metaDesc = "Independent pharmacy in Brampton offering free prescription delivery, senior co-payment waivers, compliance packaging, diabetes education and more. Call 905-789-6500.";

    switch (activePage) {
      case 'home':
        title = "Pendale Pharmacy | Community Pharmacy in Brampton Ontario";
        break;
      case 'services':
        title = "Pharmacy Services | Pendale Pharmacy Brampton";
        metaDesc = "Explore complete pharmacy services in Brampton including prescription refills, free delivery, waived senior co-payments, and custom blister packaging.";
        break;
      case 'home-health':
        title = "Home Health Care Products | Pendale Pharmacy Brampton";
        metaDesc = "We carry medical equipment in-store: canes, walkers, blood pressure monitors, glucose meters, braces, and fitted compression stockings. Call 905-789-6500.";
        break;
      case 'about':
        title = "About Our Team | Pendale Pharmacy Brampton Ontario";
        metaDesc = "Get to know Pendale Pharmacy - Brampton's independent boutique community health partner. Learn about our licensed pharmacists and compliance safety.";
        break;
      case 'transfer-rx':
        title = "Transfer Your Prescription | Pendale Pharmacy Brampton";
        metaDesc = "Switching to Pendale Pharmacy is simple. Fill out our secure form or WhatsApp us in 5 minutes, we do the rest. Free delivery & senior co-pay waivers.";
        break;
      case 'contact':
        title = "Contact & Directions | Pendale Pharmacy Brampton";
        metaDesc = "Find us on Bovaird Drive West in Brampton, Ontario. Check our hours (Mon-Sat 10am-6pm), call 905-789-6500, or send us a secure message.";
        break;
    }

    document.title = title;

    // Update meta tags dynamically
    let descMeta = document.querySelector('meta[name="description"]');
    if (!descMeta) {
      descMeta = document.createElement('meta');
      descMeta.setAttribute('name', 'description');
      document.head.appendChild(descMeta);
    }
    descMeta.setAttribute('content', metaDesc);

    // Update keywords meta
    let keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (!keywordsMeta) {
      keywordsMeta = document.createElement('meta');
      keywordsMeta.setAttribute('name', 'keywords');
      document.head.appendChild(keywordsMeta);
    }
    keywordsMeta.setAttribute('content', 'pharmacy Brampton, prescription delivery Brampton, independent pharmacy Brampton Ontario, blister pack pharmacy Brampton, senior pharmacy Brampton, Bovaird pharmacy Brampton, medication review Ontario, diabetes education pharmacy Brampton');

  }, [activePage]);

  // Support legal anchors in footer
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#privacy') {
        setShowLegalModal('privacy');
      } else if (hash === '#terms') {
        setShowLegalModal('terms');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial check
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const closeLegalModal = () => {
    setShowLegalModal(null);
    // Remove hash from address bar without reloading
    window.history.pushState("", document.title, window.location.pathname + window.location.search);
  };

  const renderActivePage = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} />;
      case 'services':
        return <Services setActivePage={setActivePage} />;
      case 'home-health':
        return <HomeHealth />;
      case 'about':
        return <About setActivePage={setActivePage} />;
      case 'transfer-rx':
        return <TransferRx />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. TOP ALERT BAR */}
      <AnnouncementBar />

      {/* 2. STICKY MAIN HEADER */}
      <Header activePage={activePage} setActivePage={setActivePage} />

      {/* 3. CORE PAGE WRAPPER WITH MOTION ANIMATIONS */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 4. FOOTER AREA */}
      <Footer setActivePage={setActivePage} />

      {/* 5. FLOATING WHATSAPP CHAT BUTTON */}
      <FloatingWhatsApp />

      {/* 6. LEGAL PRIVACY & TERMS OF USE MODAL */}
      <AnimatePresence>
        {showLegalModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={closeLegalModal}
              className="absolute inset-0 bg-black"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 20 }}
              className="relative bg-white text-gray-800 rounded-3xl max-w-2xl w-full p-6 sm:p-10 shadow-2xl overflow-y-auto max-h-[85vh] border border-gray-100 z-10"
            >
              {/* Close Button */}
              <button
                onClick={closeLegalModal}
                className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-colors focus:outline-hidden"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              {showLegalModal === 'privacy' ? (
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-brand-green border-b border-gray-100 pb-4">
                    <ShieldCheck className="w-6 h-6 shrink-0" />
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl">
                      Patient Privacy Policy (PHIPA Compliance)
                    </h2>
                  </div>

                  <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-gray-600">
                    <p>
                      At <strong>Pendale Pharmacy</strong>, your health privacy is absolute. In accordance with the <em>Personal Health Information Protection Act, 2004 (PHIPA)</em>, we collect, use, and disclose personal health information only to coordinate and provide you with high-quality pharmacy services.
                    </p>
                    <h3 className="font-bold text-brand-text text-sm">1. Collection of Health Records</h3>
                    <p>
                      We gather details such as your full name, date of birth, contact information, medical history, details regarding your family doctor, and insurance specifications. This information is loaded securely into our encrypted system.
                    </p>
                    <h3 className="font-bold text-brand-text text-sm">2. Safe Transfer & Communication</h3>
                    <p>
                      When you submit a prescription transfer request or message us via WhatsApp, your data is handled strictly by certified pharmacy staff. We do not sell or lease patient records to third-party marketing entities under any conditions.
                    </p>
                    <h3 className="font-bold text-brand-text text-sm">3. Your Consent Rights</h3>
                    <p>
                      You have full access to view, update, or request copies of your health profile. For clarifications regarding records management, please reach out directly to Dr. Sameh Awad at the store location or call 905-789-6500.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-brand-blue border-b border-gray-100 pb-4">
                    <Heart className="w-6 h-6 shrink-0" />
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl">
                      Pharmacy Terms of Use
                    </h2>
                  </div>

                  <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-gray-600">
                    <p>
                      Welcome to <strong>pendalepharmacy.ca</strong>. By exploring this website or completing prescription transfer requests, you agree to comply with provincial health guidelines and our operating terms.
                    </p>
                    <h3 className="font-bold text-brand-text text-sm">1. Medical Content Information</h3>
                    <p>
                      The clinical descriptions, guides, and services listed on this website serve purely as informational material and general health support. This content does not substitute professional diagnoses, physician instructions, or in-person health consultation. Always seek help from certified pharmacists regarding symptoms.
                    </p>
                    <h3 className="font-bold text-brand-text text-sm">2. Prescription Transfers</h3>
                    <p>
                      When requesting a prescription transfer, you verify that you are the patient or have explicit, legal authorization from the patient to trigger transfers. We reserve the right to verify identities in-person during dispensing.
                    </p>
                    <h3 className="font-bold text-brand-text text-sm">3. Limitation of Liability</h3>
                    <p>
                      Pendale Pharmacy and its staff will not be liable for any health outcomes or errors resulting from incomplete or inaccurate medical history supplied by patients during onboarding.
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-8 pt-4 border-t border-gray-100 text-center">
                <button
                  onClick={closeLegalModal}
                  className="bg-brand-green hover:bg-brand-green-dark text-white font-bold px-6 py-2.5 rounded-xl transition-colors text-sm cursor-pointer"
                >
                  Close Window
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
