// app/privacy-policy/page.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Shield, 
  Mail, 
  MapPin, 
  Phone, 
  CheckCircle2,
  FileText,
  Users,
  Lock,
  Calendar,
  MessageCircle,
  ArrowLeft
} from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy – CF International",
  description: "CF International - Protecting your data is our priority. Read our privacy policy to understand how we safeguard your personal information. Trust us for visa assistance",
};

export default function PrivacyPolicy() {
  const lastUpdated = "20/06/2023";

  const policySections = [
    {
      icon: Users,
      title: "Information We Collect",
      content: [
        {
          subtitle: "Personal Information:",
          text: "We may collect personal information from you only when you voluntarily provide those to us. This includes information such as your name, contact details, date of birth, nationality, educational background, employment history, and other relevant details required to assess your eligibility for student and job visas."
        },
        {
          subtitle: "Non-Personal Information:",
          text: "In addition to personal information, we may also collect non-personal information, such as demographic data, IP addresses, device information, and website usage statistics. This information may be collected to analyze trends, improve our services and enhance your experience with our website."
        }
      ]
    },
    {
      icon: FileText,
      title: "How We Use Your Information",
      content: [
        {
          subtitle: "To Provide Services:",
          text: "We use your personal information to facilitate and provide our student and job visa consultancy services to our clients. This includes assessing your eligibility, submitting visa applications on your behalf, coordinating with relevant authorities, and providing ongoing support throughout the application process."
        },
        {
          subtitle: "Communication:",
          text: "We may use your personal information to communicate with you regarding your visa application, updates on job policies, and other relevant information related to our services. We may contact you via email, phone, or other communication channels you have provided."
        },
        {
          subtitle: "Improving Services:",
          text: "We may analyze non-personal information to understand user behavior, trends, and preferences. This helps us improve our services, tailor our offerings, and provide a better user experience."
        },
        {
          subtitle: "Legal Compliance:",
          text: "In certain cases, we may be required to use and disclose your personal information to comply with applicable laws, regulations, legal processes, or governmental requests."
        }
      ]
    },
    {
      icon: Users,
      title: "Information Sharing and Disclosure",
      content: [
        {
          subtitle: "Third-Party Service Providers:",
          text: "We may engage trusted third-party service providers to assist us in delivering our services effectively. These providers may have access to your personal information only to the extent necessary for them to perform their services on our behalf but they are obligated to maintain the confidentiality and security of your information."
        },
        {
          subtitle: "Legal Requirements:",
          text: "We may disclose your personal information, but only if required by law, or if we believe such action is necessary to protect our rights or comply with a judicial proceeding, court order, or any legal process served on our website."
        },
        {
          subtitle: "Consent:",
          text: "We will obtain your consent before sharing your personal information with any third party for purposes other than those outlined in this Privacy Policy."
        }
      ]
    },
    {
      icon: Lock,
      title: "Data Security",
      content: [
        {
          text: "We employ appropriate technical and organizational measures to ensure the security of your personal information. We use standard security practices to protect against unauthorized access, alteration, disclosure, or destruction of your information. However, no method of transmission over the Internet or electronic storage is completely secure, and we cannot guarantee you absolute security."
        }
      ]
    },
    {
      icon: Calendar,
      title: "Data Retention",
      content: [
        {
          text: "We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. We will securely delete or anonymize your information when it is no longer needed for these purposes."
        }
      ]
    },
    {
      icon: Shield,
      title: "Your Rights",
      content: [
        {
          subtitle: "Access and Rectification:",
          text: "You have the right to access and correct any inaccuracies in your personal information held by us. You can contact us using the details provided below to exercise this right."
        },
        {
          subtitle: "Withdrawal of Consent:",
          text: "You have the right to withdraw your consent to the processing of your personal information at any time. Please note that withdrawing consent may affect our ability to provide you with certain services."
        },
        {
          subtitle: "Marketing Communications:",
          text: "If you no longer wish to receive marketing communications from us, you can unsubscribe by following the instructions provided in the communication or by contacting us directly."
        }
      ]
    },
    {
      icon: FileText,
      title: "Changes to the Privacy Policy",
      content: [
        {
          text: "We may update this Privacy Policy from time to time to reflect changes in our practices or legal obligations. We encourage you to review this policy periodically. The revised policy will be effective upon posting on our website."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Button asChild variant="ghost" size="sm" className="mr-4">
              <Link href="/">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Link>
            </Button>
            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
              <Calendar className="h-3 w-3 mr-1" />
              Effective: {lastUpdated}
            </Badge>
          </div>
          
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Shield className="h-8 w-8 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            We Know How Privacy Policies Matter, So To Safeguard You Is Our Concern!
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            At CF International, we understand the importance of protecting your personal information and are committed to safeguarding your privacy.
          </p>
        </div>

        {/* Introduction Card */}
        <Card className="mb-8 border-2 border-blue-200 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-gray-700 leading-relaxed">
                  This Privacy Policy outlines how we collect, use, disclose, and protect your information when you engage with our services. 
                  By using our services, you consent to the practices described in this policy.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Policy Sections */}
        <div className="space-y-6">
          {policySections.map((section, index) => {
            const IconComponent = section.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <IconComponent className="h-5 w-5 text-blue-600" />
                    </div>
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {section.content.map((item, itemIndex) => (
                    <div key={itemIndex} className="space-y-2">
                      {item.subtitle && (
                        <h4 className="font-semibold text-gray-900 text-lg">
                          {item.subtitle}
                        </h4>
                      )}
                      <p className="text-gray-700 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Contact Information */}
        <Card className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-white text-2xl">
              <MessageCircle className="h-6 w-6" />
              Contact Us
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-blue-100">
              If you have any questions, concerns, or requests regarding this Privacy Policy or the handling of your personal information, please contact us.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <Mail className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <a 
                      href="mailto:patwary08shaalam@gmail.com" 
                      className="text-blue-100 hover:text-white transition-colors"
                    >
                      patwary08shaalam@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Phone</h4>
                    <div className="text-blue-100 space-y-1">
                      <div>+8801919141273</div>
                      <div>+8801819141273</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold">Address</h4>
                  <address className="text-blue-100 not-italic leading-relaxed">
                    C#12, Grand Huq Tower, 5th Floor Mizan Road
                  </address>
                </div>
              </div>
            </div>
            
            <div className="pt-4 border-t border-blue-500">
              <Button 
                variant="outline" 
                className="bg-white text-blue-600 hover:bg-gray-100 border-white"
                asChild
              >
                <a href="mailto:patwary08shaalam@gmail.com">
                  <Mail className="h-4 w-4 mr-2" />
                  Send Us an Email
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Final Note */}
        <Card className="mt-6 border-2 border-green-200">
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Shield className="h-6 w-6 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-900">Protecting Your Privacy</h3>
            </div>
            <p className="text-gray-700">
              Protecting your privacy is of utmost importance to us. This Privacy Policy aims to be transparent about our information practices and how we handle your personal data. By using our services, you acknowledge and agree to the collection, use, and disclosure of your information as described in this privacy policy.
            </p>
          </CardContent>
        </Card>

        {/* Last Updated */}
        <div className="text-center mt-8 text-sm text-gray-500">
          Last updated: {lastUpdated}
        </div>
      </div>
    </div>
  );
}