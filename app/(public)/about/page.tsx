import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Globe, 
  Target, 
  Users, 
  FileText, 
  MessageCircle, 
  Phone, 
  Mail, 
  MapPin,
  Award,
  Shield,
  Heart,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Star,
  BookOpen
} from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About Us – CF International",
  description: "CF International is dedicated to assisting students and professionals in achieving their dreams of studying or working abroad. Trustworthy Visa Consultancy Firm",
};

export default function AboutUs() {
  const services = [
    {
      icon: GraduationCap,
      title: "Student Visa Assistance",
      description: "Comprehensive guidance from course selection to visa documentation and application process.",
      href: "/student-visa",
      features: ["University Selection", "Document Preparation", "Application Guidance", "Visa Support"]
    },
    {
      icon: Briefcase,
      title: "Job Visa Consultancy",
      description: "Expert assistance in securing job visas and navigating application complexities.",
      href: "/job-visa",
      features: ["Qualification Evaluation", "Visa Requirements", "Process Navigation", "Career Transition"]
    },
    {
      icon: FileText,
      title: "Document Preparation",
      description: "Professional document review and preparation meeting specific country requirements.",
      href: "/services",
      features: ["Document Review", "Requirement Analysis", "Quality Check", "Strong Application"]
    },
    {
      icon: MessageCircle,
      title: "Interview Preparation",
      description: "Comprehensive guidance and mock interviews to boost your confidence.",
      href: "/services",
      features: ["Mock Interviews", "Strategy Sessions", "Confidence Building", "Success Tips"]
    },
    {
      icon: Globe,
      title: "Post-Visa Services",
      description: "Complete support including travel, accommodation, and settlement guidance.",
      href: "/services",
      features: ["Travel Arrangements", "Accommodation", "Settlement Support", "Ongoing Guidance"]
    }
  ];

  const stats = [
    { number: "95%", label: "Success Rate" },
    { number: "5000+", label: "Students Helped" },
    { number: "50+", label: "Countries Covered" },
    { number: "10+", label: "Years Experience" }
  ];

  const values = [
    {
      icon: Heart,
      title: "Client-Centric Approach",
      description: "Building long-term relationships with personalized solutions for each client's unique circumstances."
    },
    {
      icon: Shield,
      title: "Confidentiality & Ethics",
      description: "Highest standards of professionalism with complete privacy and transparency in all dealings."
    },
    {
      icon: Award,
      title: "Expertise & Excellence",
      description: "Years of experience with in-depth knowledge of various visa categories and immigration laws."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-none">
            Trusted Visa Consultancy
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 max-w-4xl mx-auto leading-tight">
            Navigating International Opportunities
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Assisting Seamless Path to Study and Work Abroad!
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="border-0 shadow-xl bg-white">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-3xl font-bold text-gray-900 mb-4">
                Our Mission
              </CardTitle>
              <CardDescription className="text-lg text-gray-600 max-w-4xl mx-auto">
                At CF International, we are dedicated to assisting students and professionals in achieving their dreams of studying or working abroad.
              </CardDescription>
            </CardHeader>
            <CardContent className="max-w-4xl mx-auto">
              <div className="prose prose-lg prose-gray max-w-none">
                <p className="text-gray-700 leading-relaxed">
                  Our mission is to provide comprehensive and personalized guidance throughout the visa application process, 
                  ensuring that our clients have the best possible chance of success. We understand the challenges and 
                  complexities involved in obtaining a student visa or job visa, and we strive to simplify the process 
                  and make it as smooth as possible for our clients.
                </p>
              </div>
            </CardContent>
          </Card>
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

      {/* Expertise Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Expertise</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              With years of experience in visa consultancy, our team possesses in-depth knowledge and expertise.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Target className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Updated Knowledge</h3>
                </div>
                <p className="text-gray-700">
                  We keep ourselves updated with the latest immigration laws, policies, and procedures of different countries.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Personalized Solutions</h3>
                </div>
                <p className="text-gray-700">
                  Whether studying abroad or pursuing a career overseas, we provide accurate information and tailored advice.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer a wide range of services designed to meet the specific needs of our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="border-2 border-gray-100 hover:border-blue-200 transition-all duration-300 hover:shadow-xl">
                  <CardHeader className="pb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                      <IconComponent className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900">{service.title}</CardTitle>
                    <CardDescription className="text-gray-600 mt-2">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button asChild variant="outline" className="w-full">
                      <Link href={service.href}>
                        Learn More
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="border-0 shadow-lg text-center">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            CF International is your trusted partner in making your dreams of studying or working abroad a reality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <Phone className="h-5 w-5 mr-2" />
              Contact Us Today
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-blue-700">
              <Mail className="h-5 w-5 mr-2" />
              Get Free Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Why Choose CF International?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Star, text: "94% Success Rate" },
              { icon: Users, text: "Expert Consultants" },
              { icon: Shield, text: "Secure & Confidential" },
              { icon: Globe, text: "Global Network" }
            ].map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={index} className="flex items-center justify-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <IconComponent className="h-6 w-6 text-blue-600" />
                  <span className="font-semibold text-gray-900">{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}