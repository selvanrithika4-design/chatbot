export interface Tutor {
  id: string;
  name: string;
  avatarId: string;
  headline: string;
  bio: string;
  subjects: string[];
  rating: number;
  reviews: Review[];
  pricePerHour: number;
  availability: Availability;
  qualifications: string[];
  experience: string;
  videoUrl?: string;
}

export interface Review {
  id: string;
  studentName: string;
  studentAvatarId: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Availability {
  [day: string]: string[]; // e.g. "Monday": ["09:00", "10:00"]
}

export interface Subject {
  name: string;
  icon: string;
}
