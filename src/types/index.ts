export interface Trek {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  duration: string;
  price: number;
  image: string;
  location: string;
  maxParticipants: number;
  availableSlots: number;
  features: string[];
  createdAt: string;
}

export interface Booking {
  id: string;
  trekId: string;
  trekTitle: string;
  userName: string;
  userEmail: string;
  phone: string;
  participants: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  bookingDate: string;
  trekDate: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  image: string;
  author: string;
  publishDate: string;
  tags: string[];
}

export interface Feedback {
  id: string;
  trekId: string;
  trekTitle: string;
  userName: string;
  userEmail: string;
  rating: number;
  comment: string;
  date: string;
}