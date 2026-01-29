import type { Subject, Tutor } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

const REVIEWS_DATA = {
  review1: {
    id: 'rev1',
    studentName: 'Alex Johnson',
    studentAvatarId: 'student-1',
    rating: 5,
    comment: 'Sarah is an amazing math tutor! She explains complex concepts in a simple way. Highly recommended!',
    date: '2024-05-10',
  },
  review2: {
    id: 'rev2',
    studentName: 'Ben Carter',
    studentAvatarId: 'student-2',
    rating: 4,
    comment: "John's physics lessons were very helpful for my exams. He is patient and knowledgeable.",
    date: '2024-04-22',
  },
  review3: {
    id: 'rev3',
    studentName: 'Chloe Davis',
    studentAvatarId: 'student-3',
    rating: 5,
    comment: 'I love my guitar lessons with Emily! I have learned so much in just a few weeks.',
    date: '2024-05-15',
  },
  review4: {
    id: 'rev4',
    studentName: 'David Miller',
    studentAvatarId: 'student-1',
    rating: 5,
    comment: "Excellent tutor. David helped me improve my grades significantly.",
    date: "2024-03-12",
  },
  review5: {
    id: 'rev5',
    studentName: 'Emily White',
    studentAvatarId: 'student-2',
    rating: 4,
    comment: "Great at breaking down difficult topics. I finally understand calculus!",
    date: "2024-05-01",
  }
};

const TUTORS_DATA: Tutor[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    avatarId: 'tutor-1',
    headline: 'Patient & Experienced Math Tutor | K-12 & College',
    bio: 'I am a certified mathematics teacher with over 10 years of experience. I specialize in helping students build confidence in their math skills, from algebra to calculus. My teaching style is interactive and tailored to each student\'s needs.',
    subjects: ['Mathematics', 'Physics'],
    rating: 4.9,
    reviews: [REVIEWS_DATA.review1, REVIEWS_DATA.review5],
    pricePerHour: 50,
    availability: {
      Monday: ['16:00', '17:00', '18:00'],
      Wednesday: ['16:00', '17:00', '18:00', '19:00'],
      Friday: ['15:00', '16:00'],
    },
    qualifications: ['M.Ed. in Mathematics Education', 'Certified Teacher (State of California)'],
    experience: '10+ years teaching high school and college-level mathematics.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: '2',
    name: 'John Davis',
    avatarId: 'tutor-2',
    headline: 'PhD in Physics Helping Students Excel in Science',
    bio: 'As a physicist, I have a deep understanding of the natural world. I am passionate about sharing this knowledge with students and helping them develop critical thinking skills. I can help with homework, exam prep, and lab reports.',
    subjects: ['Physics', 'Chemistry', 'Biology'],
    rating: 4.8,
    reviews: [REVIEWS_DATA.review2, REVIEWS_DATA.review4],
    pricePerHour: 65,
    availability: {
      Tuesday: ['18:00', '19:00', '20:00'],
      Thursday: ['18:00', '19:00', '20:00'],
      Saturday: ['10:00', '11:00', '12:00'],
    },
    qualifications: ['PhD in Physics', 'B.S. in Chemistry'],
    experience: '5 years as a teaching assistant at a major university. 3 years of private tutoring.',
  },
  {
    id: '3',
    name: 'Emily White',
    avatarId: 'tutor-5',
    headline: 'Friendly & Fun Music and Language Tutor',
    bio: 'Music and language are my two passions! I am a professional musician and a fluent Spanish speaker. I offer engaging lessons for all ages, whether you want to learn guitar, piano, or become conversational in Spanish.',
    subjects: ['Music', 'Spanish'],
    rating: 5.0,
    reviews: [REVIEWS_DATA.review3],
    pricePerHour: 45,
    availability: {
      Monday: ['15:00', '16:00'],
      Tuesday: ['16:00', '17:00', '18:00'],
      Friday: ['17:00', '18:00', '19:00'],
      Sunday: ['14:00', '15:00'],
    },
    qualifications: ['Bachelor of Music in Performance', 'DELE C1 Certification (Spanish)'],
    experience: '8 years of teaching private music lessons. Taught English in Spain for 2 years.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: '4',
    name: 'David Lee',
    avatarId: 'tutor-4',
    headline: 'Expert Biology & Chemistry Tutor for High School & AP',
    bio: 'With a background in biomedical research, I bring real-world context to my science tutoring. I help students ace their AP exams and develop a genuine interest in the life sciences.',
    subjects: ['Biology', 'Chemistry'],
    rating: 4.9,
    reviews: [REVIEWS_DATA.review4],
    pricePerHour: 60,
    availability: {
      Monday: ['19:00', '20:00'],
      Wednesday: ['19:00', '20:00'],
      Thursday: ['19:00', '20:00'],
      Saturday: ['13:00', '14:00', '15:00'],
    },
    qualifications: ['M.S. in Molecular Biology'],
    experience: '6 years of tutoring AP Biology and AP Chemistry.',
  },
  {
    id: '5',
    name: 'Maria Garcia',
    avatarId: 'tutor-3',
    headline: 'Certified English & Literature Teacher',
    bio: 'I help students improve their reading comprehension, writing skills, and critical analysis of literature. From essay writing to SAT prep, I provide the tools for academic success in the humanities.',
    subjects: ['English', 'History'],
    rating: 4.8,
    reviews: [],
    pricePerHour: 55,
    availability: {
      Tuesday: ['15:00', '16:00', '17:00'],
      Thursday: ['15:00', '16:00', '17:00'],
      Sunday: ['10:00', '11:00'],
    },
    qualifications: ['M.A. in English Literature', 'Single Subject Teaching Credential'],
    experience: '7 years teaching English at the high school level.',
  },
  {
    id: '6',
    name: 'James Brown',
    avatarId: 'tutor-6',
    headline: 'Creative Art & Design Instructor',
    bio: 'Unleash your creativity! I am a professional artist offering lessons in drawing, painting, and digital art. My classes are fun, supportive, and suitable for all skill levels, from absolute beginners to advanced artists.',
    subjects: ['Art', 'History'],
    rating: 5.0,
    reviews: [],
    pricePerHour: 50,
    availability: {
      Monday: ['14:00', '15:00', '16:00'],
      Wednesday: ['14:00', '15:00', '16:00'],
      Saturday: ['11:00', '12:00', '13:00', '14:00'],
    },
    qualifications: ['MFA in Painting', 'BFA in Graphic Design'],
    experience: '12 years as a practicing artist and 5 years teaching workshops and private lessons.',
  },
];

export const SUBJECTS_DATA: Subject[] = [
  { name: 'Mathematics', icon: 'Calculator' },
  { name: 'Physics', icon: 'Dna' },
  { name: 'Chemistry', icon: 'Dna' },
  { name: 'Biology', icon: 'Dna' },
  { name: 'English', icon: 'Book' },
  { name: 'History', icon: 'Book' },
  { name: 'Spanish', icon: 'Languages' },
  { name: 'Music', icon: 'Music' },
  { name: 'Art', icon: 'Palette' },
];

export async function getTutors() {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return TUTORS_DATA;
}

export async function getTutorById(id: string) {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  return TUTORS_DATA.find(tutor => tutor.id === id);
}

export async function getSubjects() {
  return SUBJECTS_DATA;
}

export const getAvatarUrl = (id: string) => findImage(id);
