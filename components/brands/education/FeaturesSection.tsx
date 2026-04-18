import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Target,
  BookOpen,
  Users,
  BarChart3,
  Clock,
  Award,
  CheckCircle2
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Band Score Focused",
    description: "Personalized preparation targeting your specific band score goals",
    highlights: ["Custom study plans", "Score prediction", "Progress tracking"]
  },
  {
    icon: BookOpen,
    title: "Comprehensive Materials",
    description: "Access to official IELTS practice tests and study resources",
    highlights: ["5000+ questions", "45 mock tests", "Video lessons"]
  },
  {
    icon: Users,
    title: "Expert Guidance",
    description: "Learn from certified IELTS examiners with proven success records",
    highlights: ["25+ trainers", "1-on-1 sessions", "Exam strategies"]
  },
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description: "Detailed performance insights and improvement recommendations",
    highlights: ["Skill analysis", "Weakness detection", "Study recommendations"]
  },
  {
    icon: Clock,
    title: "Flexible Learning",
    description: "Study at your own pace with 24/7 access to all materials",
    highlights: ["Self-paced", "Mobile friendly", "Lifetime access"]
  },
  {
    icon: Award,
    title: "Proven Results",
    description: "Join thousands of students who achieved their target scores",
    highlights: ["94% success rate", "7.5 avg band", "4.9/5 rating"]
  }
];

export function FeaturesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-700">
            Why We're Effective
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            IELTS Preparation That <span className="text-blue-600">Delivers Results</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our comprehensive approach combines expert instruction with cutting-edge technology 
            to maximize your IELTS band score potential
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-2 border-gray-100">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="h-6 w-6 text-blue-600" />
                  </div>
                  
                  <h3 className="font-semibold text-lg mb-2 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{feature.description}</p>
                  
                  <div className="space-y-2">
                    {feature.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{highlight}</span>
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
  );
}