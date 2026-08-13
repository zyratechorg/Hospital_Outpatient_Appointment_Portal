// Hospital Outpatient Appointment Portal - Static Datasets & Registry Seeding

const DEPARTMENTS = [
  {
    id: "cardiology",
    name: "Cardiology",
    icon: "heart",
    desc: "Comprehensive heart care including diagnostic tests, interventional cardiology, and preventative wellness.",
    doctorsCount: 3,
    timing: "Mon - Sat, 08:00 AM - 04:00 PM"
  },
  {
    id: "neurology",
    name: "Neurology",
    icon: "brain",
    desc: "Advanced diagnosis and treatment of brain, spinal cord, nerve, and muscle disorders.",
    doctorsCount: 2,
    timing: "Mon - Fri, 09:00 AM - 05:00 PM"
  },
  {
    id: "orthopedics",
    name: "Orthopedics",
    icon: "activity",
    desc: "Specialized joint replacements, sports medicine, spine surgery, and musculoskeletal rehabilitation.",
    doctorsCount: 2,
    timing: "Mon - Sat, 09:00 AM - 06:00 PM"
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    icon: "baby",
    desc: "Compassionate healthcare for infants, children, and adolescents, including immunization and growth monitoring.",
    doctorsCount: 2,
    timing: "Mon - Sat, 08:30 AM - 05:30 PM"
  },
  {
    id: "dermatology",
    name: "Dermatology",
    icon: "sparkles",
    desc: "Expert treatment for skin, hair, and nail conditions, plus advanced aesthetic dermatology procedures.",
    doctorsCount: 2,
    timing: "Tue - Sat, 10:00 AM - 07:00 PM"
  },
  {
    id: "general-medicine",
    name: "General Medicine",
    icon: "stethoscope",
    desc: "Primary care, preventive healthcare checks, and management of chronic lifestyle diseases.",
    doctorsCount: 3,
    timing: "Mon - Sun, 24/7 OPD Available"
  },
  {
    id: "gynecology",
    name: "Gynecology & Obstetrics",
    icon: "users",
    desc: "Complete women's wellness, prenatal, delivery, and post-natal care, plus gynecological surgery.",
    doctorsCount: 2,
    timing: "Mon - Sat, 08:00 AM - 04:00 PM"
  },
  {
    id: "ent",
    name: "ENT (Ear, Nose, Throat)",
    icon: "ear",
    desc: "Comprehensive diagnostic and surgical care for hearing loss, sinus problems, and throat disorders.",
    doctorsCount: 2,
    timing: "Mon - Fri, 10:00 AM - 06:00 PM"
  },
  {
    id: "ophthalmology",
    name: "Ophthalmology",
    icon: "eye",
    desc: "Routine eye exams, laser vision correction, cataract surgery, and treatment of complex eye diseases.",
    doctorsCount: 2,
    timing: "Mon - Sat, 09:00 AM - 05:00 PM"
  }
];

const DOCTORS = [
  {
    id: "doc-1",
    name: "Dr. Marcus Sterling",
    deptId: "cardiology",
    deptName: "Cardiology",
    qualification: "MD, DM (Cardiology), FACC",
    experience: "16 Years",
    timing: "Mon, Wed, Fri (09:00 AM - 01:00 PM)",
    fee: "$120",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop",
    bio: "Senior Interventional Cardiologist specialized in coronary angioplasty, pacemaker installations, and heart failure management.",
    availableDays: ["Monday", "Wednesday", "Friday"],
    slots: ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM"]
  },
  {
    id: "doc-2",
    name: "Dr. Elena Rostova",
    deptId: "cardiology",
    deptName: "Cardiology",
    qualification: "MD, DM, FESC",
    experience: "12 Years",
    timing: "Tue, Thu, Sat (10:00 AM - 02:00 PM)",
    fee: "$110",
    image: "https://images.pexels.com/photos/5998467/pexels-photo-5998467.jpeg",
    bio: "Expert in non-invasive cardiology, pediatric cardiology screenings, echocardiography, and cardiovascular risk assessment.",
    availableDays: ["Tuesday", "Thursday", "Saturday"],
    slots: ["10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM"]
  },
  {
    id: "doc-3",
    name: "Dr. Sarah Jenkins",
    deptId: "neurology",
    deptName: "Neurology",
    qualification: "MD (Neurology), PhD",
    experience: "14 Years",
    timing: "Mon, Tue, Thu (01:00 PM - 05:00 PM)",
    fee: "$130",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop",
    bio: "Renowned neurologist focusing on stroke rehabilitation, epilepsy management, sleep disorders, and migraine treatments.",
    availableDays: ["Monday", "Tuesday", "Thursday"],
    slots: ["01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"]
  },
  {
    id: "doc-4",
    name: "Dr. Rajesh Koothrapali",
    deptId: "neurology",
    deptName: "Neurology",
    qualification: "MD, DNB (Neurology)",
    experience: "11 Years",
    timing: "Wed, Fri (10:00 AM - 03:00 PM)",
    fee: "$120",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop",
    bio: "Specializes in neurodegenerative diseases such as Parkinson's, Alzheimer's, as well as peripheral neuropathy diagnostics.",
    availableDays: ["Wednesday", "Friday"],
    slots: ["10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM"]
  },
  {
    id: "doc-5",
    name: "Dr. Arthur Pendelton",
    deptId: "orthopedics",
    deptName: "Orthopedics",
    qualification: "MS, MCh (Ortho), FRCS",
    experience: "20 Years",
    timing: "Mon, Tue, Wed (09:00 AM - 12:00 PM)",
    fee: "$140",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop",
    bio: "Veteran joint replacement surgeon with over 2,000 successful hip and knee replacements. Expert in geriatric orthopedic care.",
    availableDays: ["Monday", "Tuesday", "Wednesday"],
    slots: ["09:00 AM", "10:00 AM", "11:00 AM"]
  },
  {
    id: "doc-6",
    name: "Dr. Chloe Vance",
    deptId: "orthopedics",
    deptName: "Orthopedics",
    qualification: "MD, MS (Ortho)",
    experience: "9 Years",
    timing: "Thu, Fri, Sat (02:00 PM - 06:00 PM)",
    fee: "$100",
    image: "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600",
    bio: "Specialist in pediatric orthopedics, sports injuries, arthroscopic surgeries, and fracture management.",
    availableDays: ["Thursday", "Friday", "Saturday"],
    slots: ["02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"]
  },
  {
    id: "doc-7",
    name: "Dr. Kenji Sato",
    deptId: "pediatrics",
    deptName: "Pediatrics",
    qualification: "MD (Pediatrics), FAAP",
    experience: "15 Years",
    timing: "Mon - Fri (09:00 AM - 01:00 PM)",
    fee: "$90",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop",
    bio: "Dedicated pediatrician focused on developmental milestones, asthma management, childhood nutrition, and immunizations.",
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    slots: ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM"]
  },
  {
    id: "doc-8",
    name: "Dr. Maya Angelis",
    deptId: "dermatology",
    deptName: "Dermatology",
    qualification: "MD (Dermatology), DNB",
    experience: "10 Years",
    timing: "Tue, Thu, Sat (11:00 AM - 04:00 PM)",
    fee: "$110",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
    bio: "Board-certified dermatologist specializing in clinical acne, eczema treatments, skin cancer screenings, and laser therapies.",
    availableDays: ["Tuesday", "Thursday", "Saturday"],
    slots: ["11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM"]
  },
  {
    id: "doc-9",
    name: "Dr. Alan Mercer",
    deptId: "general-medicine",
    deptName: "General Medicine",
    qualification: "MD (Internal Medicine)",
    experience: "18 Years",
    timing: "Mon - Sat (08:00 AM - 12:00 PM)",
    fee: "$80",
    image: "https://images.unsplash.com/photo-1637059824899-a441006a6875?q=80&w=600&auto=format&fit=crop",
    bio: "Compassionate primary care physician with expertise in managing hypertension, type-2 diabetes, and geriatric care.",
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    slots: ["08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM"]
  }
];

const INITIAL_PATIENT = {
  name: "Sarah Jenkins",
  email: "sarah.jenkins@example.com",
  phone: "+1 (555) 019-2834",
  dob: "1990-05-15",
  gender: "Female",
  bloodGroup: "O+",
  allergies: "Penicillin, Peanuts",
  conditions: "Hypothyroidism",
  emergencyContact: "John Jenkins (+1 555-019-2835)",
  appointments: [
    {
      id: "apt-101",
      doctorName: "Dr. Marcus Sterling",
      deptName: "Cardiology",
      date: "2026-08-20",
      time: "10:00 AM",
      status: "Upcoming",
      type: "In-Person Consultation"
    },
    {
      id: "apt-102",
      doctorName: "Dr. Maya Angelis",
      deptName: "Dermatology",
      date: "2026-08-10",
      time: "02:00 PM",
      status: "Completed",
      type: "Follow-up Visit"
    },
    {
      id: "apt-103",
      doctorName: "Dr. Alan Mercer",
      deptName: "General Medicine",
      date: "2026-07-15",
      time: "09:30 AM",
      status: "Completed",
      type: "Routine Checkup"
    }
  ],
  prescriptions: [
    {
      id: "rx-982",
      doctorName: "Dr. Alan Mercer",
      deptName: "General Medicine",
      date: "2026-07-15",
      medicines: [
        { name: "Levothyroxine 50mcg", dosage: "1 Tablet daily, before breakfast", duration: "90 Days" },
        { name: "Vitamin D3 1000 IU", dosage: "1 Capsule daily, with lunch", duration: "30 Days" }
      ],
      instructions: "Check TSH levels in 6 weeks. Maintain active lifestyle."
    },
    {
      id: "rx-841",
      doctorName: "Dr. Maya Angelis",
      deptName: "Dermatology",
      date: "2026-08-10",
      medicines: [
        { name: "Tretinoin Cream 0.025%", dosage: "Apply thin layer at night", duration: "60 Days" },
        { name: "Gentle Facial Cleanser", dosage: "Wash twice daily", duration: "Ongoing" }
      ],
      instructions: "Avoid direct sunlight. Apply SPF 50 sunscreen daily."
    }
  ],
  labReports: [
    {
      id: "lab-439",
      testName: "Thyroid Profile (T3, T4, TSH)",
      testDate: "2026-07-16",
      status: "Verified",
      doctorName: "Dr. Alan Mercer",
      results: [
        { parameter: "TSH", value: "3.2 uIU/mL", referenceRange: "0.4 - 4.0 uIU/mL", status: "Normal" },
        { parameter: "Free T4", value: "1.2 ng/dL", referenceRange: "0.8 - 1.8 ng/dL", status: "Normal" },
        { parameter: "Free T3", value: "3.1 pg/mL", referenceRange: "2.3 - 4.2 pg/mL", status: "Normal" }
      ]
    },
    {
      id: "lab-218",
      testName: "Complete Blood Count (CBC)",
      testDate: "2026-07-16",
      status: "Verified",
      doctorName: "Dr. Alan Mercer",
      results: [
        { parameter: "WBC", value: "6.5 x10^3/uL", referenceRange: "4.5 - 11.0 x10^3/uL", status: "Normal" },
        { parameter: "RBC", value: "4.3 x10^6/uL", referenceRange: "3.8 - 5.2 x10^6/uL", status: "Normal" },
        { parameter: "Hemoglobin", value: "13.8 g/dL", referenceRange: "11.7 - 15.5 g/dL", status: "Normal" },
        { parameter: "Platelets", value: "245 x10^3/uL", referenceRange: "140 - 400 x10^3/uL", status: "Normal" }
      ]
    }
  ]
};

// Seed localStorage if registry doesn't exist
if (!localStorage.getItem("hospital-users")) {
  localStorage.setItem("hospital-users", JSON.stringify([INITIAL_PATIENT]));
}

// Expose variables globally
window.DEPARTMENTS = DEPARTMENTS;
window.DOCTORS = DOCTORS;
window.INITIAL_PATIENT = INITIAL_PATIENT;
