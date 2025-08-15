export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  features: string[];
  images: string[];
  category: 'basic' | 'premium' | 'vip';
  isFeatured: boolean;
  sortOrder: number;
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  bio: string;
  avatar: string;
  experience: number;
  qualifications: string[];
  specialties: string[];
  socialLinks: {
    wechat?: string;
    phone?: string;
    email?: string;
  };
}

export interface Testimonial {
  id: string;
  customerName: string;
  content: string;
  rating: number;
  date: string;
  avatar?: string;
  service: string;
}

export interface ContactInfo {
  phone: string;
  wechat: string;
  email?: string;
  address?: string;
  workingHours?: string;
}

export interface EnvironmentImage {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: 'room' | 'facility' | 'common' | 'dining';
  sortOrder: number;
}

export interface Appointment {
  id: string;
  customerName: string;
  phone: string;
  wechat: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}
