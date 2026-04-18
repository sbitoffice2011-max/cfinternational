// app/it-training/page.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Laptop, 
  BookOpen, 
  Users, 
  Calendar, 
  DollarSign, 
  CheckCircle2,
  Target,
  Award,
  Clock,
  FileText,
  Image,
  BarChart3,
  Palette,
  Video,
  Zap,
  Star,
  GraduationCap,
  Lightbulb
} from "lucide-react";

export const metadata = {
  title: "CF International – IT Training Programs",
  description: "Unlock your full potential in the world of IT with our comprehensive training programs at CF International. Gain valuable skills and certifications.",
};

export default function ITTrainingPage() {
  const courses = [
    {
      title: "Microsoft Word",
      icon: FileText,
      description: "Master document creation and formatting",
      features: [
        "Introduction to Microsoft Word and its features",
        "Formatting and editing documents",
        "Working with headers, footers, and page numbers",
        "Inserting tables, images, and hyperlinks",
        "Mastering document collaboration and tracking changes",
        "Creating professional reports and documents"
      ]
    },
    {
      title: "Microsoft Excel",
      icon: BarChart3,
      description: "Become proficient in data analysis and management",
      features: [
        "Understanding Excel's interface and basic functions",
        "Managing worksheets and workbooks",
        "Formatting cells and applying formulas",
        "Analyzing data with charts and graphs",
        "Working with advanced functions and formulas",
        "Creating pivot tables and using data analysis tools"
      ]
    },
    {
      title: "Microsoft PowerPoint",
      icon: Video,
      description: "Create engaging and professional presentations",
      features: [
        "Introduction to PowerPoint and creating effective presentations",
        "Formatting slides with text, images, and multimedia elements",
        "Applying themes, layouts, and transitions",
        "Incorporating animations and slide timings",
        "Delivering engaging presentations with confidence",
        "Tips for designing visually appealing slides"
      ]
    },
    {
      title: "Adobe Illustrator",
      icon: Palette,
      description: "Master vector graphics and professional design",
      features: [
        "Getting started with Adobe Illustrator and its tools",
        "Understanding vector graphics and their applications",
        "Creating and manipulating shapes, paths, and objects",
        "Working with colors, gradients, and patterns",
        "Using layers and blending modes for enhanced designs",
        "Exporting and sharing Illustrator files"
      ]
    },
    {
      title: "Graphic Design Fundamentals",
      icon: Image,
      description: "Learn core design principles and visual communication",
      features: [
        "Principles of graphic design and visual communication",
        "Color theory, typography, and layout design",
        "Creating logos, branding materials, and marketing collateral",
        "Designing brochures, flyers, and posters",
        "Best practices for designing user-friendly interfaces",
        "Developing a design portfolio for personal or professional use"
      ]
    },
    {
      title: "Adobe Photoshop",
      icon: Zap,
      description: "Professional image editing and graphic design",
      features: [
        "Introduction to Adobe Photoshop and its versatile applications",
        "Understanding image resolution, file formats, and color modes",
        "Working with selection tools and layers for non-destructive editing",
        "Applying adjustments, filters, and effects to enhance images",
        "Retouching and restoring old or damaged photographs",
        "Designing graphics for web, print, and social media"
      ]
    }
  ];

  const courseDetails = {
    duration: "12 weeks",
    schedule: "Twice a week, 2 hours per session",
    format: "Blended (in-person lectures + online resources)",
    fees: "Contact for pricing",
    includes: [
      "Comprehensive course materials",
      "Access to practice exercises and projects",
      "Hands-on training with industry experts",
      "Certificate of completion",
      "Lifetime access to course updates"
    ]
  };

  const targetAudience = [
    {
      icon: Users,
      title: "Career Changers",
      description: "Individuals seeking to transition into IT roles"
    },
    {
      icon: GraduationCap,
      title: "Students & Professionals",
      description: "Enhance employability in digital-driven workforce"
    },
    {
      icon: Target,
      title: "Entrepreneurs",
      description: "Business owners creating marketing materials"
    },
    {
      icon: Lightbulb,
      title: "Creative Minds",
      description: "Anyone interested in graphic design and software"
    }
  ];

  const benefits = [
    "Gain proficiency in essential Microsoft applications",
    "Develop skills in graphic design and visual communication",
    "Improve productivity and efficiency in document creation",
    "Enhance data analysis and presentation skills",
    "Boost employability and career prospects",
    "Build a professional portfolio of work",
    "Receive industry-recognized certification"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-white/20 text-white border-none backdrop-blur-sm">
            Professional IT Training
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 max-w-4xl mx-auto leading-tight">
            Accelerate Your IT Career: Master In-Demand Skills with Our Cutting-Edge Training Programs!
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8 leading-relaxed">
            Unlock your full potential in the world of IT with our comprehensive training programs at CF International. 
            Gain valuable skills and certifications that set you apart.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold">
              <BookOpen className="h-5 w-5 mr-2" />
              Enroll Now
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
              <Calendar className="h-5 w-5 mr-2" />
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Welcome to Our Comprehensive IT Training Program
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Designed to enhance your skills in various Microsoft applications and graphic design software. 
              This program is specifically tailored to help you master industry-standard tools. Whether you 
              are a beginner or looking to expand your knowledge, this course will equip you with the necessary 
              skills to excel in today's digital landscape.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <Card className="text-center border-2 border-blue-100">
                <CardContent className="p-6">
                  <Laptop className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Industry-Standard Tools</h3>
                  <p className="text-gray-600">Learn the software used by professionals worldwide</p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 border-purple-100">
                <CardContent className="p-6">
                  <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Instructors</h3>
                  <p className="text-gray-600">Learn from industry professionals with real-world experience</p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 border-green-100">
                <CardContent className="p-6">
                  <Award className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Certification Ready</h3>
                  <p className="text-gray-600">Earn certificates that boost your career prospects</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              IT Training Program Courses
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive curriculum covering essential software and design principles
            </p>
          </div>

          <Tabs defaultValue="microsoft" className="max-w-6xl mx-auto">
            <TabsList className="grid grid-cols-3 mb-8">
              <TabsTrigger value="microsoft" className="text-sm md:text-base">
                Microsoft Office
              </TabsTrigger>
              <TabsTrigger value="design" className="text-sm md:text-base">
                Design & Creative
              </TabsTrigger>
              <TabsTrigger value="all" className="text-sm md:text-base">
                All Courses
              </TabsTrigger>
            </TabsList>

            <TabsContent value="microsoft">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.slice(0, 3).map((course, index) => {
                  const IconComponent = course.icon;
                  return (
                    <Card key={index} className="hover:shadow-lg transition-all duration-300 border-2 border-blue-100">
                      <CardHeader className="pb-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <IconComponent className="h-6 w-6 text-blue-600" />
                          </div>
                          <CardTitle className="text-xl">{course.title}</CardTitle>
                        </div>
                        <CardDescription>{course.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {course.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                              <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="design">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.slice(3).map((course, index) => {
                  const IconComponent = course.icon;
                  return (
                    <Card key={index} className="hover:shadow-lg transition-all duration-300 border-2 border-purple-100">
                      <CardHeader className="pb-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-2 bg-purple-100 rounded-lg">
                            <IconComponent className="h-6 w-6 text-purple-600" />
                          </div>
                          <CardTitle className="text-xl">{course.title}</CardTitle>
                        </div>
                        <CardDescription>{course.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {course.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                              <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="all">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course, index) => {
                  const IconComponent = course.icon;
                  const borderColor = index < 3 ? "border-blue-100" : "border-purple-100";
                  const bgColor = index < 3 ? "bg-blue-100" : "bg-purple-100";
                  const textColor = index < 3 ? "text-blue-600" : "text-purple-600";
                  
                  return (
                    <Card key={index} className={`hover:shadow-lg transition-all duration-300 border-2 ${borderColor}`}>
                      <CardHeader className="pb-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`p-2 ${bgColor} rounded-lg`}>
                            <IconComponent className={`h-6 w-6 ${textColor}`} />
                          </div>
                          <CardTitle className="text-xl">{course.title}</CardTitle>
                        </div>
                        <CardDescription>{course.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {course.features.slice(0, 4).map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                              <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                          {course.features.length > 4 && (
                            <li className="text-sm text-blue-600 font-medium">
                              +{course.features.length - 4} more topics
                            </li>
                          )}
                        </ul>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Course Details Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Course Information */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Course Details</h2>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
                  <Clock className="h-8 w-8 text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Duration</h3>
                    <p className="text-gray-600">{courseDetails.duration}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
                  <Calendar className="h-8 w-8 text-green-600" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Schedule</h3>
                    <p className="text-gray-600">{courseDetails.schedule}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-lg">
                  <Laptop className="h-8 w-8 text-purple-600" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Format</h3>
                    <p className="text-gray-600">{courseDetails.format}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-lg">
                  <DollarSign className="h-8 w-8 text-orange-600" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Fees</h3>
                    <p className="text-gray-600">{courseDetails.fees}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">What's Included</h3>
                <ul className="space-y-2">
                  {courseDetails.includes.map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-600">
                      <Star className="h-4 w-4 text-blue-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Target Audience */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Who Should Attend?</h2>
              
              <div className="space-y-6">
                {targetAudience.map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <Card key={index} className="border-2 border-gray-100 hover:border-blue-200 transition-colors">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-blue-100 rounded-lg">
                            <IconComponent className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 text-lg">{item.title}</h3>
                            <p className="text-gray-600">{item.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Benefits */}
              <div className="mt-12">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Course Benefits</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Unlock Your Creativity and Unleash Your Career Potential
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8 leading-relaxed">
            Join our IT Training Course Program and embark on a transformative learning journey. 
            Our experienced instructors will guide you through practical exercises and real-world 
            projects, ensuring you gain hands-on experience in using Microsoft applications and 
            graphic design software.
          </p>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto mb-8 font-semibold">
            Don't miss this opportunity to upskill and stand out in today's digital era. 
            Enroll now and take a step towards a successful future in your IT career.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8">
              <BookOpen className="h-5 w-5 mr-2" />
              Enroll Now
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
              Download Brochure
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-blue-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" />
              <span>Industry Expert Instructors</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" />
              <span>Hands-on Projects</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" />
              <span>Career Support</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}