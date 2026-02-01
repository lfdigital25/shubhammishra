import { ExperienceItem, EducationItem, SkillItem, ProfileData, BlogPost, Testimonial, Publication } from './types';

export const PROFILE: ProfileData = {
  name: "Shubham Mishra",
  titles: ["MBBS Scholar (4th Year)", "Medical Content Writer", "Evidence-Based Healthcare Specialist"],
  contact: {
    phone: "+91 9140756995",
    email: "drslmishra2023@gmail.com",
    location: "Bahraich, Uttar Pradesh, India",
    linkedin: "www.linkedin.com/in/slmishra"
  },
  summary: "I work at the intersection of medicine and writing, translating complex clinical and scientific information into clear, accurate, and reader-friendly content. Currently pursuing my MBBS (4th Year), my background in medicine helps me understand research beyond the surface level, while my writing experience helps ensure clarity, structure, and relevance for the target audience. I value accuracy, ethical communication, and responsible interpretation of evidence.",
  avatarUrl: "https://picsum.photos/400/400?grayscale",
  availability: {
    status: 'available',
    text: "Available for Medical Writing & Dev Projects"
  }
};

export const SERVICES: SkillItem[] = [
  // Medical & Research
  { id: "m1", title: "Clinical Research", category: "medical" },
  { id: "m2", title: "Medical Literature Review", category: "medical" },
  { id: "m3", title: "Critical Appraisal", category: "medical" },
  { id: "m4", title: "Evidence-Based Medicine", category: "medical" },
  { id: "m5", title: "Medical Terminology", category: "medical" },
  { id: "m6", title: "Biotechnology", category: "medical" },
  
  // Writing & Communication
  { id: "w1", title: "Medical & Health Content Writing", category: "writing" },
  { id: "w2", title: "Scientific Communication", category: "writing" },
  { id: "w3", title: "Patient Education", category: "writing" },
  { id: "w4", title: "Proofreading & Editing", category: "writing" },
  { id: "w5", title: "Research Writing", category: "writing" },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "e1",
    role: "Scientific Communication Contributor",
    company: "Self-employed (Health & Medicine)",
    location: "Semey City",
    duration: "March 2025 - Present",
    description: [
      "Create clear, evidence-based medical and health content for patients, students, and general audiences.",
      "Translate complex medical concepts into easy-to-understand, reader-friendly language.",
      "Write articles, educational posts, and informational content related to human health and disease.",
      "Apply MBBS academic knowledge to ensure scientific accuracy and credibility."
    ]
  },
  {
    id: "e2",
    role: "Medical & Health Content Writer",
    company: "Freelance",
    location: "Remote",
    duration: "March 2025 - Present",
    description: [
      "Developed clear, accurate, and evidence-based medical and health content for diverse audiences.",
      "Simplified complex medical concepts to enhance understanding for patients and students.",
      "Created engaging patient education and health awareness materials while adhering to ethical standards."
    ]
  },
  {
    id: "e3",
    role: "Clinical Research & Medical Literature Reviewer",
    company: "Independent",
    location: "Semey City",
    duration: "March 2025 - Present",
    description: [
      "Specialized in translating intricate medical information into accessible content for various audiences.",
      "Interpreted medical textbooks and clinical guidelines, ensuring clarity and accuracy.",
      "Simplifying complex scientific concepts to enhance understanding for both students and non-specialists."
    ]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    id: "edu1",
    institution: "Semey Medical University",
    degree: "Bachelor of Medicine, Bachelor of Surgery (MBBS)",
    year: "2022 - Present"
  },
  {
    id: "edu2",
    institution: "Jawahar Navodaya Vidyalaya - JNV",
    degree: "Higher Secondary Certificate, Science (PCB) Biotechnology",
  },
  {
    id: "edu3",
    institution: "Jawahar Navodaya Vidyalaya - JNV",
    degree: "Secondary School Certificate, General Education",
  }
];

export const AWARDS = [
  "Silver Medalist – National Level Taekwondo Championship",
  "Medical-Surgical Nursing Certificate: Cardiomyopathy"
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "b1",
    title: "The Critical Role of Plain Language in Patient Education",
    excerpt: "Why simplifying medical terminology isn't dumbing it down—it's about saving lives and improving adherence.",
    date: "April 10, 2025",
    imageUrl: "https://picsum.photos/id/24/800/600",
    content: "Medical jargon can be a significant barrier to effective healthcare. When patients don't understand their diagnosis or treatment plan, compliance drops, and outcomes worsen. As medical writers, our duty is to bridge this gap. Plain language is not about oversimplifying; it is about precision and clarity. It involves removing unnecessary complexity while maintaining scientific accuracy. Studies show that clear communication leads to better patient satisfaction, reduced readmission rates, and improved health literacy."
  },
  {
    id: "b2",
    title: "Navigating Ethical Challenges in Medical Ghostwriting",
    excerpt: "Understanding the fine line between support and misrepresentation in scientific publishing.",
    date: "March 28, 2025",
    imageUrl: "https://picsum.photos/id/20/800/600",
    content: "The ethics of medical ghostwriting have long been debated. While professional writers can help articulate research findings more clearly, transparency is paramount. The International Committee of Medical Journal Editors (ICMJE) provides clear guidelines on authorship. Writers must ensure that all contributors who meet authorship criteria are listed, and their own role should be acknowledged. Ethical medical writing is about supporting the dissemination of truth, not obscuring the origin of ideas."
  },
  {
    id: "b3",
    title: "Evidence-Based Medicine: Interpreting Data for the Public",
    excerpt: "How to translate p-values and confidence intervals into actionable health advice for the general public.",
    date: "March 15, 2025",
    imageUrl: "https://picsum.photos/id/4/800/600",
    content: "In an era of misinformation, the ability to accurately interpret and convey clinical data is a superpower. The public often misunderstands terms like 'statistical significance' or 'relative risk'. A medical writer's job is to contextulaize these findings. For instance, explaining that a 50% increase in a very rare risk is still a very rare risk. We must avoid sensationalism and stick to the evidence, helping readers make informed decisions about their health based on facts, not fear."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Dr. Sarah Johnson",
    company: "HealthLine Media",
    text: "Shubham's ability to digest complex clinical guidelines and turn them into readable content for patients is unmatched. A true asset.",
    imageUrl: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: "t2",
    name: "Prof. A.K. Sharma",
    company: "Semey Medical University",
    text: "An exceptional student with a rare talent for scientific communication. His research papers are always meticulous.",
    imageUrl: "https://randomuser.me/api/portraits/men/32.jpg"
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    id: "p1",
    title: "Impact of Telemedicine on Rural Healthcare Accessibility",
    journal: "International Journal of Digital Health",
    date: "Jan 2024",
    link: "#",
    abstract: "A comprehensive review of how mobile health technologies are bridging the gap in primary care for remote villages in Uttar Pradesh."
  }
];