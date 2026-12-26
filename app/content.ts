// All the words on the website live in this file.

export const site = {
  name: "Durratussharaf Ghadiali",
  firstName: "Durratussharaf",
  lastName: "Ghadiali",
  role: "Physiotherapist in Mumbai, India",
  intro:
    "I treat musculoskeletal conditions, from acute soft-tissue injuries to persistent pain, and help people return to work, sport and everyday movement.",
  description:
    "Durratussharaf Ghadiali is a registered physiotherapist in Mumbai working in musculoskeletal, sports and women's health physiotherapy.",
};

// Paste the full web addresses between the quotes when you have them,
// for example "https://www.instagram.com/her-username".
export const contact = {
  email: "dsghadiali@gmail.com",
  instagram: "",
  linkedin: "",
};

export const about = {
  lead: "In two years of practice I have treated around 150 patients: desk-based professionals, athletes, marathon runners, older adults, people recovering from surgery, and women before and after birth.",
  now: {
    title: "How I work",
    text: "I start with a thorough assessment, then combine exercise with manual therapy, dry needling, taping and electrotherapy. I also teach ergonomics and self-management, so that the problem is less likely to come back.",
  },
  next: {
    title: "Where I am heading",
    text: "I plan to take a Master's in musculoskeletal physiotherapy, to deepen my understanding of pain mechanisms, clinical reasoning and evidence-based practice. My long-term aim is to specialise in pain rehabilitation.",
  },
};

export type AreaId = "back" | "shoulder" | "thigh" | "knee" | "pelvis" | "pain";

export const areas: {
  id: AreaId;
  name: string;
  treats: string[];
  approach: string;
}[] = [
  {
    id: "back",
    name: "Back",
    treats: ["Intervertebral disc herniations", "Mechanical low back pain"],
    approach:
      "Core stabilisation, functional and corrective exercise, with postural and ergonomic advice for work and home.",
  },
  {
    id: "shoulder",
    name: "Shoulder",
    treats: ["Rotator cuff injuries", "Recovery after rotator cuff arthroscopy"],
    approach:
      "Joint and soft-tissue mobilisation alongside mobility and strengthening exercise.",
  },
  {
    id: "thigh",
    name: "Hamstring",
    treats: ["Hamstring strains", "Sports injuries"],
    approach:
      "Progressive return-to-sport programmes for athletes and recreational players.",
  },
  {
    id: "knee",
    name: "Knee",
    treats: [
      "ACL and meniscal injuries",
      "Knee osteoarthritis",
      "Recovery after total knee replacement",
    ],
    approach:
      "Condition-specific rehabilitation that builds strength, mobility and confidence step by step.",
  },
  {
    id: "pelvis",
    name: "Pregnancy and pelvic floor",
    treats: [
      "Pelvic floor function",
      "Diastasis recti",
      "Musculoskeletal pain after birth",
    ],
    approach:
      "Prenatal classes from the first trimester, and tailored rehabilitation after birth.",
  },
  {
    id: "pain",
    name: "Persistent pain",
    treats: ["Chronic pain", "Autoimmune conditions", "Reduced strength and balance"],
    approach:
      "Strength and conditioning that improves mobility, balance and functional independence.",
  },
];

export type Role = {
  title: string;
  place: string;
  period: string;
  note?: string;
  points: string[];
};

export const roles: Role[] = [
  {
    title: "Physiotherapist",
    place: "The Physio Way Clinic, Mumbai",
    period: "September 2024 to present",
    note: "About 25 hours a week",
    points: [
      "Assess and treat desk-based professionals, athletes, marathon runners, post-operative patients and older adults.",
      "Diagnose and manage disc herniations, rotator cuff injuries, hamstring strains, ACL and meniscal injuries, chronic pain and autoimmune conditions.",
      "Combine exercise with manual therapy, joint mobilisation, dry needling, taping, electrotherapy, cupping and instrument-assisted soft-tissue mobilisation.",
      "Develop condition-specific rehabilitation and progressive return-to-sport programmes.",
      "Deliver strength and conditioning for older adults and people with chronic pain, to improve strength, mobility, balance and independence.",
      "Teach ergonomics, posture and self-management to reduce recurrence.",
      "Monitor progress and adapt treatment to each patient's response, goals and recovery milestones.",
    ],
  },
  {
    title: "Physiotherapist",
    place: "Birth N Beyond, Mumbai",
    period: "September 2024 to present",
    note: "About 5 hours a week",
    points: [
      "Guide women from the first trimester, adapting exercise to the stage of pregnancy and individual needs.",
      "Lead group prenatal classes that bring together strength, yoga-based techniques, mobility and breathing.",
      "Prescribe and supervise pelvic floor muscle training.",
      "Design postnatal rehabilitation for musculoskeletal pain, pelvic floor function and diastasis recti.",
      "Teach safe exercise, posture and body mechanics through pregnancy and recovery.",
    ],
  },
  {
    title: "Clinical observership",
    place: "Happy Feet Rehabilitation Center, Mumbai",
    period: "June 2025 to present",
    note: "Once a week, 5 hours",
    points: [
      "Observe and assist a senior physiotherapist in paediatric neurological rehabilitation, including cerebral palsy, brachial plexus injuries, poliomyelitis and Down syndrome.",
      "Gain exposure to working with children with autism spectrum disorder, developmental delays and varying cognitive abilities.",
      "Assist with sessions that build gross motor skills, strength, balance, coordination and independence.",
    ],
  },
  {
    title: "Physiotherapy intern",
    place: "MGM School of Physiotherapy, Navi Mumbai",
    period: "January 2024 to July 2024",
    points: [
      "Assessed and treated patients in musculoskeletal, adult and paediatric neurological, cardiopulmonary, spinal and antenatal settings.",
      "Delivered physiotherapy in ICU and CCU, including for burns, amputations, stroke and multiple fractures.",
      "Worked across medical, surgical and orthopaedic wards, with cases including post-operative fractures, facial palsy, cerebral palsy, stroke, disc herniation and sports injuries.",
      "Developed treatment plans for people with spinal cord injury at Sharan, a home for people with paraplegia.",
      "Took part in rural health and antenatal camps, offering early help for musculoskeletal problems.",
    ],
  },
  {
    title: "Freelance physiotherapy",
    place: "Mumbai",
    period: "June 2024",
    note: "During the final months of my internship",
    points: [
      "Worked with people with mechanical low back pain, knee osteoarthritis, and recovery after total knee replacement and rotator cuff arthroscopy.",
      "Built treatment plans around each person's functional goals, and adjusted them as they progressed.",
    ],
  },
];

export const visits = [
  {
    title: "Artificial Limb Centre (Armed Forces)",
    place: "Pune",
    text: "Observed amputee rehabilitation that brings together surgery, orthotics, prosthetics, physiotherapy, occupational therapy and counselling, and saw how prostheses are moulded, built and fitted.",
  },
  {
    title: "National Burns Centre",
    place: "Airoli, Navi Mumbai",
    text: "Observed rehabilitation in the ICU, early mobilisation, scar and contracture prevention, strengthening and conditioning, and functional rehabilitation.",
  },
];

export const skills = [
  {
    group: "Assessment and diagnosis",
    items: ["Patient history", "Physical assessment and examination", "Diagnostic interpretation"],
  },
  {
    group: "Manual therapy",
    items: [
      "Joint mobilisation",
      "Soft-tissue mobilisation",
      "Myofascial release",
      "Trigger point therapy",
      "Dry needling",
      "Kinesiology taping",
      "Cupping",
      "Instrument-assisted soft-tissue mobilisation",
    ],
  },
  {
    group: "Therapeutic exercise",
    items: [
      "Pain management",
      "Strength and conditioning",
      "Flexibility and mobility",
      "Cardiovascular conditioning",
      "Functional training",
    ],
  },
  {
    group: "Electrotherapy",
    items: ["Ultrasound therapy", "TENS", "NMES", "Interferential therapy"],
  },
  {
    group: "Working knowledge",
    items: [
      "Aquatic therapy",
      "Vestibular rehabilitation",
      "Neuro-developmental techniques",
      "Evidence-based practice",
      "Basics of blood flow restriction training",
    ],
  },
  {
    group: "With people",
    items: [
      "Critical thinking",
      "Clinical teamwork",
      "Ergonomic and postural advice",
      "Teaching self-management",
    ],
  },
];

export const education = {
  degree: "Bachelor of Physiotherapy",
  school: "MGM School of Physiotherapy, MGM Institute of Health Sciences, Navi Mumbai",
  date: "July 2024",
  gpa: "GPA 7.89 out of 10",
  courses:
    "Musculoskeletal, Cardiorespiratory, Neurology, Women's Health and Geriatric Physiotherapy",
};

export const research = {
  title:
    "Factors Affecting Post-Stroke Rehabilitation: Development and Validation of Questionnaire",
  date: "Internship research project, 2024",
  text: "Our team developed a questionnaire on what influences physiotherapy after stroke patients leave hospital, including the effect on their functional status and quality of life. I collected data from the healthcare professionals who treat and manage these patients in hospital, and together we achieved preliminary validation.",
};

export const credentials = {
  registration: {
    title: "Registered physiotherapist",
    body: "Maharashtra State Council for Occupational Therapy and Physiotherapy, India",
    number: "2025/12/PT/014899",
  },
  certifications: ["Dry Needling", "Kinesiology Taping"],
};

export const activities = [
  {
    title: "Pain Collective 2.0: Mini-Pain Conference",
    kind: "Conference",
    text: "Attended the conference led by Dr Pradnya Girdhar at Positive Physiotherapy.",
  },
  {
    title: "WHO National Conference on Mainstreaming Rehabilitation in the Healthcare System in India",
    kind: "Volunteering",
    text: "Served on the Travel and Accommodation Committee. Hosted by MGM Institute of Health Sciences.",
  },
  {
    title: "College magazine",
    kind: "Editorial committee",
    text: "Coordinated literary and photography events, and helped edit and proofread the magazine for over two years.",
  },
];
