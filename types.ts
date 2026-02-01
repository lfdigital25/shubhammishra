export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  description: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  year?: string;
  details?: string;
}

export type SkillCategory = 'medical' | 'writing';

export interface SkillItem {
  id: string;
  title: string;
  category: SkillCategory;
}

export interface ProfileData {
  name: string;
  titles: string[];
  contact: {
    phone: string;
    email: string;
    location: string;
    linkedin: string;
  };
  summary: string;
  avatarUrl?: string; 
  availability: {
    status: 'available' | 'busy';
    text: string;
  };
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  text: string;
  imageUrl?: string;
}

export interface Publication {
  id: string;
  title: string;
  journal: string;
  date: string;
  link: string; // URL to PDF
  abstract: string;
}

export interface AppData {
  profile: ProfileData;
  services: SkillItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  awards: string[];
  blogPosts: BlogPost[];
  testimonials: Testimonial[];
  publications: Publication[];
}

export interface DataContextType extends AppData {
  isEditing: boolean;
  isAdminUnlocked: boolean;
  toggleEditMode: () => void;
  loginAdmin: (pin: string) => boolean;
  updateProfile: (data: Partial<ProfileData>) => void;
  
  addService: (title: string, category: SkillCategory) => void;
  deleteService: (id: string) => void;
  
  addExperience: () => void;
  updateExperience: (id: string, field: keyof ExperienceItem, value: any) => void;
  deleteExperience: (id: string) => void;
  
  addEducation: () => void;
  updateEducation: (id: string, field: keyof EducationItem, value: string) => void;
  deleteEducation: (id: string) => void;
  
  addAward: () => void;
  updateAward: (index: number, value: string) => void;
  deleteAward: (index: number) => void;
  
  addBlogPost: (post: BlogPost) => void;
  deleteBlogPost: (id: string) => void;

  addTestimonial: () => void;
  updateTestimonial: (id: string, field: keyof Testimonial, value: string) => void;
  deleteTestimonial: (id: string) => void;

  addPublication: () => void;
  updatePublication: (id: string, field: keyof Publication, value: string) => void;
  deletePublication: (id: string) => void;
}