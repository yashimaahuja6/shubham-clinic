/* ------------------------------------------------------------------
   EDIT ME. Clinic details, services and questions live in this file.
   Change the text between the quotes, save, and refresh the browser.
------------------------------------------------------------------- */
window.CLINIC = {
  // Set to false to remove the "Draft" banner when the site is ready.
  showDraftBanner: false,

  name: "Dr Shubham Manchanda's Dental Wellness and Aesthetic Center",
  shortName: "Dr. Shubham Manchanda",
  tagline: "Dental Wellness & Aesthetic Center",

  address: "DCM School, H.M 103, opp. Gate No 5, near Gol Market, HM Colony, Urban Estate Phase 1, Jamalpur, Ludhiana, Punjab 141003",

  // Every map and directions link on the site opens this page.
  mapsLink: "https://maps.app.goo.gl/VJNRoD9MvSQNeQ8W7",

  phoneDisplay: "+91 99889 97770",
  phoneLink: "+919988997770",

  // Please confirm this number is on WhatsApp. Use "" to hide the WhatsApp buttons.
  whatsapp: "919988997770",

  // Opening hours in 24-hour time. Days: 0 = Sunday ... 6 = Saturday.
  openDays: [1, 2, 3, 4, 5, 6],
  openTime: "09:00",
  closeTime: "19:00",
  hoursText: "Monday to Saturday, 9 AM to 7 PM",
  closedText: "Sunday closed",

  // For the booking form kept in booking-later/. Sample slots (24-hour time).
  sampleSlots: ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
                "12:00", "12:30", "14:00", "14:30", "15:00", "15:30",
                "16:00", "16:30", "17:00", "17:30", "18:00", "18:30"],

  // For the booking form kept in booking-later/. Google Calendar booking page link.
  googleBookingUrl: "",

  // The four figures under the main picture. Keep them accurate.
  stats: [
    { figure: "12+", label: "Years of Excellence" },
    { figure: "8,000+", label: "Happy Patients" },
    { figure: "15+", label: "Dental Services" },
    { figure: "100%", label: "Painless Procedures" }
  ],

  // From the clinic's Google listing on 1 January 2027. Update now and then.
  google: {
    rating: "4.9", count: 73,
    quote: "Dr shubham listened and gave answers to all my queries.",
    // Topics Google picks out of the reviews, and how many reviews mention each
    topics: [
      { name: "Painless treatment", mentions: 12, text: "The topic patients bring up most often when they review the clinic." },
      { name: "Smooth treatment", mentions: 8, text: "Patients describe treatment that went smoothly from start to finish." },
      { name: "Anxiety-free dental work", mentions: 4, text: "Reassuring to know if visiting the dentist makes you nervous." }
    ]
  },

  // To show full reviews in place of the topics above, add them here. Example:
  // { stars: 5, text: "Their words", name: "First name", treatment: "Google review" },
  reviews: [],

  // Services. Check that these match the treatments the clinic offers.
  // The home page shows the first six. "image" is a web address, or a file such
  // as "photos/my-picture.jpg". These are stock photos from Unsplash.
  services: [
    { name: "General Dentistry",
      image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=75",
      summary: "Check-ups, cleaning and preventive care to help keep your smile healthy.",
      detail: "A good place to start if it has been a while, or if you are not sure what you need." },
    { name: "Cosmetic Dentistry",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=75",
      summary: "Veneers, bonding and other treatments that change how your teeth look.",
      detail: "Bring a photo or describe what you would like to change. Options depend on an examination." },
    { name: "Dental Implants",
      image: "https://images.unsplash.com/photo-1593022356769-11f762e25ed9?auto=format&fit=crop&w=800&q=75",
      summary: "Tooth replacements fixed in the jaw, made to look like natural teeth.",
      detail: "Planned after an examination and X-rays, to check that an implant is suitable." },
    { name: "Orthodontics",
      image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=75",
      summary: "Braces and clear aligners to straighten crowded or gapped teeth.",
      detail: "Suitability and duration depend on an individual assessment." },
    { name: "Teeth Whitening",
      image: "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&w=800&q=75",
      summary: "Professional whitening to lighten the shade of your teeth.",
      detail: "Results vary from person to person. An examination comes first." },
    { name: "Smile Makeover",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=75",
      summary: "A personal combination of treatments, planned around your smile.",
      detail: "Starts with a conversation about what you want, then a step-by-step plan." },
    { name: "Root Canal Treatment",
      image: "https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=800&q=75",
      summary: "Treatment for an infected or painful tooth so it can be kept.",
      detail: "Usually planned after an examination and an X-ray." },
    { name: "Crowns & Bridges",
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=75",
      summary: "Ways to protect a weak tooth or fill the space left by a missing one.",
      detail: "The dentist can compare materials with you, including time and cost." },
    { name: "Children's Dentistry",
      image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=75",
      summary: "Gentle first visits and preventive care for young smiles.",
      detail: "Bring your child along early so the clinic feels familiar." }
  ],

  // Common questions. Check each one matches how the clinic works.
  faqs: [
    { q: "Do I need an appointment?",
      a: "Please call ahead so the clinic can suggest a suitable time." },
    { q: "What should I bring?",
      a: "Any earlier dental records or X-rays, a list of your medicines, and details of health conditions or allergies." },
    { q: "How much will treatment cost?",
      a: "It depends on what is needed. Ask for an estimate after your examination, before treatment starts." },
    { q: "I have severe pain or swelling. What should I do?",
      a: "Call the clinic. If it is closed, or you have trouble breathing or swallowing, go to a hospital emergency department straight away." }
  ]
};
