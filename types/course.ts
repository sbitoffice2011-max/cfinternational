// types/course.ts
export interface Lesson {
  title: string;
  type: 'video' | 'live' | 'quiz' | 'interactive' | 'assignment';
  duration: string;
  free: boolean;
  videoUrl: string;
  description?: string;
}

export interface CourseModule {
  module: string;
  description: string;
  duration: string;
  lessons: Lesson[];
}

export interface Instructor {
  name: string;
  title: string;
  bio: string;
  avatar: string;
  rating: number;
  students: number;
  experience: string;
}

export interface Review {
  id: number;
  student: string;
  avatar: string;
  rating: number;
  date: string;
  verified: boolean;
  scoreImprovement: string;
  comment: string;
}

export interface Course {
  id: string;
  title: string;
  h1: string;
  provider: string;
  description: string;
  category: string;
  level: string;
  popular: boolean;
  duration: string;
  type: 'ielts' | 'spoken-english' | 'general-english';
  features: string[];
  details: {
    schedule: string;
    admission: string;
    fees: string;
    certification: string;
    courses: string;
  };
  metaTitle: string;
  metaDescription: string;
  
  // Enhanced fields from mockCourseData
  rating: number;
  totalRatings: number;
  students: number;
  targetScore: string;
  subtitle: string;
  outcomes: string[];
  requirements: string[];
  curriculum: CourseModule[];
  instructor: Instructor;
  reviews: Review[];
  weeklyCommitment: string;
  price: number;
  discountPrice: number;
  previewVideoUrl: string;
  enrollmentProgress?: number;
  languages: string[];
  certificateIncluded: boolean;
  support: {
    email: boolean;
    chat: boolean;
    phone: boolean;
    community: boolean;
  };
  resources: {
    pdfs: number;
    videos: number;
    quizzes: number;
    assignments: number;
  };
}