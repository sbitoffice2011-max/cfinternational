// data/courses.ts
import { Course } from "@/types/course";

export const coursesData: Course[] = [
  {
    id: "ielts-preparation",
    title: "IELTS Academic Preparation",
    h1: "Complete IELTS Academic Preparation Course",
    provider: "CF International",
    description: "Comprehensive IELTS Academic preparation course designed to help you achieve your target band score with expert guidance and authentic practice materials.",
    category: "IELTS",
    level: "Intermediate",
    popular: true,
    duration: "12 weeks",
    type: "ielts",
    features: [
      "Full-length practice tests with detailed feedback",
      "AI-powered writing evaluation",
      "Speaking test simulations with instant scoring",
      "Personalized study plan based on your level",
      "Access to expert IELTS tutors",
      "Progress tracking and band score prediction",
      "Official Cambridge practice materials",
      "Live Q&A sessions with examiners"
    ],
    details: {
      schedule: "Flexible - Self-paced with live sessions",
      admission: "Open enrollment",
      fees: "$299 (Payment plans available)",
      certification: "CF International Certificate of Completion",
      courses: "All four skills: Listening, Reading, Writing, Speaking"
    },
    metaTitle: "IELTS Academic Preparation Course - CF International",
    metaDescription: "Comprehensive IELTS Academic preparation course with expert tutors, authentic materials, and guaranteed score improvement.",
    
    // Enhanced fields
    rating: 4.8,
    totalRatings: 1247,
    students: 5890,
    targetScore: "7.5+",
    subtitle: "Achieve your desired band score with expert guidance",
    outcomes: [
      "Master all four IELTS skills",
      "Improve by 1-2 band scores",
      "Build test-taking confidence",
      "Develop time management strategies",
      "Enhance academic vocabulary",
      "Perfect writing task responses"
    ],
    requirements: [
      "Intermediate English level",
      "Dedication to practice",
      "Regular attendance",
      "Completion of assignments",
      "Basic computer skills"
    ],
    curriculum: [
      {
        module: "Foundation Building",
        description: "Build strong IELTS fundamentals",
        duration: "3 weeks",
        lessons: [
          { 
            title: "IELTS Test Format Overview", 
            duration: "2h", 
            type: "video", 
            free: true,
            videoUrl: "/videos/ielts-format-overview",
            description: "Complete understanding of IELTS test structure"
          },
          { 
            title: "Essential Grammar Review", 
            duration: "3h", 
            type: "video", 
            free: false,
            videoUrl: "/videos/grammar-review",
            description: "Key grammar rules for IELTS success"
          },
          { 
            title: "Academic Vocabulary Builder", 
            duration: "4h", 
            type: "interactive", 
            free: false,
            videoUrl: "/videos/vocabulary-builder",
            description: "Expand your academic word list"
          }
        ]
      },
      {
        module: "Listening Skills Mastery",
        description: "Master the listening section",
        duration: "2 weeks", 
        lessons: [
          { 
            title: "Listening Strategies & Techniques", 
            duration: "3h", 
            type: "video", 
            free: true,
            videoUrl: "/videos/listening-strategies",
            description: "Proven techniques for listening success"
          },
          { 
            title: "Practice Test 1 - Listening", 
            duration: "2h", 
            type: "quiz", 
            free: false,
            videoUrl: "/videos/listening-test-1",
            description: "Full listening test with detailed feedback"
          }
        ]
      },
      {
        module: "Writing Excellence",
        description: "Master both writing tasks",
        duration: "3 weeks",
        lessons: [
          { 
            title: "Writing Task 1 - Academic", 
            duration: "4h", 
            type: "video", 
            free: false,
            videoUrl: "/videos/writing-task1",
            description: "Data interpretation and report writing"
          },
          { 
            title: "Writing Task 2 - Essay Structure", 
            duration: "5h", 
            type: "video", 
            free: false,
            videoUrl: "/videos/writing-task2",
            description: "Essay planning and development"
          }
        ]
      }
    ],
    instructor: {
      name: "Dr. Sarah Johnson",
      title: "IELTS Expert & Former Examiner",
      bio: "Former IELTS examiner with 10+ years of experience. Specialized in helping students achieve Band 7.5+ scores. Sarah has trained over 8,500 successful IELTS candidates.",
      avatar: "/instructors/sarah-johnson.jpg",
      rating: 4.9,
      students: 8500,
      experience: "10+ years"
    },
    reviews: [
      {
        id: 1,
        student: "Michael Chen",
        avatar: "MC",
        rating: 5,
        date: "2 weeks ago",
        verified: true,
        scoreImprovement: "Band 6.5 to 8.0",
        comment: "This course helped me achieve my dream score! The personalized feedback was incredible. The writing evaluation system pinpointed exactly where I needed improvement."
      },
      {
        id: 2,
        student: "Emma Rodriguez",
        avatar: "ER", 
        rating: 5,
        date: "1 month ago",
        verified: true,
        scoreImprovement: "Band 6.0 to 7.5",
        comment: "The speaking simulations were game-changing. I felt so prepared for the actual test. The mock tests were incredibly realistic."
      },
      {
        id: 3,
        student: "James Wilson",
        avatar: "JW",
        rating: 5,
        date: "3 weeks ago",
        verified: true,
        scoreImprovement: "Band 5.5 to 7.0",
        comment: "The structured approach and regular feedback kept me motivated. I improved 1.5 bands in just 8 weeks!"
      }
    ],
    weeklyCommitment: "5-7 hours",
    price: 299,
    discountPrice: 249,
    previewVideoUrl: "/videos/ielts-course-preview",
    languages: ["English"],
    certificateIncluded: true,
    support: {
      email: true,
      chat: true,
      phone: true,
      community: true
    },
    resources: {
      pdfs: 45,
      videos: 28,
      quizzes: 15,
      assignments: 12
    }
  },
  {
    id: "spoken-english",
    title: "Spoken English Mastery",
    h1: "Spoken English Fluency Course",
    provider: "CF International", 
    description: "Develop fluent and confident English speaking skills through interactive lessons and real-life conversation practice with native speakers.",
    category: "Language",
    level: "All Levels",
    popular: false,
    duration: "8 weeks", 
    type: "spoken-english",
    features: [
      "Daily conversation practice",
      "Pronunciation correction",
      "Vocabulary building",
      "Cultural context understanding",
      "Real-life scenario simulations",
      "Native speaker interactions",
      "Accent reduction techniques"
    ],
    details: {
      schedule: "Monday-Friday with weekend practice",
      admission: "Basic English knowledge required",
      fees: "$199",
      certification: "Fluency Certificate",
      courses: "Speaking, Listening, Pronunciation"
    },
    metaTitle: "Spoken English Course - CF International",
    metaDescription: "Become a confident English speaker with our comprehensive spoken English course and native speaker interactions.",
    
    // Enhanced fields
    rating: 4.7,
    totalRatings: 892,
    students: 3200,
    targetScore: "Fluency Level B2+",
    subtitle: "Speak English confidently in any situation",
    outcomes: [
      "Improve pronunciation and accent",
      "Build conversation confidence",
      "Expand vocabulary naturally",
      "Master common expressions",
      "Handle real-life situations",
      "Think directly in English"
    ],
    requirements: [
      "Basic English understanding",
      "Willingness to practice speaking",
      "Regular participation",
      "Openness to feedback"
    ],
    curriculum: [
      {
        module: "Foundation & Pronunciation",
        description: "Build speaking confidence and clear pronunciation",
        duration: "2 weeks",
        lessons: [
          { 
            title: "Essential Pronunciation Rules", 
            duration: "2h", 
            type: "video", 
            free: true,
            videoUrl: "/videos/pronunciation-basics",
            description: "Master English sounds and rhythm"
          },
          { 
            title: "Common Speaking Mistakes", 
            duration: "3h", 
            type: "video", 
            free: false,
            videoUrl: "/videos/speaking-mistakes",
            description: "Avoid typical errors and sound more natural"
          }
        ]
      }
    ],
    instructor: {
      name: "David Thompson",
      title: "English Language Specialist",
      bio: "Certified TESOL instructor with 8 years of experience teaching English to international students. Specialized in accent reduction and fluency development.",
      avatar: "/instructors/david-thompson.jpg",
      rating: 4.8,
      students: 4200,
      experience: "8 years"
    },
    reviews: [
      {
        id: 1,
        student: "Maria Santos",
        avatar: "MS",
        rating: 5,
        date: "3 weeks ago",
        verified: true,
        scoreImprovement: "Beginner to Intermediate",
        comment: "I went from being afraid to speak to having confident conversations. The practice sessions were incredibly helpful!"
      }
    ],
    weeklyCommitment: "4-6 hours",
    price: 199,
    discountPrice: 159,
    previewVideoUrl: "/videos/spoken-english-preview",
    languages: ["English"],
    certificateIncluded: true,
    support: {
      email: true,
      chat: true,
      phone: false,
      community: true
    },
    resources: {
      pdfs: 25,
      videos: 35,
      quizzes: 8,
      assignments: 10
    }
  }
];