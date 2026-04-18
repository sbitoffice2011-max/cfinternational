import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Globe,
  GraduationCap,
  CheckCircle2,
  Users,
  Target,
  Shield,
  Clock,
  FileText,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Star,
  Award,
  BookOpen,
  Plane,
} from "lucide-react";

export const metadata = {
  title: "Student Visa Services at CF International",
  description:
    "Unlock your global potential with our student visa services. We simplify the journey to study abroad, ensuring a seamless experience for aspiring students.",
};

export default function StudentVisaPage() {
  const services = [
    {
      icon: FileText,
      title: "Document Preparation",
      description:
        "Complete assistance with all required documentation including financial statements, educational transcripts, and language proficiency tests.",
    },
    {
      icon: Target,
      title: "Profile Assessment",
      description:
        "Detailed evaluation of your profile to ensure you meet eligibility criteria for your chosen destination.",
    },
    {
      icon: Shield,
      title: "Application Review",
      description:
        "Meticulous review of your application to ensure accuracy and completeness before submission.",
    },
    {
      icon: Clock,
      title: "Continuous Updates",
      description:
        "Regular progress updates and prompt communication throughout the visa application process.",
    },
  ];

  const whyChooseUs = [
    {
      icon: Users,
      title: "Expert Team",
      description:
        "Dedicated professionals well-versed in visa process intricacies with extensive experience.",
    },
    {
      icon: Star,
      title: "Personalized Attention",
      description:
        "Comprehensive guidance tailored to your unique aspirations and academic goals.",
    },
    {
      icon: Award,
      title: "Remarkable Success Rate",
      description:
        "High number of clients successfully securing their visas with our expert assistance.",
    },
    {
      icon: Globe,
      title: "Strong Relationships",
      description:
        "Built strong connections with immigration authorities to navigate challenges effectively.",
    },
    {
      icon: BookOpen,
      title: "Holistic Support",
      description:
        "Pre-departure and post-arrival support including accommodation and orientation.",
    },
    {
      icon: Plane,
      title: "Seamless Transition",
      description:
        "Airport pickup and settlement assistance ensuring smooth transition to your new journey.",
    },
  ];

  const countries = [
    { name: "United States", students: "15,000+", successRate: "96%" },
    { name: "United Kingdom", students: "12,000+", successRate: "94%" },
    { name: "Canada", students: "10,000+", successRate: "95%" },
    { name: "Australia", students: "8,000+", successRate: "93%" },
    { name: "Germany", students: "6,000+", successRate: "92%" },
    { name: "France", students: "4,000+", successRate: "91%" },
    { name: "Russia", students: "5,000+", successRate: "94%" },
    { name: "Italy", students: "3,000+", successRate: "98%" },
    { name: "Spain", students: "4,000+", successRate: "91%" },
    { name: "Hungry", students: "2,000+", successRate: "89%" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <Badge
            variant="secondary"
            className="mb-4 bg-white/20 text-white border-none backdrop-blur-sm"
          >
            Your Gateway to Global Education
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Explore Boundless Opportunities: Our Student Visa Services Take You
            Abroad!
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Unlock your global potential with our student visa services. We
            simplify the journey to study abroad, ensuring a seamless experience
            for aspiring students.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 font-semibold"
            >
              <MessageCircle className="h-5 w-5 mr-2" />
              Free Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              // className="border-white text-white hover:bg-white/10"
              className="border-white text-white bg-gray-600 hover:bg-white/10 text-lg cursor-pointer"
            >
              <Phone className="h-5 w-5 mr-2" />
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Content */}
            <div className="space-y-8">
              <Card className="border-2 border-blue-200 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2 text-blue-600">
                    <GraduationCap className="h-6 w-6" />
                    Your Gateway to Global Education
                  </CardTitle>
                  <CardDescription className="text-lg">
                    Comprehensive Student Visa Consultancy Services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 text-gray-700 leading-relaxed">
                  <p>
                    At CF International, Our Student Visa Processing Assistance
                    service is designed to streamline and simplify the visa
                    application process for students aspiring to study abroad,
                    especially in Europe and the USA.
                  </p>
                  <p>
                    We understand that obtaining a student visa can be a complex
                    and daunting task, with various requirements and
                    documentation involved. That&apos;s why our dedicated team
                    of experienced professionals is committed to providing
                    comprehensive support and guidance throughout the entire
                    process.
                  </p>
                </CardContent>
              </Card>

              {/* Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((service, index) => {
                  const IconComponent = service.icon;
                  return (
                    <Card
                      key={index}
                      className="hover:shadow-lg transition-shadow duration-300 border-blue-100"
                    >
                      <CardContent className="p-6 text-center">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <IconComponent className="h-6 w-6 text-blue-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {service.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {service.description}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-8">
              <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-purple-200 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2 text-purple-600">
                    <CheckCircle2 className="h-6 w-6" />
                    Our Process
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="h-3 w-3 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          Profile Assessment
                        </h4>
                        <p className="text-sm text-gray-600">
                          Detailed assessment of your profile ensuring you meet
                          necessary eligibility criteria.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <FileText className="h-3 w-3 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          Document Compilation
                        </h4>
                        <p className="text-sm text-gray-600">
                          Assistance in compiling all required documents
                          including financial statements and educational
                          transcripts.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Shield className="h-3 w-3 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          Application Review
                        </h4>
                        <p className="text-sm text-gray-600">
                          Meticulous review of your application to ensure
                          accuracy and completeness before submission.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Clock className="h-3 w-3 text-orange-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          Continuous Support
                        </h4>
                        <p className="text-sm text-gray-600">
                          Continuous updates and prompt responses to any
                          inquiries throughout the process.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* CTA Card */}
              <Card className="bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0 shadow-2xl">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-4">
                    Ready to Start Your Journey?
                  </h3>
                  <p className="text-green-100 mb-6">
                    Focus on your academic journey while we take care of the
                    intricate details, increasing your chances of securing a
                    student visa.
                  </p>
                  <Button
                    size="lg"
                    className="bg-white text-green-600 hover:bg-gray-100 font-semibold"
                  >
                    Start Your Application
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge
              variant="secondary"
              className="mb-4 bg-blue-100 text-blue-700"
            >
              Why Choose CF International
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why We Are The Best in Feni
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              At CF International, we take great pride in being the best student
              visa service provider in Feni, Bangladesh.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <Card
                  key={index}
                  className="hover:shadow-xl transition-all duration-300 border-2 border-gray-100 group"
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Success in Numbers
            </h2>
            <p className="text-blue-100 text-xl">
              Trusted by thousands of students from Feni and beyond
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">50,000+</div>
              <div className="text-blue-200">Students Helped</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">94%</div>
              <div className="text-blue-200">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">15+</div>
              <div className="text-blue-200">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular Study Destinations
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We have successfully helped students get visas for these top study
              destinations
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {countries.map((country, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow duration-300"
              >
                <CardContent className="p-6">
                  <div className="text-2xl font-bold text-blue-600 mb-2">
                    {country.name}
                  </div>
                  <div className="text-sm text-gray-600 mb-1">
                    {country.students} students
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-green-100 text-green-700"
                  >
                    {country.successRate} success
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Realize Your Dream of Studying Abroad
          </h2>
          <p className="text-gray-300 text-xl mb-8 max-w-2xl mx-auto">
            CF International consultancy firm stands out as the best student
            visa service provider in Feni, Bangladesh due to our expertise,
            personalized approach, exceptional success rate, and comprehensive
            support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Mail className="h-5 w-5 mr-2" />
              Get Free Assessment
            </Button>
            <Button
              size="lg"
              variant="outline"
              // className="border-white text-white hover:bg-white/10"
               className="border-white text-white bg-gray-600 hover:bg-white/10 text-lg cursor-pointer"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call Now: +880 XXXX-XXXXXX
            </Button>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-400">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>Feni, Bangladesh</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>Open: 9:00 AM - 6:00 PM</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
