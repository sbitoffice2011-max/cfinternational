export interface Course {
  id: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  description: string;
  features: string[];
  details: {
    schedule: string;
    admission: string;
    fees: string;
    certification?: string;
    courses?: string;
  };
  type:
    | "ielts"
    | "spoken-english"
    | "ict"
    | "ielts-registration"
    | "ukvi-ielts";
  category: string;
  popular?: boolean;
  duration: string;
  level: string;
  image: string;
}

export const courseData: Course[] = [
  {
    id: "ielts-preparation",
    title: "IELTS Preparation",
    metaTitle: "Our Courses – CF International",
    metaDescription:
      "Boost your IELTS score with our comprehensive online English courses. Expert guidance, practice tests, and strategies for success. Enroll today!",
    heading: "Achieve Your Dream IELTS Score: Join Our Proven Courses Today!",
    description:
      "IELTS (International English Language Testing System) is a globally recognized exam that assesses a person's proficiency in the English language. Whether you are planning to study abroad, seek employment opportunities overseas, or migrate to an English-speaking country, thorough IELTS preparation is essential to achieve your desired score. To excel in the IELTS exam, it is crucial to have a comprehensive study plan in place. Firstly, familiarize yourself with the test format and structure. Understand the different sections, such as Listening, Reading, Writing, and Speaking, and the specific skills they evaluate. This will help you strategize your preparation effectively.",
    features: [
      "Comprehensive test format familiarization",
      "Expert guidance and personalized feedback",
      "Official IELTS preparation materials",
      "Mock tests under timed conditions",
      "Personalized study plans",
      "Progress tracking and weak area analysis",
    ],
    details: {
      schedule:
        "Flexible schedules available (Morning/Evening/Weekend batches)",
      admission: "Ongoing admissions - Start anytime",
      fees: "Contact for customized pricing packages",
    },
    type: "ielts",
    category: "Language Testing",
    popular: true,
    duration: "6-12 weeks",
    level: "All Levels",
    image: "/courses/ielts-preparation.jpg",
  },
  {
    id: "spoken-english",
    title: "Spoken English Course",
    metaTitle: "Spoken English Course – CF International",
    metaDescription:
      "Enhance your verbal communication skills with our interactive Spoken English course. Build confidence and fluency in real-life scenarios.",
    heading: "Master English Communication: Build Confidence in Speaking",
    description:
      "A Spoken English course is an excellent opportunity for any individual to enhance their verbal communication skills in the English language. This course is designed to provide learners with the necessary tools and techniques to confidently express themselves in English-speaking environments. Through a combination of interactive sessions, practical exercises, and real-life scenarios, students can develop their fluency, vocabulary, pronunciation, and overall communication proficiency. One of the key advantages of a Spoken English course is its focus on conversational skills. Participants engage in regular conversations with instructors and fellow learners, allowing them to practice speaking in a supportive and encouraging environment.",
    features: [
      "Interactive conversation practice",
      "Pronunciation and accent training",
      "Vocabulary building exercises",
      "Real-life scenario simulations",
      "Group discussions and role-plays",
      "Cultural nuances and idiomatic expressions",
    ],
    details: {
      schedule: "Multiple batches available throughout the week",
      admission: "Open enrollment - Join any time",
      certification: "CF International Certificate of Completion",
      fees: "Affordable pricing with installment options",
    },
    type: "spoken-english",
    category: "Language Learning",
    popular: true,
    duration: "8-16 weeks",
    level: "Beginner to Advanced",
    image: "/courses/spoken-english.jpg",
  },
  {
    id: "ict-training",
    title: "ICT Training",
    metaTitle: "ICT Training – CF International",
    metaDescription:
      "Master digital skills with our comprehensive ICT training. Computer literacy, software applications, programming, and cybersecurity courses.",
    heading: "Empower Your Digital Future: Comprehensive ICT Training",
    description:
      "ICT training, also known as Information and Communication Technology training, plays a vital role in today's digital world. With technological advancements occurring at a rapid pace, it is essential for individuals and organizations to keep up with the latest trends and acquire the necessary skills to navigate the digital landscape effectively. ICT training encompasses a wide range of topics, including computer literacy, software applications, programming languages, cybersecurity, data analysis, and more. The purpose of such training is to empower individuals with up-to-date knowledge and training required to use technology efficiently and increase productivity in various domains.",
    features: [
      "Computer literacy and software applications",
      "Programming languages foundation",
      "Cybersecurity fundamentals",
      "Data analysis techniques",
      "Digital tools and productivity apps",
      "Real-world project experience",
    ],
    details: {
      courses:
        "Basic Computing, MS Office, Programming Basics, Cybersecurity, Data Analysis",
      schedule: "Flexible timing with weekend special batches",
      admission: "Basic computer knowledge required",
      fees: "Competitive pricing with certification included",
    },
    type: "ict",
    category: "Technology",
    duration: "12-24 weeks",
    level: "Beginner to Intermediate",
    image: "/courses/ict-training.jpg",
  },
  {
    id: "ielts-registration",
    title: "IELTS Registration Support",
    metaTitle: "IELTS Registration – CF International",
    metaDescription:
      "Complete IELTS registration support services. Guidance for test dates, locations, and requirements. Stress-free registration process.",
    heading: "Seamless IELTS Registration: Expert Guidance Every Step of the Way",
    description:
      "IELTS (International English Language Testing System) is a globally recognized examination that assesses the English language proficiency of individuals for academic and professional purposes. The process of registering for the IELTS exam can sometimes be complex and overwhelming, which is why IELTS registration support services are invaluable for test takers. Our IELTS registration support offers guidance and assistance to individuals throughout the registration process. These services provide step-by-step instructions on how to create an account, select the appropriate test date and location, and complete the registration form accurately.",
    features: [
      "Step-by-step registration guidance",
      "Test date and location selection help",
      "Document requirement assistance",
      "Deadline reminders and updates",
      "Test day preparation guidance",
      "Post-registration support",
    ],
    details: {
      schedule: "Ongoing support - Available 7 days a week",
      admission: "No prerequisites - Open to all test takers",
      fees: "Free basic support / Premium personalized assistance available",
    },
    type: "ielts-registration",
    category: "Test Support",
    duration: "As needed",
    level: "All Levels",
    image: "/courses/ielts-registration.jpg",
  },
  {
    id: "ukvi-ielts",
    title: "UKVI IELTS Support",
    metaTitle: "UKVI IELTS Support – CF International",
    metaDescription:
      "Specialized UKVI IELTS support for UK visa and immigration. Approved test preparation and registration assistance.",
    heading: "UK Visa & Immigration: Specialized UKVI IELTS Support",
    description:
      "UKVI (UK Visas and Immigration) IELTS support is a specialized service designed for individuals who need to take the IELTS exam for UK visa and immigration purposes. The UKVI has specific requirements and criteria for language proficiency, and the IELTS test is one of the approved exams to meet those requirements. Our UKVI IELTS support provides tailored guidance and assistance to individuals applying for UK visas, helping them understand the specific language requirements, choose the appropriate test type (IELTS Academic or IELTS General Training), and prepare effectively for the exam.",
    features: [
      "UKVI-specific test guidance",
      "Academic and General Training options",
      "Life Skills test preparation (A1, A2, B1)",
      "Visa requirement compliance assistance",
      "Document preparation support",
      "Mock tests with UKVI format",
    ],
    details: {
      schedule: "Flexible sessions based on test dates",
      admission: "UK visa applicants only",
      fees: "Special packages for UKVI applicants",
    },
    type: "ukvi-ielts",
    category: "Visa Support",
    duration: "4-8 weeks",
    level: "As per UKVI requirements",
    image: "/courses/ukvi-ielts.jpg",
  },
];
