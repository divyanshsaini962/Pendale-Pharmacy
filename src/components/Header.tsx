import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Plus, Heart, Phone, ClipboardCopy } from 'lucide-react';
import { PageType } from '../types';

interface HeaderProps {
  activePage: PageType;
  setActivePage: (page: PageType) => void;
}

export default function Header({ activePage, setActivePage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { label: string; value: PageType }[] = [
    { label: 'Home', value: 'home' },
    { label: 'Services', value: 'services' },
    { label: 'Home Health Care', value: 'home-health' },
    { label: 'About', value: 'about' },
    { label: 'Transfer Rx', value: 'transfer-rx' },
    { label: 'Contact', value: 'contact' },
  ];

  const handleNavClick = (page: PageType) => {
    setActivePage(page);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <div 
            id="header-logo"
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => handleNavClick('home')}
          >
            <div className="relative flex items-center justify-center w-11 h-11 bg-brand-green text-white rounded-xl shadow-md group-hover:bg-brand-green-dark transition-all duration-300">
              <Plus className="w-6 h-6 stroke-[3]" />
              <Heart className="absolute w-3.5 h-3.5 text-white/40 fill-white/10" style={{ transform: 'translate(0px, 0px)' }} />
            </div>
            <div>
              <span className="block font-display text-xl sm:text-2xl font-extrabold text-brand-green tracking-tight leading-none">
                Pendale
              </span>
              <span className="block font-sans text-xs font-bold text-brand-blue tracking-[0.2em] uppercase mt-1">
                Pharmacy
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activePage === item.value;
              return (
                <button
                  key={item.value}
                  onClick={() => handleNavClick(item.value)}
                  className={`relative px-4 py-2 font-display text-sm font-semibold rounded-lg transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? 'text-brand-green' 
                      : 'text-gray-600 hover:text-brand-green hover:bg-brand-green-light/30'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div 
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-brand-green rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="tel:9057896500" 
              className="flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-brand-green transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-blue" />
              <span>905-789-6500</span>
            </a>
            <button
              id="transfer-rx-btn-desktop"
              onClick={() => handleNavClick('transfer-rx')}
              className="bg-brand-green hover:bg-brand-green-dark text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-md shadow-brand-green/20 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
            >
              <ClipboardCopy className="w-4 h-4" />
              <span>Transfer Prescription</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center lg:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-brand-green p-2 rounded-lg transition-colors focus:outline-hidden"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Slide-in Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            />

            {/* Slide-in Menu */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-[80vw] max-w-sm bg-brand-green text-white z-50 shadow-2xl flex flex-col lg:hidden"
            >
              <div className="flex justify-between items-center h-20 px-6 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white text-brand-green rounded-lg flex items-center justify-center">
                    <Plus className="w-5 h-5 stroke-[3]" />
                  </div>
                  <span className="font-display font-bold text-lg tracking-tight">Pendale Rx</span>
                </div>
                <button
                  id="mobile-menu-close"
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/10 text-white transition-colors focus:outline-hidden"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Items */}
              <div className="flex-1 px-6 py-8 flex flex-col gap-4 overflow-y-auto">
                {navItems.map((item) => {
                  const isActive = activePage === item.value;
                  return (
                    <button
                      key={item.value}
                      onClick={() => handleNavClick(item.value)}
                      className={`text-left py-3 px-4 rounded-xl text-lg font-display font-semibold transition-all duration-200 cursor-pointer ${
                        isActive 
                          ? 'bg-white text-brand-green shadow-lg shadow-black/10' 
                          : 'text-white/80 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Mobile Footer Area */}
              <div className="p-6 border-t border-white/10 bg-brand-green-dark/50 flex flex-col gap-4">
                <a 
                  href="tel:9057896500" 
                  className="flex items-center gap-3 py-2 text-white/90 hover:text-white transition-colors justify-center font-bold"
                >
                  <Phone className="w-5 h-5 text-brand-green-light" />
                  <span>905-789-6500</span>
                </a>
                <button
                  id="transfer-rx-btn-mobile"
                  onClick={() => handleNavClick('transfer-rx')}
                  className="w-full bg-white text-brand-green hover:bg-brand-green-light font-bold py-3.5 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ClipboardCopy className="w-5 h-5" />
                  <span>Transfer Prescription</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
