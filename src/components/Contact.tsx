import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MessageSquare, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle, 
  Sparkles, 
  ArrowRight,
  Navigation,
  Compass
} from 'lucide-react';
import { ContactFormData } from '../types';

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};
    if (!formData.name.trim()) newErrors.name = 'Your name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (formData.email.trim() && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Please enter your message';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error
    if (errors[name as keyof ContactFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: 'General Inquiry',
        message: ''
      });
    }, 1200);
  };

  // Local travel guides from Brampton hubs
  const transitGuides = [
    {
      area: "From Mount Pleasant GO Station (West)",
      directions: "Head east on Bovaird Drive West for approximately 3 km (about 5 minutes). Pendale Pharmacy will be located on your right-hand side, just past Worthington Ave."
    },
    {
      area: "From Heart Lake / Trinity Common (East)",
      directions: "Take Bovaird Drive West heading west, past Main St / Hurontario St. We are located past Gillingham Dr, on your left-hand side. U-turn or enter the plaza safely."
    },
    {
      area: "From Bramalea City Centre / Chinguacousy Park",
      directions: "Take Dixie Rd or Bramalea Rd north to Bovaird Drive, turn left (west) and continue past Hurontario St. The plaza is situated on your left-hand side near Bovaird Dr W & Worthington Ave."
    },
    {
      area: "From Downtown Brampton (South)",
      directions: "Head north on Main St N, turn left (west) on Bovaird Drive West. Continue for approximately 1.5 km. The pharmacy plaza is on the left-hand side, with convenient surface parking available."
    }
  ];

  return (
    <div id="contact-page" className="py-12 sm:py-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-green-light text-brand-green rounded-full text-xs sm:text-sm font-bold border border-brand-green/10">
            <Sparkles className="w-4 h-4" />
            <span>Responsive Pharmacy Support Team</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-brand-text tracking-tight">
            Get In Touch
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Have questions about medication availability, compliance packaging, or transferring your profile? Contact our clinical pharmacists today.
          </p>
        </div>

        {/* Info Cards Grid (5 items) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
          
          {/* Phone */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col items-center text-center space-y-3 hover:border-brand-green transition-all duration-300">
            <div className="w-10 h-10 bg-brand-green-light text-brand-green rounded-xl flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-sm text-brand-text">Call Pharmacy</h3>
            <a href="tel:9057896500" className="text-xs font-extrabold text-brand-green hover:underline">
              905-789-6500
            </a>
            <p className="text-[10px] text-gray-400 font-medium">Quick direct line</p>
          </div>

          {/* WhatsApp */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col items-center text-center space-y-3 hover:border-brand-green transition-all duration-300">
            <div className="w-10 h-10 bg-[#eefcf3] text-[#25D366] rounded-xl flex items-center justify-center shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-sm text-brand-text">WhatsApp Chat</h3>
            <a 
              href="https://wa.me/16476416560" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-xs font-extrabold text-[#25D366] hover:underline"
            >
              +1 (647) 641-6560
            </a>
            <p className="text-[10px] text-gray-400 font-medium">Message prescription photos</p>
          </div>

          {/* Email */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col items-center text-center space-y-3 hover:border-brand-green transition-all duration-300">
            <div className="w-10 h-10 bg-brand-blue-light text-brand-blue rounded-xl flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-sm text-brand-text">Email Address</h3>
            <a href="mailto:pendalepharmacy@gmail.com" className="text-xs font-bold text-brand-blue hover:underline break-all px-2">
              pendalepharmacy@gmail.com
            </a>
            <p className="text-[10px] text-gray-400 font-medium">Non-urgent inquiries</p>
          </div>

          {/* Address */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col items-center text-center space-y-3 hover:border-brand-green transition-all duration-300">
            <div className="w-10 h-10 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-sm text-brand-text">Store Address</h3>
            <span className="text-[11px] text-gray-600 font-semibold leading-normal">
              831 Bovaird Drive West, Brampton ON L6X 0T9
            </span>
            <p className="text-[10px] text-gray-400 font-medium">Ontario, Canada</p>
          </div>

          {/* Hours */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col items-center text-center space-y-3 hover:border-brand-green transition-all duration-300">
            <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-sm text-brand-text">Store Hours</h3>
            <span className="text-xs font-bold text-gray-700">
              Mon–Sat: 10:00 AM – 6:00 PM
            </span>
            <p className="text-[10px] text-red-500 font-bold uppercase tracking-wider">Sunday: Closed</p>
          </div>

        </div>

        {/* Map and Contact Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-20">
          
          {/* Map Embed Column */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-md h-full flex flex-col justify-between">
              <div className="h-[380px] sm:h-[450px] rounded-2xl overflow-hidden border border-gray-100 relative">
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

              {/* Big Green WhatsApp button */}
              <div className="pt-4 px-2">
                <a
                  href="https://wa.me/16476416560"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#20ba5a] text-white text-sm font-extrabold py-3.5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                >
                  <MessageSquare className="w-5 h-5 fill-white text-[#25D366]" />
                  <span>Connect With Pharmacist On WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-md">
            
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="border-b border-gray-100 pb-4">
                    <h2 className="font-display text-xl font-extrabold text-brand-text">
                      Send Us A Secure Message
                    </h2>
                    <p className="text-xs text-gray-400 mt-1">
                      Whether you have questions about stock or need medical advice, feel free to write.
                    </p>
                  </div>

                  {/* Name */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-gray-700" htmlFor="name">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 ${
                        errors.name ? 'border-red-500 bg-red-50/20' : 'border-gray-200 focus:border-brand-green'
                      }`}
                      placeholder="Your Full Name"
                    />
                    {errors.name && <p className="text-xs text-red-500 font-medium">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-gray-700" htmlFor="phone">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 ${
                          errors.phone ? 'border-red-500 bg-red-50/20' : 'border-gray-200 focus:border-brand-green'
                        }`}
                        placeholder="905-555-0123"
                      />
                      {errors.phone && <p className="text-xs text-red-500 font-medium">{errors.phone}</p>}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-gray-700" htmlFor="email">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 ${
                          errors.email ? 'border-red-500 bg-red-50/20' : 'border-gray-200 focus:border-brand-green'
                        }`}
                        placeholder="you@example.com"
                      />
                      {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Subject Dropdown */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-gray-700" htmlFor="subject">
                      Regarding Topic
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green bg-white"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Prescription Refill / Refills Question">Refills & Prescription Questions</option>
                      <option value="Compliance Blister Packs Setup">Compliance Blister Packs Setup</option>
                      <option value="Home Health Products stock check">Home Health Products stock check</option>
                      <option value="Diabetes Support Services">Diabetes Support Services</option>
                      <option value="Seniors Co-Payment waiver query">Seniors Co-Payment waiver query</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-gray-700" htmlFor="message">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 ${
                        errors.message ? 'border-red-500 bg-red-50/20' : 'border-gray-200 focus:border-brand-green'
                      }`}
                      placeholder="Please specify details like medication names, questions about hours, or home care requirements..."
                    />
                    {errors.message && <p className="text-xs text-red-500 font-medium">{errors.message}</p>}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-brand-green hover:bg-brand-green-dark text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Sending message securely...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4.5 h-4.5" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 space-y-6"
                >
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="font-display text-2xl font-extrabold text-brand-text">
                      Message Sent!
                    </h2>
                    <p className="text-gray-500 text-sm leading-relaxed max-w-sm mx-auto">
                      Thank you for contacting us. One of our pharmacy assistants or head pharmacist Sameh Awad will respond to you within 24 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="bg-brand-bg hover:bg-gray-100 text-gray-700 font-bold px-6 py-2.5 rounded-xl border border-gray-200 text-xs transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

        {/* Driving Directions Section */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-md">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-5 mb-8">
            <div className="w-10 h-10 bg-brand-blue-light text-brand-blue rounded-xl flex items-center justify-center">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-extrabold text-brand-text text-xl sm:text-2xl">
                How to Find Us / Directions
              </h2>
              <p className="text-xs text-gray-400">
                Landmarks and transit guides to help you arrive at 831 Bovaird Drive West safely.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {transitGuides.map((g, idx) => (
              <div key={idx} className="space-y-2 p-4 sm:p-6 bg-brand-bg/50 rounded-2xl border border-gray-50 hover:bg-brand-bg transition-all">
                <div className="flex items-center gap-2 text-brand-green font-display font-bold text-sm sm:text-base">
                  <Compass className="w-4 h-4 shrink-0 text-brand-blue" />
                  <span>{g.area}</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pl-6">
                  {g.directions}
                </p>
              </div>
            ))}
          </div>

          {/* Bus / Transit Callout */}
          <div className="mt-8 p-5 bg-brand-green-light/40 border border-brand-green/5 rounded-2xl text-xs text-brand-green-dark leading-relaxed flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
            <p>
              <strong>Brampton Transit Access:</strong> Multiple transit routes pass directly in front of Bovaird Drive West. Bus stops are located within 1 minute walking distance of the pharmacy plaza. Perfect for senior travelers! Please check the Brampton Transit trip planner for live schedule alignments.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
