export type PageType = 'home' | 'services' | 'home-health' | 'about' | 'transfer-rx' | 'contact';

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  avatarUrl?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  shortDesc: string;
  fullDesc: string;
  bulletPoints: string[];
}

export interface ProductSubcategory {
  name: string;
  items: string[];
}

export interface ProductClass {
  id: string;
  title: string;
  icon: string;
  description: string;
  longDescription: string;
  subcategories: ProductSubcategory[];
  unsplashUrl: string;
}

export interface TeamMember {
  name: string;
  role: string;
  qualifications: string;
  bio: string;
  imageUrl: string;
}

export interface TransferFormData {
  fullName: string;
  dob: string;
  phone: string;
  email: string;
  currentPharmacyName: string;
  currentPharmacyPhone: string;
  medicationNames: string;
  preference: 'delivery' | 'pickup';
  notes: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

// Global Static Data
export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'prescription-services',
    title: 'Prescription Services',
    icon: 'Pill',
    shortDesc: 'Quick turnaround for new prescriptions, refills, and easy transfers from any pharmacy.',
    fullDesc: 'We make managing your prescriptions effortless. Whether you have a new prescription from your doctor, need to refill an ongoing medication, or want to transfer your file to us from another pharmacy, our pharmacy team handles everything with care and speed.',
    bulletPoints: [
      'Simple transfer process—just give us a call and we do the rest',
      'Electronic prescribing integration directly from your doctor',
      'Refill reminders via call, text, or WhatsApp so you never run out',
      'Quick in-store turnaround times (typically under 10 minutes)'
    ]
  },
  {
    id: 'compliance-packaging',
    title: 'Compliance Packaging (Blister Packs)',
    icon: 'Package',
    shortDesc: 'Organized multi-dose blister packs. Ideal for seniors and complex medication schedules.',
    fullDesc: 'Managing multiple medications can be overwhelming and prone to errors. Our custom compliance blister packs organize your pills by date and time of day (morning, noon, evening, bedtime), making it simple to take the right dose at the right time. This service is completely FREE for eligible patients.',
    bulletPoints: [
      'Color-coded and clearly labeled compartments for error-free dosing',
      'Weekly or bi-weekly cards tailored to your precise schedule',
      'We coordinate with your doctor for changes and renewals automatically',
      'Saves time and provides peace of mind for family members and caregivers'
    ]
  },
  {
    id: 'free-prescription-delivery',
    title: 'Free Local Prescription Delivery',
    icon: 'Truck',
    shortDesc: 'Get your medications delivered straight to your doorstep in Brampton at no extra cost.',
    fullDesc: 'Can\'t make it to the pharmacy? Let us come to you. Pendale Pharmacy offers free, contactless home delivery for all prescription medications within the Brampton area. Same-day or next-day delivery is available to fit your schedule.',
    bulletPoints: [
      '100% free delivery with no hidden service fees',
      'Temperature-sensitive medications delivered in appropriate coolers',
      'Secure, confidential, and professional delivery drivers',
      'Available Monday through Saturday across Brampton'
    ]
  },
  {
    id: 'free-blood-pressure',
    title: 'Free Blood Pressure Check',
    icon: 'HeartPulse',
    shortDesc: 'Walk-in blood pressure monitoring and guidance with our certified pharmacists.',
    fullDesc: 'Keeping track of your blood pressure is vital for cardiovascular health. Stop by our pharmacy anytime for a complimentary blood pressure reading. Our pharmacists will help interpret your numbers, log your history, and discuss lifestyle tips to maintain a healthy heart.',
    bulletPoints: [
      'No appointment or health card required—just walk in',
      'State-of-the-art, calibrated blood pressure monitoring equipment',
      'Personalized tracking logs to share with your family physician',
      'Educational materials on sodium intake, stress relief, and heart health'
    ]
  },
  {
    id: 'medication-review',
    title: 'Comprehensive Medication Review',
    icon: 'ClipboardCheck',
    shortDesc: 'One-on-one session with our pharmacist to optimize your health. Fully covered by OHIP.',
    fullDesc: 'Do you know why you are taking each of your medications? Are they interacting with your over-the-counter vitamins? In an Ontario MedsCheck review, we sit down with you in our private consultation room to analyze your complete medication profile, answer questions, and solve potential conflicts.',
    bulletPoints: [
      'Fully covered by Ontario Health Insurance (MedsCheck eligible)',
      'Provides a comprehensive, up-to-date medication list for your wallet',
      'Identifies potential side effects, interactions, or duplicated therapies',
      'Includes reviews of inhaler techniques and diabetic injection devices'
    ]
  },
  {
    id: 'diabetes-management',
    title: 'Diabetes Management & Education',
    icon: 'Droplets',
    shortDesc: 'Personalized glucose monitoring education, insulin support, and lifestyle counselling.',
    fullDesc: 'Living with diabetes requires continuous monitoring and careful management. Our experienced pharmacists provide specialized support to help you control your blood sugar levels and lead a healthy, energetic life.',
    bulletPoints: [
      'Training on blood glucose meters and continuous glucose monitors (CGM)',
      'Insulin injection technique training and safety education',
      'Counselling on carbohydrate counting, foot care, and hypoglycemia management',
      'Direct coordination with your diabetes specialist and family doctor'
    ]
  },
  {
    id: 'smoking-cessation',
    title: 'Smoking Cessation Counselling',
    icon: 'Activity',
    shortDesc: 'A customized, supportive quit plan with access to covered Nicotine Replacement Therapies.',
    fullDesc: 'Quitting smoking is one of the most powerful decisions you can make for your health. We provide professional, judgment-free support to double your chances of success. Our pharmacists can prescribe smoking cessation medications or recommend appropriate nicotine replacement therapies.',
    bulletPoints: [
      'One-on-one professional coaching session to build your quitting timeline',
      'Guidance on nicotine patches, gums, inhalers, and oral prescription medications',
      'Ontario government funding coverage support for eligible patients',
      'Regular check-ins to keep you motivated and manage withdrawal symptoms'
    ]
  },
  {
    id: 'consultations',
    title: 'Private Consultations & Health Advice',
    icon: 'MessageSquareText',
    shortDesc: 'Confidential, expert health consultations in our private, dedicated consultation room.',
    fullDesc: 'Sometimes you need answers to sensitive health questions without an audience. Pendale Pharmacy features a fully enclosed, quiet consultation room where you can discuss symptoms, minor ailments, travel health, or vaccine questions in complete privacy.',
    bulletPoints: [
      'Safe space to discuss personal symptoms, minor ailments, or sensitive concerns',
      'Travel health consultations, vaccination histories, and safety reviews',
      'Expert advice on selecting over-the-counter remedies and natural health products',
      'No appointment necessary for general quick inquiries'
    ]
  }
];

export const PRODUCT_CATEGORIES: ProductClass[] = [
  {
    id: 'mobility-aids',
    title: 'Mobility Aids',
    icon: 'Accessibility',
    description: 'Canes, walkers, rollators, and wheelchairs to help you maintain independence safely.',
    longDescription: 'Pendale Pharmacy carries a trusted selection of mobility devices designed to support your active lifestyle and prevent falls. Our pharmacy staff will guide you through our options to ensure the perfect fit, height, and weight capacity.',
    unsplashUrl: 'https://images.unsplash.com/photo-1579684389782-64d84b5e901d?auto=format&fit=crop&q=80&w=600',
    subcategories: [
      { name: 'Canes & Crutches', items: ['Single-point canes', 'Quad canes', 'Forearm crutches', 'Underarm crutches', 'Replacement rubber tips'] },
      { name: 'Walkers & Rollators', items: ['Folding standard walkers', '4-wheel rollators with padded seats', 'Lightweight travel walkers', 'Walker baskets and trays'] },
      { name: 'Wheelchairs & Transport Chairs', items: ['Standard manual wheelchairs', 'Ultra-lightweight transport chairs', 'Seat cushions and support pads'] }
    ]
  },
  {
    id: 'health-monitors',
    title: 'Health Monitors & Diagnostics',
    icon: 'Activity',
    description: 'Clinically validated blood pressure monitors, glucose meters, pulse oximeters, and more.',
    longDescription: 'Manage your chronic conditions with confidence using our hospital-grade diagnostic monitors. We carry easy-to-use devices with large screens and memory storage, allowing you to log your readings and share them accurately with your doctor.',
    unsplashUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=600',
    subcategories: [
      { name: 'Blood Pressure Monitors', items: ['Automatic upper arm monitors', 'Wrist blood pressure monitors', 'Large-cuff options', 'Replacement cuffs'] },
      { name: 'Diabetes Diagnostics', items: ['Blood glucose meters', 'Test strips & lancets', 'Lancing devices', 'Control solution'] },
      { name: 'Respiratory & Fever', items: ['Fingertip pulse oximeters', 'Infrared forehead thermometers', 'Digital oral thermometers', 'Spacer devices for inhalers'] }
    ]
  },
  {
    id: 'braces-supports',
    title: 'Braces & Joint Supports',
    icon: 'Ambulance',
    description: 'Knee, back, wrist, and ankle braces designed for injury rehabilitation and pain relief.',
    longDescription: 'Recover from an injury or manage joint pain with our therapeutic braces and orthopedic accessories. Our selection offers various levels of support—from flexible neoprene sleeves for mild strain to rigid stabilizer braces for post-surgery support.',
    unsplashUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600',
    subcategories: [
      { name: 'Upper Body Supports', items: ['Carpal tunnel wrist splints', 'Tennis elbow straps', 'Shoulder immobilizers', 'Posture correctors'] },
      { name: 'Lower Body Supports', items: ['Hinged knee braces', 'Patella stabilizer sleeves', 'Ankle brace supports', 'Plantar fasciitis night splints'] },
      { name: 'Back & Core', items: ['Lumbar support belts', 'Maternity support bands', 'Abdominal binders'] }
    ]
  },
  {
    id: 'compression-stockings',
    title: 'Compression Stockings & Sleeves',
    icon: 'Layers',
    description: 'Medical-grade compression wear for circulation support, fitted by trained pharmacy staff.',
    longDescription: 'Improve venous circulation, alleviate tired, aching legs, and prevent swelling and varicose veins with our certified compression stockings. We carry options for daily wear, travel, athletics, and post-surgical recovery.',
    unsplashUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=600',
    subcategories: [
      { name: 'Compression Levels', items: ['Over-the-counter (15-20 mmHg)', 'Medical-grade (20-30 mmHg)*', 'High compression (30-40 mmHg)*', '*Requires doctor prescription'] },
      { name: 'Styles & Fits', items: ['Knee-high socks', 'Thigh-high stockings', 'Pantyhose', 'Open-toe & closed-toe options', 'Athletic compression sleeves'] },
      { name: 'Accessories', items: ['Donning gloves', 'Stocking sliders', 'Special wash for compression fabric'] }
    ]
  }
];

export const GOOGLE_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Harpreet Singh',
    rating: 5,
    date: '2 weeks ago',
    text: 'Pendale Pharmacy is hands down the best in Brampton. They actually take the time to know you. The free home delivery is incredibly fast, and they even waived my elderly parents\' prescription co-payments. Excellent service!',
    avatarUrl: 'HS'
  },
  {
    id: 'rev-2',
    author: 'Sarah Jenkins',
    rating: 5,
    date: '1 month ago',
    text: 'Switching here was so easy. I just called them once and they transferred all my prescriptions from a major chain. No more long queues! They also set up weekly blister packs for my grandmother for free. Highly recommend!',
    avatarUrl: 'SJ'
  },
  {
    id: 'rev-3',
    author: 'Muhammad Patel',
    rating: 5,
    date: '2 months ago',
    text: 'Very professional and knowledgeable pharmacists. I stopped by for a walk-in blood pressure check and ended up getting a full medication review. They are responsive on WhatsApp too, which is extremely convenient!',
    avatarUrl: 'MP'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Dr. Sameh Awad, R.Ph.',
    role: 'Pharmacy Manager & Head Pharmacist',
    qualifications: 'B.Sc. Pharm, Licensed Registered Pharmacist (OCP)',
    bio: 'Sameh has over 15 years of community pharmacy experience. He is dedicated to patient counseling, diabetic education, and ensuring that every patient at Pendale Pharmacy receives personalized, warm, and top-tier clinical care.',
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Maria Santos',
    role: 'Lead Pharmacy Assistant & Delivery Coordinator',
    qualifications: 'Certified Pharmacy Technician (R.Ph.T)',
    bio: 'Maria manages our compliance packaging and coordinates our free local delivery service. Her friendly smile and attention to detail ensure that prescriptions are packed perfectly and delivered right on time.',
    imageUrl: 'https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&q=80&w=400'
  }
];

export const OPERATING_HOURS = [
  { day: 'Monday', hours: '10:00 AM – 6:00 PM' },
  { day: 'Tuesday', hours: '10:00 AM – 6:00 PM' },
  { day: 'Wednesday', hours: '10:00 AM – 6:00 PM' },
  { day: 'Thursday', hours: '10:00 AM – 6:00 PM' },
  { day: 'Friday', hours: '10:00 AM – 6:00 PM' },
  { day: 'Saturday', hours: '10:00 AM – 6:00 PM' },
  { day: 'Sunday', hours: 'Closed' }
];
