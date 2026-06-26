import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 pointer-events-none">
      
      {/* Tooltip message */}
      <motion.div
        initial={{ opacity: 0, x: 20, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="hidden md:flex bg-white text-gray-800 text-xs font-semibold px-3 py-2 rounded-xl shadow-lg border border-gray-100 items-center gap-1.5 pointer-events-auto"
      >
        <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
        <span>Need help? WhatsApp Us!</span>
      </motion.div>

      {/* Floating Button */}
      <motion.a
        id="floating-whatsapp-button"
        href="https://wa.me/16476416560"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
        className="pointer-events-auto flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-xl hover:bg-[#20ba5a] transition-all duration-300 hover:scale-110 active:scale-95"
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ 
          type: 'spring', 
          stiffness: 260, 
          damping: 20, 
          delay: 0.5 
        }}
        whileHover={{
          y: -4,
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.15), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
        }}
      >
        <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
      </motion.a>

    </div>
  );
}
