// app/instructors/page.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  BookOpen,
  Users,
  Target,
  Award,
  RefreshCw,
  MessageCircle,
  Clock,
  FileText,
  Globe,
  TrendingUp,
  Star,
  GraduationCap,
  Calendar,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Play,
  CheckCircle2,
  Shield,
  Heart,
} from "lucide-react";

export const metadata = {
  title: "Meet Our Teachers – CF International",
  description: "At CF International, Our teachers have in-depth knowledge of the IELTS, with a comprehensive understanding of the exam format and scoring criteria",
};

const instructors = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Senior IELTS Instructor",
    experience: "10+ years",
    specialization: "Writing & Speaking",
    avatar: "/instructors/sarah-johnson.jpg",
    rating: 4.9,
    students: 1250,
    bandScore: "Band 9 Expert",
    bio: "Former IELTS examiner with extensive experience helping students achieve Band 8+ scores.",
    features: ["Cambridge Certified", "Band 9 Specialist", "1000+ Success Stories"],
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "IELTS Speaking Coach",
    experience: "8+ years",
    specialization: "Speaking & Pronunciation",
    avatar: "/instructors/michael-chen.jpg",
    rating: 4.8,
    students: 980,
    bandScore: "Pronunciation Expert",
    bio: "Specialized in accent reduction and fluency development for international students.",
    features: ["Pronunciation Expert", "Accent Training", "Live Practice Sessions"],
  },
  {
    id: 3,
    name: "Dr. Emily Rodriguez",
    role: "Academic IELTS Specialist",
    experience: "12+ years",
    specialization: "Academic Writing & Reading",
    avatar: "/instructors/emily-rodriguez.jpg",
    rating: 4.9,
    students: 1560,
    bandScore: "Academic Band 9",
    bio: "PhD in Linguistics with focus on academic English and research writing.",
    features: ["PhD Linguistics", "Academic Writing", "Research Background"],
  },
  {
    id: 4,
    name: "David Thompson",
    role: "IELTS Strategy Coach",
    experience: "9+ years",
    specialization: "Test Strategies & Time Management",
    avatar: "/instructors/david-thompson.jpg",
    rating: 4.7,
    students: 840,
    bandScore: "Strategy Specialist",
    bio: "Expert in test-taking strategies and time management techniques for IELTS success.",
    features: ["Strategy Expert", "Time Management", "Quick Improvement"],
  },
];

const teachingStrengths = [
  {
    icon: BookOpen,
    title: "Subject Matter Expertise",
    description: "In-depth knowledge of IELTS exam components, test format, and scoring criteria"
  },
  {
    icon: Users,
    title: "Effective Teaching Methods",
    description: "Interactive activities, group discussions, and multimedia resources for dynamic learning"
  },
  {
    icon: Target,
    title: "Personalized Attention",
    description: "Individualized instruction tailored to each student's strengths, weaknesses, and goals"
  },
  {
    icon: Award,
    title: "Motivational Support",
    description: "Constant encouragement and confidence-building to help students overcome challenges"
  },
  {
    icon: RefreshCw,
    title: "Updated Resources",
    description: "Latest IELTS trends, test format changes, and current study materials"
  },
  {
    icon: MessageCircle,
    title: "Clear Communication",
    description: "Simplified explanations and approachable teaching style for diverse backgrounds"
  },
  {
    icon: Clock,
    title: "Time Management",
    description: "Effective strategies to efficiently allocate time across all exam sections"
  },
  {
    icon: FileText,
    title: "Mock Tests & Feedback",
    description: "Regular practice tests with detailed feedback and performance enhancement suggestions"
  },
  {
    icon: Globe,
    title: "Cultural Sensitivity",
    description: "Inclusive environment respecting diverse cultural backgrounds and learning styles"
  },
  {
    icon: TrendingUp,
    title: "Track Record of Success",
    description: "Proven history of helping students achieve remarkable IELTS score improvements"
  },
];

const stats = [
  { number: "94%", label: "Student Success Rate" },
  { number: "1.2", label: "Average Band Improvement" },
  { number: "5000+", label: "Students Taught" },
  { number: "4.9/5", label: "Average Instructor Rating" },
];

export default function InstructorsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 bg-white/20 text-white border-white/30">
              Meet Our Expert Team
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Know Who You're Going To Study With For Your <span className="text-yellow-300">IELTS!</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
              At CF International, our teachers are integral assets with expertise, dedication, 
              and innovative methods that significantly contribute to student success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold">
                <Play className="h-5 w-5 mr-2" />
                Meet Our Instructors
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Calendar className="h-5 w-5 mr-2" />
                Book Free Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instructors Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our <span className="text-blue-600">IELTS Experts</span>
            </h2>
            <p className="text-xl text-gray-600">
              Learn from certified IELTS instructors with proven track records of student success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {instructors.map((instructor) => (
              <Card key={instructor.id} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200">
                <CardContent className="p-6 text-center">
                  <Avatar className="h-20 w-20 mx-auto mb-4 border-4 border-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <AvatarImage src={instructor.avatar} />
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xl font-bold">
                      {instructor.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{instructor.name}</h3>
                  <p className="text-blue-600 font-semibold mb-2">{instructor.role}</p>
                  
                  <div className="flex items-center justify-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(instructor.rating) 
                            ? "text-yellow-400 fill-yellow-400" 
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="text-sm text-gray-600 ml-1">({instructor.rating})</span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Experience:</span>
                      <span className="font-semibold">{instructor.experience}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Specialization:</span>
                      <span className="font-semibold text-blue-600">{instructor.specialization}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Students:</span>
                      <span className="font-semibold">{instructor.students}+</span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{instructor.bio}</p>

                  <div className="flex flex-wrap gap-1 justify-center mb-4">
                    {instructor.features.map((feature, index) => (
                      <Badge key={index} variant="secondary" className="bg-blue-50 text-blue-700 text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      View Profile
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Calendar className="h-4 w-4 mr-2" />
                      Book Session
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Strengths */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-700">
              Why Choose Our Instructors
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Makes Our Teachers <span className="text-blue-600">Exceptional</span>
            </h2>
            <p className="text-xl text-gray-600">
              Discover the key strengths that set our IELTS instructors apart and drive student success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teachingStrengths.map((strength, index) => {
              const IconComponent = strength.icon;
              return (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-2 border-gray-100">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                      <IconComponent className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-3">{strength.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{strength.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Award className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Proven Track Record of <span className="text-yellow-300">Success</span>
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Our teachers have helped thousands of students achieve their desired IELTS scores. 
              The success stories and positive testimonials from our students serve as a testament 
              to our teachers' exceptional teaching abilities.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-300 mb-2">5000+</div>
                <div className="text-blue-100">Students Successfully Trained</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-300 mb-2">1.2</div>
                <div className="text-blue-100">Average Band Score Improvement</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-300 mb-2">94%</div>
                <div className="text-blue-100">Student Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
            <CardContent className="p-12 text-center">
              <GraduationCap className="h-16 w-16 text-blue-600 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Ready to Start Your IELTS Journey?
              </h2>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Join thousands of successful students who have achieved their target band scores 
                with our expert instructors at CF International.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                  <Calendar className="h-5 w-5 mr-2" />
                  Book Free Assessment
                </Button>
                <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                  <Phone className="h-5 w-5 mr-2" />
                  Contact Admissions
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}