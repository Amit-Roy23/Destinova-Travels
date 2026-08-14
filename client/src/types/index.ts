export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface TourPackage {
  _id: string;
  title: string;
  slug: string;
  destination: string;
  category: 'domestic' | 'international';
  description: string;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  price: number;
  discountPrice?: number;
  duration: {
    days: number;
    nights: number;
  };
  images: string[];
  featured: boolean;
  rating: number;
  createdAt: string;
}

export interface Booking {
  _id: string;
  packageId: TourPackage | string;
  name: string;
  email: string;
  phone: string;
  numberOfTravelers: number;
  travelDate: string;
  message?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface Enquiry {
  _id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'pending' | 'resolved';
  createdAt: string;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  coverImage: string;
  content: string;
  author: string;
  tags: string[];
  publishedAt: string;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'admin';
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  error?: any;
}
