import { Plus, Mail, Phone, MessageSquare, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { PageType } from '../types';

interface FooterProps {
  setActivePage: (page: PageType) => void;
}

export default function Footer({ setActivePage }: FooterProps) {
  const handlePageClick = (page: PageType) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-brand-green text-white pt-16 pb-8 border-t border-brand-green-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Logo & Tagline Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => handlePageClick('home')}>
              <div className="w-10 h-10 bg-white text-brand-green rounded-xl flex items-center justify-center">
                <Plus className="w-6 h-6 stroke-[3]" />
              </div>
              <div>
                <span className="block font-display text-xl font-extrabold text-white tracking-tight leading-none">
                  Pendale
                </span>
                <span className="block font-sans text-[10px] font-bold text-brand-green-light tracking-[0.2em] uppercase mt-1">
                  Pharmacy
                </span>
              </div>
            </div>
            <p className="text-white/80 text-sm max-w-xs leading-relaxed">
              "Your Health. Our Priority."<br />
              Personalized healthcare and free local delivery from an independent community pharmacy in Brampton you can count on.
            </p>
            <div className="pt-2 flex items-center gap-2 text-brand-green-light text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Regulated by the Ontario College of Pharmacists</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-display text-base font-bold text-brand-green-light tracking-wide uppercase mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <button 
                  onClick={() => handlePageClick('home')} 
                  className="text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePageClick('services')} 
                  className="text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  Pharmacy Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePageClick('home-health')} 
                  className="text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  Home Health Care
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePageClick('about')} 
                  className="text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  About Our Team
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePageClick('transfer-rx')} 
                  className="text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  Transfer Prescription
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handlePageClick('contact')} 
                  className="text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  Contact & Directions
                </button>
              </li>
            </ul>
          </div>

          {/* Hours Column */}
          <div>
            <h3 className="font-display text-base font-bold text-brand-green-light tracking-wide uppercase mb-5">
              Operating Hours
            </h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex justify-between items-center py-1 border-b border-white/10">
                <span className="font-medium">Mon - Fri:</span>
                <span>10:00 AM – 6:00 PM</span>
              </li>
              <li className="flex justify-between items-center py-1 border-b border-white/10">
                <span className="font-medium">Saturday:</span>
                <span>10:00 AM – 6:00 PM</span>
              </li>
              <li className="flex justify-between items-center py-1">
                <span className="font-medium text-white/55">Sunday:</span>
                <span className="text-white/55 font-semibold">Closed</span>
              </li>
            </ul>
            <div className="mt-4 flex items-start gap-2 text-xs text-white/70 bg-black/10 p-3 rounded-lg">
              <Clock className="w-4 h-4 text-brand-green-light shrink-0 mt-0.5" />
              <span>Please contact us ahead of public holidays to confirm holiday hours.</span>
            </div>
          </div>

          {/* Contact Details Column */}
          <div>
            <h3 className="font-display text-base font-bold text-brand-green-light tracking-wide uppercase mb-5">
              Get In Touch
            </h3>
            <ul className="space-y-4 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-green-light shrink-0 mt-0.5" />
                <span>
                  831 Bovaird Drive West,<br />
                  Brampton, ON L6X 0T9
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-green-light shrink-0" />
                <a href="tel:9057896500" className="hover:text-white transition-colors">
                  905-789-6500
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-brand-green-light shrink-0" />
                <a href="https://wa.me/16476416560" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  WhatsApp: +1 (647) 641-6560
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-green-light shrink-0" />
                <a href="mailto:pendalepharmacy@gmail.com" className="hover:text-white transition-colors break-all">
                  pendalepharmacy@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Regulatory & Compliance Note */}
        <div className="border-t border-white/10 pt-8 pb-4 text-center text-xs text-white/60 space-y-2">
          <p>
            Pendale Pharmacy is fully licensed and regulated by the Ontario College of Pharmacists (OCP). All pharmacists are registered under provincial guidelines to offer pharmacy care, medication reviews, and diabetes support services.
          </p>
          <p>
            We adhere strictly to health privacy laws (PHIPA) to safeguard your personal health information.
          </p>
        </div>

        {/* Subfooter */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/70">
          <div>
            © {currentYear} Pendale Pharmacy. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="https://pendalepharmacy.ca" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">pendalepharmacy.ca</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
