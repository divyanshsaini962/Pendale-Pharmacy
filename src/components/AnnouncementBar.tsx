import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Truck, Users, PhoneCall } from 'lucide-react';

const ANNOUNCEMENTS = [
  {
    text: "Free Local Prescription Delivery in Brampton",
    icon: Truck,
  },
  {
    text: "Now Accepting New Patients — Seamless Transfers",
    icon: Users,
  },
  {
    text: "Have Questions? Call Us: 905-789-6500",
    icon: PhoneCall,
  }
];

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const CurrentIcon = ANNOUNCEMENTS[index].icon;

  return (
    <div 
      id="announcement-bar" 
      className="bg-brand-green text-white py-2 px-4 text-xs sm:text-sm font-medium relative overflow-hidden flex items-center justify-center border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto w-full flex items-center justify-center relative h-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="flex items-center gap-2 justify-center absolute"
          >
            <CurrentIcon className="w-4 h-4 text-brand-green-light shrink-0" />
            <span>{ANNOUNCEMENTS[index].text}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
