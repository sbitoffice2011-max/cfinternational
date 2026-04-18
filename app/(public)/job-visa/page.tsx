// app/job-visa/page.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Globe,
  Users,
  FileCheck,
  Clock,
  Shield,
  Target,
  MessageCircle,
  Phone,
  Mail,
  CheckCircle2,
  Award,
  Star,
  MapPin,
  GraduationCap,
  Building,
  Calendar,
  FileText
} from "lucide-react";

export const metadata = {
  title: "Job Visa – CF International",
  description: "Our Efficient and reliable job visa services are tailored to your needs. Let our expert consultants handle the complexities while you focus on your career. Contact us now!",
};

export default function JobVisaPage() {
  const services = [
    {
      icon: FileCheck,
      title: "Comprehensive Assessment",
      description: "Detailed evaluation of your qualifications, skills, and career aspirations"
    },
    {
      icon: Target,
      title: "Visa Option Analysis",
      description: "Identify the most suitable job visa options for your profile"
    },
    {
      icon: FileText,
      title: "Document Preparation",
      description: "Complete assistance with application forms and required documentation"
    },
    {
      icon: Users,
      title: "Interview Preparation",
      description: "Personalized guidance for visa interviews and assessments"
    },
    {
      icon: Clock,
      title: "Progress Tracking",
      description: "Regular updates on your application status at every stage"
    },
    {
      icon: Shield,
      title: "Continuous Support",
      description: "Dedicated customer support throughout your visa journey"
    }
  ];

  const features = [
    "Expert guidance on European job visas",
    "Personalized solutions for skilled professionals",
    "Up-to-date immigration policy knowledge",
    "Document review and accuracy checking",
    "Language proficiency test preparation",
    "Regular application progress updates"
  ];

  const faqs = [
    {
      question: "What is a job visa?",
      answer: "A job visa is a document that allows an individual to work legally in a foreign country for a specific period."
    },
    {
      question: "Why do I need a job visa?",
      answer: "A job visa is necessary to comply with the immigration laws of the country where you intend to work and to ensure you have the legal right to work there."
    },
    {
      question: "How can a visa consultancy firm assist me with job visas?",
      answer: "A visa consultancy firm can provide expert guidance, assistance, and support throughout the job visa application process, helping you navigate complex job requirements."
    },
    {
      question: "What services does a visa consultancy firm offer for job visas?",
      answer: "Job visa services may include assessing your eligibility, preparing and reviewing application documents, offering advice on visa options, providing updates on visa regulations, and guiding you through the entire visa application process."
    },
    {
      question: "Can a visa consultancy firm guarantee a job visa?",
      answer: "While a visa consultancy firm cannot guarantee the approval of your job visa, it can significantly improve your chances by ensuring your application is accurate, complete, and meets the requirements of the immigration authorities."
    },
    {
      question: "How long does it take to obtain a job visa?",
      answer: "The processing time for job visas varies depending on the country and the specific visa category. It can range from a few weeks to several months."
    },
    {
      question: "Can I apply for a job visa on my own?",
      answer: "Yes, you can apply for a job visa on your own. However, working with a visa consultancy firm can simplify the process, save you time, and increase your chances of success."
    },
    {
      question: "Can a visa consultancy firm assist with job placement?",
      answer: "While the primary focus of a visa consultancy firm is the visa application process, some firms may offer job placement services or have partnerships with recruitment agencies to help you find employment opportunities."
    },
    {
      question: "What documents are typically required for a job visa application?",
      answer: "The required documents vary depending on the country and visa type but may include a valid passport, educational certificates, employment contracts, proof of financial stability, and medical certificates."
    },
    {
      question: "How much does it cost to use the services of a visa consultancy firm?",
      answer: "The cost of visa consultancy services can vary depending on the complexity of your file, the destination country, and the services provided. It is best to contact the consultancy firm directly for specific pricing information."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-none backdrop-blur-sm">
              Trusted Visa Consultancy
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Unlock Your Career Abroad: Job Visa Consultancy Experts!
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 leading-relaxed">
              Your trusted partner in navigating the complex world of job visas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold">
                <Phone className="h-5 w-5 mr-2" />
                Schedule Consultation
              </Button>
              <Button size="lg" variant="outline" 
              // className="border-white text-white hover:bg-white/10"
              className="border-white text-white bg-gray-600 hover:bg-white/10 text-lg cursor-pointer"
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                Live Chat
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                  Welcome to CF International
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  We are a leading consultancy firm based in Feni Bangladesh, dedicated to providing expert guidance 
                  and personalized solutions to individuals seeking employment opportunities abroad. With our in-depth 
                  knowledge, extensive network, and years of experience, we are here to help you achieve your dreams 
                  of working in a foreign country.
                </p>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  At CF International, we understand that the process of obtaining a job visa in Europe can be 
                  overwhelming and time-consuming. That's why our team of highly skilled professionals is here to 
                  simplify the process for you.
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>Based in Feni, Bangladesh</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    <span>#1 IELTS Institute in Feni</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <Card className="border-2 border-blue-200 shadow-xl">
                  {/* <CardHeader className="bg-blue-50 border-b border-blue-100"> */}
                  <CardHeader className="border-b border-blue-100">
                    <CardTitle className="flex items-center gap-2 text-blue-900">
                      <Globe className="h-6 w-6" />
                      Why Choose CF International?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Comprehensive Job Visa Services
            </h2>
            <p className="text-lg text-gray-600">
              Tailored services to meet your unique needs and requirements for European job visas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 border-2 border-gray-100 hover:border-blue-200">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                  Our Proven Process
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Initial Assessment</h4>
                      <p className="text-gray-600">
                        We begin by conducting a comprehensive assessment of your qualifications, skills, and aspirations 
                        to determine the most suitable job visa options.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Application Guidance</h4>
                      <p className="text-gray-600">
                        Our team guides you through the entire application process, assisting with document preparation, 
                        form filling, and meeting specific country requirements.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Interview Preparation</h4>
                      <p className="text-gray-600">
                        We offer personalized guidance for interviews, language proficiency tests, and other assessments 
                        to enhance your chances of success.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold text-sm">4</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Continuous Support</h4>
                      <p className="text-gray-600">
                        We provide regular updates on your application progress and our dedicated support team is always 
                        available to address your concerns.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <Card className="border-2 border-green-200 shadow-lg">
                <CardHeader className="bg-green-50 border-b border-green-100">
                  <CardTitle className="flex items-center gap-2 text-green-900">
                    <Shield className="h-6 w-6" />
                    What Sets Us Apart
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Star className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Commitment to Integrity</h4>
                        <p className="text-gray-600 text-sm mt-1">
                          We maintain the highest standards of ethics and confidentiality
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Users className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Client Success Focus</h4>
                        <p className="text-gray-600 text-sm mt-1">
                          Our success is measured by the success of our clients
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <GraduationCap className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Dual Expertise</h4>
                        <p className="text-gray-600 text-sm mt-1">
                          #1 English Language Teaching Institute in Feni (IELTS)
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Building className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Professional Network</h4>
                        <p className="text-gray-600 text-sm mt-1">
                          Extensive connections and up-to-date immigration knowledge
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Take Your First Step Towards Your Dream Job Abroad
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Partner with CF International today and let us guide you toward a brighter future in Europe. 
              Together, we will turn your aspirations into reality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold">
                <Calendar className="h-5 w-5 mr-2" />
                Schedule Consultation
              </Button>
              <Button size="lg" variant="outline" 
              // className="border-white text-white hover:bg-white/10"
              className="border-white text-white bg-gray-600 hover:bg-white/10 text-lg cursor-pointer"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call Now: +880 XXXX-XXXXXX
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="py-12 bg-amber-50 border-y border-amber-200">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-amber-200 bg-amber-25">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-900">
                  <Shield className="h-5 w-5" />
                  Important Disclaimer
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-amber-800 leading-relaxed">
                  CF International is a job and student visa consultancy firm and the #1 English Language Teaching 
                  Institute in Feni (IELTS) and is not a government agency. We provide expert guidance and assistance 
                  in the job visa process but do not guarantee the issuance of visas. The final decision regarding 
                  visa approval rests solely with the respective immigration authorities of that destination country.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-gray-600">
                Get answers to common questions about job visas and our services
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-white border-2 border-gray-200 rounded-lg px-6 hover:border-blue-200 transition-colors">
                  <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-blue-600 py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 pb-4 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {/* Contact CTA */}
            <div className="text-center mt-12">
              <p className="text-gray-600 mb-6">
                Still have questions? Our visa experts are here to help you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Mail className="h-4 w-4 mr-2" />
                  Email Us
                </Button>
                <Button variant="outline">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  WhatsApp Chat
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}