import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Phone,
  BookOpen,
  Globe,
  ArrowRight,
  Award
} from "lucide-react";

export const metadata = {
  title: "Frequently Asked Questions – CF International",
  description: "CF International - Find answers to your student visa questions and explore our expert advice for hassle-free studying abroad. Get started today",
};

export default function FAQPage() {
  const ieltsFAQs = [
    {
      question: "What is an IELTS training center?",
      answer: "An IELTS training center is an educational institution that specializes in providing coaching and guidance to individuals who are preparing to take the International English Language Testing System (IELTS) exam."
    },
    {
      question: "Why should I consider joining an IELTS training center?",
      answer: "Joining an IELTS training center can offer several benefits, including access to experienced instructors, comprehensive study materials, mock tests, and personalized feedback, all of which can significantly improve your chances of achieving a high score in the IELTS exam."
    },
    {
      question: "How can an IELTS training center help me improve my English language skills?",
      answer: "IELTS training centers employ skilled instructors who can assess your current English language proficiency and provide targeted instruction to improve your skills in areas such as reading, writing, speaking, and listening. They offer various teaching methods and resources tailored to your specific needs."
    },
    {
      question: "What resources are typically available at an IELTS training center?",
      answer: "IELTS training centers typically provide a wide range of resources, including study materials, practice tests, audio recordings, sample answers, and online platforms. These resources help you familiarize yourself with the exam format, enhance your vocabulary, and develop effective test-taking strategies."
    },
    {
      question: "Are all IELTS training centers the same?",
      answer: "No, not all IELTS training centers are the same. They may differ in terms of teaching methodologies, course durations, class sizes, instructors' qualifications, and additional support services. It's important to research and choose a reputable center that aligns with your learning style and requirements."
    },
    {
      question: "How long does IELTS training typically take?",
      answer: "The duration of IELTS training can vary depending on your starting proficiency level, your target score, and the intensity of the program. Generally, training courses range from a few weeks to several months, with options for both full-time and part-time study."
    },
    {
      question: "Can an IELTS training center help me with exam registration?",
      answer: "Yes, most IELTS training centers can assist you with the exam registration process. They can provide guidance on selecting the appropriate test date, location, and module (Academic or General Training). Some centers may even handle the registration on your behalf."
    },
    {
      question: "Do I have to attend physical classes at an IELTS training center, or are there online options?",
      answer: "Many IELTS training centers offer both physical and online classes to cater to the needs and preferences of learners. Online classes provide flexibility, allowing you to access the training from anywhere, while physical classes provide a more traditional classroom experience."
    },
    {
      question: "How much does IELTS training at a center usually cost?",
      answer: "The cost of IELTS training varies depending on factors such as the location, duration of the course, teaching quality, and additional resources provided. It's advisable to research different centers and compare prices to find one that fits your budget."
    },
    {
      question: "Can I expect guaranteed success in the IELTS exam by attending an IELTS training center?",
      answer: "While attending an IELTS training center can significantly enhance your chances of success, it's important to note that success in the exam ultimately depends on your effort, dedication, and individual abilities. Training centers provide the necessary guidance and support, but success is ultimately determined by your own commitment and hard work."
    }
  ];

  const visaFAQs = [
    {
      question: "What is a student visa?",
      answer: "A student visa is a document issued by a country's immigration authorities that allows individuals to study in that country for a specific period of time."
    },
    {
      question: "How do I apply for a student visa?",
      answer: "The application process varies depending on the country you plan to study in. Our consultancy firm will guide you through the process and help you with the necessary documentation."
    },
    {
      question: "What are the requirements for obtaining a student visa?",
      answer: "The requirements differ from country to country but generally include proof of acceptance into a recognized educational institution, proof of financial ability to support yourself, and a valid passport."
    },
    {
      question: "Can the consultancy firm help me choose the right course and university for my student visa application?",
      answer: "Yes, our consultancy firm has experienced counselors who can assist you in selecting the appropriate course and university based on your interests, qualifications, and career goals."
    },
    {
      question: "What is the processing time for a student visa application?",
      answer: "Processing times vary depending on the country and the specific circumstances of your application. Our firm will provide you with an estimate based on previous cases."
    },
    {
      question: "Can the consultancy firm assist with the visa interview preparation?",
      answer: "Absolutely. We offer comprehensive visa interview preparation services that include mock interviews and guidance on how to confidently answer interview questions."
    },
    {
      question: "Is there an age limit for applying for a student visa?",
      answer: "Age limits may vary depending on the country's immigration regulations, but generally, there is no strict age limit for applying for a student visa."
    },
    {
      question: "Can I work while studying on a student visa?",
      answer: "Many countries allow students to work part-time while studying on a student visa. Our consultancy firm will provide information on the specific work restrictions and opportunities in your chosen country."
    },
    {
      question: "What are the financial requirements for a student visa application?",
      answer: "Financial requirements differ from country to country. Generally, you need to demonstrate that you have sufficient funds to cover your tuition fees, living expenses, and other associated costs."
    },
    {
      question: "Can the consultancy firm help me find scholarships or financial aid options?",
      answer: "Yes, we can assist you in exploring scholarship and financial aid options available for international students, and also help you to find potential sources of funding."
    },
    {
      question: "Do I need to provide proof of English language proficiency for a student visa?",
      answer: "English language proficiency is typically required for studying in English-speaking countries. You may need to provide test scores from exams such as IELTS or TOEFL to demonstrate your language proficiency."
    },
    {
      question: "How long can I stay in the country on a student visa?",
      answer: "The duration of your stay depends on the duration of your course. Most student visas are granted for the duration of the program and may allow for a grace period after completion."
    },
    {
      question: "Can I bring my dependents (spouse or children) on a student visa?",
      answer: "Some countries allow dependents to accompany students on a student visa. Our consultancy firm can provide guidance on the eligibility and application process for dependents."
    },
    {
      question: "Can the consultancy firm assist with the visa extension process?",
      answer: "Yes, we can help you with the visa extension process, ensuring that you have the necessary documentation and meet the requirements for extending your student visa."
    },
    {
      question: "What happens if my student visa application is rejected?",
      answer: "If your application is rejected, we will review the reasons for rejection and advise you on the available options, which may include reapplying or considering alternative study destinations."
    },
    {
      question: "Can I change my course or university after obtaining a student visa?",
      answer: "In many cases, it is possible to change your course or university after obtaining a student visa. However, you may need to inform the immigration authorities and comply with any regulations or procedures."
    },
    {
      question: "Are there any restrictions on the types of courses I can study on a student visa?",
      answer: "Some countries have restrictions on certain types of courses or institutions. Our consultancy firm will provide guidance on the available courses and institutions based on your preferences."
    },
    {
      question: "Can I travel outside the country while on a student visa?",
      answer: "Yes, you can generally travel outside the country while on a student visa, but you must ensure that your visa remains valid and meet any requirements for re-entry."
    },
    {
      question: "Will the consultancy firm help me with accommodation and living arrangements?",
      answer: "Yes, we can assist you in finding suitable accommodation options and provide guidance on living arrangements in your chosen country."
    },
    {
      question: "How much does the consultancy firm charge for its services?",
      answer: "Our consultancy firm's fees vary depending on the services provided. We will provide you with a transparent breakdown of our charges during our initial consultation."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-none">
            Frequently Asked Questions
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 max-w-4xl mx-auto">
            Know Everything You Wanted to Know About IELTS, Student Visa, and Job Visa!
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            In this page, we will explore into the essential aspects of the International English Language Testing System (IELTS), student visas, and job visas. Whether you are aspiring to study abroad, seeking employment opportunities overseas or simply want to enhance your knowledge, this information will prove valuable.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        {/* FAQ Content */}
        <div className="mx-auto max-w-xl lg:max-w-4xl space-y-12">
          {/* IELTS Section */}
          <Card>
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100/50 border-b">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl text-gray-900">About IELTS</CardTitle>
                  <p className="text-gray-600 text-sm">
                    Everything you need to know about IELTS preparation and training centers
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <Accordion type="single" collapsible className="space-y-4">
                {ieltsFAQs.map((faq, index) => (
                  <AccordionItem key={index} value={`ielts-${index}`} className="border rounded-lg px-4">
                    <AccordionTrigger className="text-left font-semibold py-4 hover:no-underline">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-blue-600 text-sm font-bold">Q</span>
                        </div>
                        <span>{faq.question}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-green-600 text-sm font-bold">A</span>
                        </div>
                        <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Visa Section */}
          <Card>
            <CardHeader className="bg-gradient-to-r from-green-50 to-green-100/50 border-b">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-600 rounded-lg">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl text-gray-900">About Visa Processing</CardTitle>
                  <p className="text-gray-600 text-sm">
                    Comprehensive guide to student visa applications and requirements
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <Accordion type="single" collapsible className="space-y-4">
                {visaFAQs.map((faq, index) => (
                  <AccordionItem key={index} value={`visa-${index}`} className="border rounded-lg px-4">
                    <AccordionTrigger className="text-left font-semibold py-4 hover:no-underline">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-green-600 text-sm font-bold">Q</span>
                        </div>
                        <span>{faq.question}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-blue-600 text-sm font-bold">A</span>
                        </div>
                        <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
            <CardContent className="p-8 text-center">
              <Award className="h-12 w-12 mx-auto mb-4 text-yellow-300" />
              <h3 className="text-2xl font-bold mb-4">Ready to Start Your Journey?</h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Join thousands of successful students who have achieved their dreams with our guidance and support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  Book Free Consultation
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-blue-700">
                  <Phone className="h-4 w-4 mr-2" />
                  Contact Us
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}