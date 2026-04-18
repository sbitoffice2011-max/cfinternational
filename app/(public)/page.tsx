import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Globe,
  GraduationCap,
  Briefcase,
  Users,
  Shield,
  Target,
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Calendar,
  FileText,
  Award,
  Star,
  Clock,
  Heart,
  BookOpen,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  const services = [
    {
      icon: BookOpen,
      title: "Education Counseling",
      description:
        "Expert academic guidance and course selection to match your career goals and academic background.",
      features: [
        "Career Pathway Planning",
        "Course & University Selection",
        "Scholarship Guidance",
        "Academic Portfolio Building",
      ],
    },
    {
      icon: GraduationCap,
      title: "Student Visa Services",
      description:
        "Comprehensive guidance for university applications and student visa processes worldwide.",
      features: [
        "University Selection",
        "Application Support",
        "Visa Documentation",
        "Pre-departure Briefing",
      ],
    },
    {
      icon: Briefcase,
      title: "Job Visa Solutions",
      description:
        "Expert assistance for skilled professionals seeking employment opportunities abroad, especially in Europe.",
      features: [
        "Job Matching",
        "Resume Preparation",
        "Interview Coaching",
        "Work Visa Processing",
      ],
    },
    {
      icon: Users,
      title: "Immigration Consulting",
      description:
        "Professional guidance on visa regulations, policies, and immigration procedures.",
      features: [
        "Visa Assessment",
        "Document Preparation",
        "Policy Updates",
        "Legal Compliance",
      ],
    },
  ];

  const stats = [
    { number: "1000+", label: "Successful Visas" },
    { number: "50+", label: "Countries Covered" },
    { number: "98%", label: "Success Rate" },
    { number: "10+", label: "Years Experience" },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Initial Consultation",
      description: "Free assessment of your profile and goals",
      icon: Users,
    },
    {
      step: "02",
      title: "Document Preparation",
      description: "Complete guidance on required documentation",
      icon: FileText,
    },
    {
      step: "03",
      title: "Application Submission",
      description: "Professional handling of your visa application",
      icon: Target,
    },
    {
      step: "04",
      title: "Visa Approval",
      description: "Celebrate your successful visa outcome",
      icon: Award,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />
      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Comprehensive Visa Services
            </h2>
            <p className="text-lg text-gray-600">
              Whether you are an ambitious student seeking an international
              education or a skilled professional looking for career
              opportunities overseas, we are here to guide you every step of the
              way.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card
                  key={index}
                  // className="hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-blue-200"
                  className="hover:shadow-xl transition-all duration-300 border-2 border-gradient-to-br from-blue-600 to-purple-600"
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-sm text-gray-700"
                        >
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Study Abroad Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge
                variant="secondary"
                className="mb-4 bg-blue-100 text-blue-700"
              >
                Study Abroad
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Study Abroad with Ease!
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Are you aspiring to pursue higher education in a foreign
                country? Our dedicated team of experienced consultants is
                well-versed in solving the complication of the student visa
                process and can provide you with comprehensive guidance and
                support.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We understand that each student has unique aspirations and
                requirements, which is why we offer personalized counseling
                sessions to help you choose the right academic institution and
                course of study. From assisting with university applications to
                preparing visa documentation, we strive to simplify the study
                abroad journey for you.
              </p>
              <div className="space-y-4">
                {[
                  "Personalized University Selection",
                  "Application Documentation",
                  "Visa Processing Support",
                  "Pre-departure Orientation",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                    <GraduationCap className="h-12 w-12 text-blue-600" />
                    <div>
                      <h4 className="font-bold text-gray-900">
                        University Partners
                      </h4>
                      <p className="text-sm text-gray-600">
                        500+ institutions worldwide
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                    <Award className="h-12 w-12 text-green-600" />
                    <div>
                      <h4 className="font-bold text-gray-900">
                        Scholarship Guidance
                      </h4>
                      <p className="text-sm text-gray-600">
                        Maximize funding opportunities
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                    <Users className="h-12 w-12 text-purple-600" />
                    <div>
                      <h4 className="font-bold text-gray-900">
                        Alumni Network
                      </h4>
                      <p className="text-sm text-gray-600">
                        Connect with successful graduates
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Visa Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
                    <Briefcase className="h-12 w-12 text-yellow-400" />
                    <div>
                      <h4 className="font-bold text-white">
                        European Opportunities
                      </h4>
                      <p className="text-sm text-blue-200">
                        Specialized in European job markets
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
                    <Target className="h-12 w-12 text-green-400" />
                    <div>
                      <h4 className="font-bold text-white">Skill Assessment</h4>
                      <p className="text-sm text-blue-200">
                        Match your skills with global demand
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
                    <Star className="h-12 w-12 text-purple-400" />
                    <div>
                      <h4 className="font-bold text-white">
                        Employer Connections
                      </h4>
                      <p className="text-sm text-blue-200">
                        Strong network of international employers
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <Badge
                variant="secondary"
                className="mb-4 bg-white/20 text-white"
              >
                Career Opportunities
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Unlock Global Career Opportunities!
              </h2>
              <p className="text-lg text-blue-200 mb-6 leading-relaxed">
                In today's interconnected world, securing a job overseas can
                significantly enhance your professional growth. Our consultancy
                firm has a legacy in job visa services, continually assisting
                skilled individuals who are seeking employment opportunities in
                different countries, especially Europe.
              </p>
              <p className="text-blue-200 mb-8 leading-relaxed">
                We have established strong partnerships with employers and
                recruitment agencies worldwide, allowing us to connect you with
                potential employers who are actively seeking your skill set. Our
                team will provide you with expert advice on designing an
                impressive resume, preparing for interviews, and navigating the
                complexities of work visa applications.
              </p>
              <div className="space-y-4">
                {[
                  "European Job Market Expertise",
                  "Professional Resume Building",
                  "Interview Preparation",
                  "Work Visa Processing",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-400" />
                    <span className="text-white font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Simple 4-Step Process
            </h2>
            <p className="text-lg text-gray-600">
              We make your visa journey straightforward and stress-free with our
              proven process
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 relative">
                    <span className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {step.step}
                    </span>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge
                variant="secondary"
                className="mb-4 bg-green-100 text-green-700"
              >
                Why Choose CF International
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Reliable and Professional Guidance
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At CF International, we pride ourselves on our professionalism
                and commitment to our clients. Our team consists of highly
                knowledgeable and experienced immigration consultants who stay
                up to date with the latest visa regulations and policies.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We believe in building strong relationships with our clients
                based on trust and transparency. When you choose our consultancy
                firm, you can rest assured that you are in capable hands, and we
                will go the extra mile to ensure a smooth and successful visa
                application process for you.
              </p>
              <div className="space-y-4">
                {[
                  "10+ Years of Experience",
                  "98% Success Rate",
                  "Personalized Service",
                  "Transparent Process",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-blue-600" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Clock, value: "24-48h", label: "Response Time" },
                { icon: Heart, value: "100%", label: "Client Satisfaction" },
                { icon: Globe, value: "50+", label: "Countries" },
                { icon: Users, value: "5000+", label: "Happy Clients" },
              ].map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div
                    key={index}
                    className="text-center p-6 bg-white rounded-2xl shadow-sm"
                  >
                    <IconComponent className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Holistic Approach Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge
              variant="secondary"
              className="mb-4 bg-purple-100 text-purple-700"
            >
              Our Approach
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              A Holistic Approach to Your Success
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We understand that visa processes can be overwhelming, but we are
              here to simplify them for you. Our consultancy firm takes a
              holistic approach, considering your individual circumstances,
              goals, and preferences to provide personalized solutions.
            </p>
            <p className="text-gray-600 mb-12 leading-relaxed">
              Whether you need assistance with document preparation, language
              proficiency tests, financial planning, or post-arrival support, we
              offer a comprehensive range of services tailored to your needs.
              Our goal is to make your transition to a new country as seamless
              as possible, allowing you to focus on your education or career
              without unnecessary stress.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  icon: FileText,
                  title: "Document Preparation",
                  description:
                    "Complete guidance on all required documentation",
                },
                {
                  icon: Users,
                  title: "Personalized Support",
                  description: "Dedicated consultant throughout your journey",
                },
                {
                  icon: Shield,
                  title: "Post-Arrival Assistance",
                  description: "Support even after you reach your destination",
                },
              ].map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <Card key={index} className="border-2 border-gray-100">
                    <CardContent className="p-6 text-center">
                      <IconComponent className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <h3 className="font-bold text-gray-900 mb-2">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {service.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              <Calendar className="h-5 w-5 mr-2" />
              Schedule Your Free Consultation Today
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-purple-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Global Journey?
          </h2>
          <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
            Contact us today to schedule a consultation and set on your journey
            toward a successful study or work visa application. Let CF
            International be your trusted partner in turning your international
            aspirations into reality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-blue-900 hover:bg-gray-100 font-semibold"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call Now: +1 (555) 123-4567
            </Button>
            <Button
              size="lg"
              variant="outline"
              // className="border-white text-white hover:bg-white/10"
              className="border-white text-white bg-gray-600 hover:bg-white/10 text-lg cursor-pointer"
            >
              <Mail className="h-5 w-5 mr-2" />
              Email Us
            </Button>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-6 justify-center text-blue-200">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>123 Global Street, International City</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>info@cfinternational.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>+1 (555) 123-4567</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
