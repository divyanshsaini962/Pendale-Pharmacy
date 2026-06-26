import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ClipboardCopy, 
  PhoneCall, 
  MessageSquare, 
  CheckCircle, 
  ArrowRight, 
  Sparkles, 
  Clock, 
  Truck, 
  User, 
  Calendar, 
  Phone, 
  Building2, 
  Pill, 
  FileText,
  Mail,
  AlertCircle
} from 'lucide-react';
import { TransferFormData } from '../types';

export default function TransferRx() {
  const [formData, setFormData] = useState<TransferFormData>({
    fullName: '',
    dob: '',
    phone: '',
    email: '',
    currentPharmacyName: '',
    currentPharmacyPhone: '',
    medicationNames: '',
    preference: 'delivery',
    notes: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof TransferFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedTransfers, setSubmittedTransfers] = useState<any[]>([]);

  // Load existing local transfers
  useEffect(() => {
    const saved = localStorage.getItem('pendale_transfers');
    if (saved) {
      try {
        setSubmittedTransfers(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const validate = () => {
    const newErrors: Partial<Record<keyof TransferFormData, string>> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.dob) newErrors.dob = 'Date of birth is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.currentPharmacyName.trim()) newErrors.currentPharmacyName = 'Current pharmacy name is required';
    if (!formData.medicationNames.trim()) newErrors.medicationNames = 'Please state medications or "All medications"';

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
    if (errors[name as keyof TransferFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handlePreferenceChange = (pref: 'delivery' | 'pickup') => {
    setFormData(prev => ({
      ...prev,
      preference: pref
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate API Call
    setTimeout(() => {
      const newTransfer = {
        ...formData,
        id: 'rx-' + Math.random().toString(36).substr(2, 9),
        submittedAt: new Date().toLocaleString(),
        status: 'Pending Pharmacist Review'
      };

      const updated = [newTransfer, ...submittedTransfers];
      setSubmittedTransfers(updated);
      localStorage.setItem('pendale_transfers', JSON.stringify(updated));

      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset form
      setFormData({
        fullName: '',
        dob: '',
        phone: '',
        email: '',
        currentPharmacyName: '',
        currentPharmacyPhone: '',
        medicationNames: '',
        preference: 'delivery',
        notes: ''
      });
    }, 1500);
  };

  return (
    <div id="transfer-rx-page" className="py-12 sm:py-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-green-light text-brand-green rounded-full text-xs sm:text-sm font-bold border border-brand-green/10">
            <Sparkles className="w-4 h-4" />
            <span>Fast, Hassle-Free Transfer Process</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-brand-text tracking-tight">
            Switching to Pendale Pharmacy is Easy
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Takes less than 5 minutes — we do all the work! We will contact your current pharmacy and transfer your files securely.
          </p>
        </div>

        {/* 3 Step Guide Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-xs relative flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-10 h-10 bg-brand-green text-white font-display font-black text-lg rounded-full flex items-center justify-center">
                1
              </div>
              <h3 className="font-display font-bold text-lg text-brand-text">Fill Out the Form</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Provide your basic details, current pharmacy name, and medications below. Or simply call us at <a href="tel:9057896500" className="text-brand-green font-bold hover:underline">905-789-6500</a>.
              </p>
            </div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider pt-4">Estimated time: 3 mins</span>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-xs relative flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-10 h-10 bg-brand-blue text-white font-display font-black text-lg rounded-full flex items-center justify-center">
                2
              </div>
              <h3 className="font-display font-bold text-lg text-brand-text">We Handle the Transfer</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Our certified pharmacists contact your previous pharmacy on your behalf to obtain your medication logs and remaining refills securely.
              </p>
            </div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider pt-4">Estimated time: 1-2 hours</span>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-xs relative flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-10 h-10 bg-emerald-500 text-white font-display font-black text-lg rounded-full flex items-center justify-center">
                3
              </div>
              <h3 className="font-display font-bold text-lg text-brand-text">Pickup or Free Delivery</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Choose to pick up your medications at Bovaird Drive West, or arrange for our professional driver to deliver them directly to your door in Brampton for FREE.
              </p>
            </div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider pt-4">Ready on your terms</span>
          </div>
        </div>

        {/* Main Grid: Form + WhatsApp Option */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form Area */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-md">
            
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="border-b border-gray-100 pb-4 mb-6">
                    <h2 className="font-display text-xl font-extrabold text-brand-text">
                      Prescription Transfer Form
                    </h2>
                    <p className="text-xs text-gray-400 mt-1">
                      All data is encrypted and handled strictly according to PHIPA health privacy guidelines.
                    </p>
                  </div>

                  {/* Section 1: Personal Info */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                      1. Patient Information
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-gray-700" htmlFor="fullName">
                          Full Name *
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                          <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 ${
                              errors.fullName ? 'border-red-500 bg-red-50/20' : 'border-gray-200 focus:border-brand-green'
                            }`}
                            placeholder="John Doe"
                          />
                        </div>
                        {errors.fullName && <p className="text-xs text-red-500 font-medium">{errors.fullName}</p>}
                      </div>

                      {/* DOB */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-gray-700" htmlFor="dob">
                          Date of Birth *
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                          <input
                            type="date"
                            id="dob"
                            name="dob"
                            value={formData.dob}
                            onChange={handleChange}
                            className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 ${
                              errors.dob ? 'border-red-500 bg-red-50/20' : 'border-gray-200 focus:border-brand-green'
                            }`}
                          />
                        </div>
                        {errors.dob && <p className="text-xs text-red-500 font-medium">{errors.dob}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-gray-700" htmlFor="phone">
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 ${
                              errors.phone ? 'border-red-500 bg-red-50/20' : 'border-gray-200 focus:border-brand-green'
                            }`}
                            placeholder="905-555-0123"
                          />
                        </div>
                        {errors.phone && <p className="text-xs text-red-500 font-medium">{errors.phone}</p>}
                      </div>

                      {/* Email */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-gray-700" htmlFor="email">
                          Email Address (Optional)
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green"
                            placeholder="patient@example.com"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Previous Pharmacy */}
                  <div className="space-y-4 pt-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                      2. Current Pharmacy Details (To Transfer From)
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Current Pharmacy Name */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-gray-700" htmlFor="currentPharmacyName">
                          Pharmacy Name *
                        </label>
                        <div className="relative">
                          <Building2 className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                          <input
                            type="text"
                            id="currentPharmacyName"
                            name="currentPharmacyName"
                            value={formData.currentPharmacyName}
                            onChange={handleChange}
                            className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 ${
                              errors.currentPharmacyName ? 'border-red-500 bg-red-50/20' : 'border-gray-200 focus:border-brand-green'
                            }`}
                            placeholder="e.g. Shoppers Drug Mart (Main St)"
                          />
                        </div>
                        {errors.currentPharmacyName && <p className="text-xs text-red-500 font-medium">{errors.currentPharmacyName}</p>}
                      </div>

                      {/* Current Pharmacy Phone */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-gray-700" htmlFor="currentPharmacyPhone">
                          Pharmacy Phone (If known)
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                          <input
                            type="tel"
                            id="currentPharmacyPhone"
                            name="currentPharmacyPhone"
                            value={formData.currentPharmacyPhone}
                            onChange={handleChange}
                            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green"
                            placeholder="905-555-5555"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Medication & Preferences */}
                  <div className="space-y-4 pt-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                      3. Medications & Delivery Preference
                    </h3>

                    {/* Medications list */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-gray-700" htmlFor="medicationNames">
                        Medications to Transfer *
                      </label>
                      <div className="relative">
                        <Pill className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <textarea
                          id="medicationNames"
                          name="medicationNames"
                          rows={3}
                          value={formData.medicationNames}
                          onChange={handleChange}
                          className={`w-full pl-9 pr-4 py-2 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 ${
                            errors.medicationNames ? 'border-red-500 bg-red-50/20' : 'border-gray-200 focus:border-brand-green'
                          }`}
                          placeholder="Please list medication names, RX numbers (if known) or type 'All medications'"
                        />
                      </div>
                      {errors.medicationNames && <p className="text-xs text-red-500 font-medium">{errors.medicationNames}</p>}
                    </div>

                    {/* Pickup or Delivery buttons */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-gray-700">
                        How would you like to receive your medications?
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={() => handlePreferenceChange('delivery')}
                          className={`p-4 rounded-xl border flex items-center justify-center gap-3 font-bold text-sm cursor-pointer transition-all duration-200 ${
                            formData.preference === 'delivery'
                              ? 'border-brand-green bg-brand-green-light text-brand-green shadow-xs'
                              : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          <Truck className="w-5 h-5" />
                          <span>Free Local Delivery</span>
                        </button>
                        
                        <button
                          type="button"
                          onClick={() => handlePreferenceChange('pickup')}
                          className={`p-4 rounded-xl border flex items-center justify-center gap-3 font-bold text-sm cursor-pointer transition-all duration-200 ${
                            formData.preference === 'pickup'
                              ? 'border-brand-green bg-brand-green-light text-brand-green shadow-xs'
                              : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          <Building2 className="w-5 h-5" />
                          <span>In-Store Pickup</span>
                        </button>
                      </div>
                    </div>

                    {/* Additional Notes */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-gray-700" htmlFor="notes">
                        Special Instructions or Notes (Optional)
                      </label>
                      <div className="relative">
                        <FileText className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <textarea
                          id="notes"
                          name="notes"
                          rows={2}
                          value={formData.notes}
                          onChange={handleChange}
                          className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green"
                          placeholder="e.g. I have a senior card, please call me first, or special drop-off instructions."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-brand-green hover:bg-brand-green-dark text-white font-bold py-3.5 px-6 rounded-xl shadow-md shadow-brand-green/10 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Processing Securely...</span>
                        </>
                      ) : (
                        <>
                          <ClipboardCopy className="w-5 h-5" />
                          <span>Submit Transfer Request</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className="text-center py-10 space-y-6"
                >
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-text">
                      Transfer Requested Successfully!
                    </h2>
                    <p className="text-gray-600 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
                      Thank you for choosing Pendale Pharmacy. Our pharmacists will immediately contact your current pharmacy to request your logs. We will reach out to you if we have any questions.
                    </p>
                  </div>

                  <div className="bg-brand-bg border border-gray-100 rounded-2xl p-6 text-left max-w-md mx-auto space-y-3">
                    <h4 className="font-bold text-xs text-brand-blue uppercase tracking-wider">What happens next?</h4>
                    <ul className="space-y-2 text-xs text-gray-600">
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-green shrink-0 mt-1.5" />
                        <span>We call your previous pharmacy to release the prescription details.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-green shrink-0 mt-1.5" />
                        <span>Our pharmacy team reviews for insurance eligibility & senior co-pay waivers.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-green shrink-0 mt-1.5" />
                        <span>We package or load them for free delivery and text you confirmation.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="bg-brand-bg hover:bg-gray-100 text-gray-700 font-bold px-6 py-3 rounded-xl border border-gray-200 transition-colors cursor-pointer text-sm"
                    >
                      Transfer Another Prescription
                    </button>
                    <a
                      href="tel:9057896500"
                      className="bg-brand-blue hover:bg-brand-blue-dark text-white font-bold px-6 py-3 rounded-xl shadow-xs transition-colors cursor-pointer text-sm flex items-center justify-center gap-2"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>Call Us for Urgencies</span>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Quick Info & WhatsApp Contact Side */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Call / WhatsApp option */}
            <div className="bg-gradient-to-br from-brand-green-dark to-brand-green text-white p-8 rounded-3xl space-y-6 shadow-lg relative overflow-hidden">
              <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/5 rounded-full" />
              
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-green-light">Alternative Option</span>
                <h3 className="font-display font-extrabold text-2xl">Prefer WhatsApp?</h3>
                <p className="text-brand-green-light text-sm leading-relaxed">
                  You don't need to fill out forms! Simply take a clear photo of your prescription bottle, label, or slip and send it directly to our secure WhatsApp number.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <a 
                  href="https://wa.me/16476416560"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md transform hover:-translate-y-0.5"
                >
                  <MessageSquare className="w-5 h-5 fill-white text-[#25D366]" />
                  <span>Send photo on WhatsApp</span>
                </a>
                
                <div className="text-center text-xs text-brand-green-light font-bold">
                  OR Call Us: <a href="tel:9057896500" className="underline hover:text-white">905-789-6500</a>
                </div>
              </div>
            </div>

            {/* Quick stats / trust list */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 space-y-4">
              <h4 className="font-display font-bold text-sm text-brand-text">Why Patients Switch To Us</h4>
              
              <ul className="space-y-3 text-xs text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 text-brand-green shrink-0" />
                  <span>Free doorstep delivery within Brampton</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 text-brand-green shrink-0" />
                  <span>Ontario co-payment waived for seniors</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 text-brand-green shrink-0" />
                  <span>Custom weekly multi-dose blister packs</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 text-brand-green shrink-0" />
                  <span>One-on-one reviews with certified pharmacists</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

        {/* Dynamic Display of User's active transfers (Client-side Simulation) */}
        {submittedTransfers.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-16 bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-md"
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
              <div>
                <h3 className="font-display text-lg font-extrabold text-brand-text">
                  Your Submitted Transfers
                </h3>
                <p className="text-xs text-gray-400">
                  Locally stored requests for verification. These have been submitted to our simulation state.
                </p>
              </div>
              <button 
                onClick={() => {
                  localStorage.removeItem('pendale_transfers');
                  setSubmittedTransfers([]);
                }}
                className="text-xs text-red-500 font-bold hover:underline cursor-pointer"
              >
                Clear History
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-brand-bg text-gray-500 font-bold border-b border-gray-100">
                    <th className="py-3 px-4">Patient Name</th>
                    <th className="py-3 px-4">From Pharmacy</th>
                    <th className="py-3 px-4">Medications</th>
                    <th className="py-3 px-4">Requested Date</th>
                    <th className="py-3 px-4">Preference</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {submittedTransfers.map((tx) => (
                    <tr key={tx.id} className="hover:bg-brand-bg/50 transition-colors">
                      <td className="py-3 px-4 font-bold text-brand-text">{tx.fullName}</td>
                      <td className="py-3 px-4 text-gray-600">{tx.currentPharmacyName}</td>
                      <td className="py-3 px-4 text-gray-500 max-w-xs truncate">{tx.medicationNames}</td>
                      <td className="py-3 px-4 text-gray-400">{tx.submittedAt}</td>
                      <td className="py-3 px-4 text-gray-600 capitalize">
                        <span className="inline-flex items-center gap-1">
                          {tx.preference === 'delivery' ? <Truck className="w-3.5 h-3.5 text-brand-green" /> : <Building2 className="w-3.5 h-3.5 text-brand-blue" />}
                          <span>{tx.preference}</span>
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-amber-50 text-amber-700 rounded-full font-bold text-[10px]">
                          <Clock className="w-3 h-3 animate-pulse" />
                          <span>{tx.status}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
