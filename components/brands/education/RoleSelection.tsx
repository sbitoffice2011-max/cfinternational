'use client';

import { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  GraduationCap, 
  User, 
  Users, 
  BookOpen, 
  Target, 
  Clock, 
  Star,
  CheckCircle2,
  Search,
  ArrowRight,
  Bookmark,
  TrendingUp
} from 'lucide-react';

const ieltsRoles = [
  {
    id: "ielts-student",
    title: "IELTS Student",
    description: "I'm preparing for IELTS to study abroad or for immigration",
    icon: GraduationCap,
    features: [
      "Personalized study plans",
      "Practice tests with detailed feedback",
      "Live speaking practice sessions",
      "Progress tracking and band score prediction"
    ],
    targetScore: "6.0 - 9.0",
    preparationTime: "1-6 months",
    popular: true,
    color: "blue"
  },
  {
    id: "english-learner",
    title: "English Language Learner",
    description: "I want to improve my English skills, not necessarily for IELTS",
    icon: BookOpen,
    features: [
      "General English courses",
      "Vocabulary building",
      "Grammar lessons",
      "Conversation practice"
    ],
    targetScore: "N/A",
    preparationTime: "Flexible",
    popular: false,
    color: "green"
  },
  {
    id: "ielts-teacher",
    title: "IELTS Instructor",
    description: "I teach IELTS preparation courses and need resources",
    icon: Users,
    features: [
      "Teaching materials and lesson plans",
      "Student progress monitoring",
      "Classroom management tools",
      "Professional development resources"
    ],
    targetScore: "N/A",
    preparationTime: "N/A",
    popular: false,
    color: "purple"
  },
  {
    id: "study-abroad-consultant",
    title: "Study Abroad Consultant",
    description: "I help students with university admissions and IELTS preparation",
    icon: User,
    features: [
      "Student management system",
      "University admission guidance",
      "Progress reporting tools",
      "Client communication platform"
    ],
    targetScore: "N/A",
    preparationTime: "N/A",
    popular: false,
    color: "orange"
  }
];

const colorMap = {
  blue: "from-blue-500 to-blue-600",
  green: "from-green-500 to-green-600",
  purple: "from-purple-500 to-purple-600",
  orange: "from-orange-500 to-orange-600"
};

const featureIcons = {
  "Personalized study plans": Target,
  "Practice tests with detailed feedback": Star,
  "Live speaking practice sessions": Users,
  "Progress tracking and band score prediction": TrendingUp,
  "General English courses": BookOpen,
  "Vocabulary building": Bookmark,
  "Grammar lessons": BookOpen,
  "Conversation practice": Users,
  "Teaching materials and lesson plans": BookOpen,
  "Student progress monitoring": TrendingUp,
  "Classroom management tools": Users,
  "Professional development resources": GraduationCap,
  "Student management system": Users,
  "University admission guidance": GraduationCap,
  "Progress reporting tools": TrendingUp,
  "Client communication platform": Users
};

export default function RoleSelection() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRoles = ieltsRoles.filter(role =>
    role.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    role.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedRoleData = ieltsRoles.find(role => role.id === selectedRole);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Welcome to IELTSPrep</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Tell us about yourself to personalize your IELTS preparation experience
          </p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Search roles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-3 border-2 border-gray-200 focus:border-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Roles Selection */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredRoles.map((role) => {
                const IconComponent = role.icon;
                const isSelected = selectedRole === role.id;
                
                return (
                  <Card 
                    key={role.id}
                    className={`cursor-pointer transition-all duration-300 hover:shadow-lg border-2 ${
                      isSelected 
                        ? 'border-blue-500 shadow-lg transform scale-105' 
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                    onClick={() => setSelectedRole(role.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg bg-gradient-to-r ${colorMap[role.color as keyof typeof colorMap]}`}>
                            <IconComponent className="h-5 w-5 text-white" />
                          </div>
                          <h3 className="text-lg font-bold text-gray-900">{role.title}</h3>
                        </div>
                        <div className="flex items-center gap-2">
                          {role.popular && (
                            <Badge variant="default" className="bg-yellow-100 text-yellow-800">
                              <Star className="h-3 w-3 fill-yellow-400 mr-1" />
                              Popular
                            </Badge>
                          )}
                          {isSelected && (
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                          )}
                        </div>
                      </div>

                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {role.description}
                      </p>

                      {/* Role Metadata */}
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                        {role.targetScore !== "N/A" && (
                          <div className="flex items-center gap-1">
                            <Target className="h-4 w-4" />
                            <span>Target: Band {role.targetScore}</span>
                          </div>
                        )}
                        {role.preparationTime !== "N/A" && (
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{role.preparationTime}</span>
                          </div>
                        )}
                      </div>

                      {/* Features Preview */}
                      <div className="space-y-2">
                        {role.features.slice(0, 2).map((feature, index) => {
                          const FeatureIcon = featureIcons[feature as keyof typeof featureIcons];
                          return (
                            <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                              <FeatureIcon className="h-4 w-4 text-blue-500" />
                              <span>{feature}</span>
                            </div>
                          );
                        })}
                        {role.features.length > 2 && (
                          <div className="text-sm text-blue-600 font-medium">
                            +{role.features.length - 2} more features
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Empty State */}
            {filteredRoles.length === 0 && (
              <Card className="text-center py-12">
                <CardContent>
                  <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">No roles found</h3>
                  <p className="text-gray-500">Try adjusting your search terms</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Selection Details & Action */}
          <div className="space-y-6">
            {selectedRoleData ? (
              <Card className="sticky top-6 border-2 border-blue-200 bg-blue-50">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <selectedRoleData.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">You've selected:</h3>
                    <p className="text-blue-600 font-semibold">{selectedRoleData.title}</p>
                  </div>

                  {/* Full Features List */}
                  <div className="space-y-3 mb-6">
                    <h4 className="font-semibold text-gray-900">What you'll get:</h4>
                    {selectedRoleData.features.map((feature, index) => {
                      const FeatureIcon = featureIcons[feature as keyof typeof featureIcons];
                      return (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <CheckCircle2 className="h-3 w-3 text-green-600" />
                          </div>
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      );
                    })}
                  </div>

                  <Button className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg">
                    Continue as {selectedRoleData.title}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>

                  <Button variant="outline" className="w-full mt-3">
                    Choose Different Role
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="sticky top-6 border-2 border-gray-200">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Select Your Role
                  </h3>
                  <p className="text-gray-600">
                    Choose a role that best describes you to get started with personalized IELTS preparation.
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Quick Stats */}
            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">Why Choose IELTSPrep?</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Success Rate</span>
                    <span className="font-bold">95%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Average Score Improvement</span>
                    <span className="font-bold">+1.5 Band</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Expert Instructors</span>
                    <span className="font-bold">50+</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Not sure which role to choose?{' '}
            <Button variant="link" className="p-0 h-auto text-blue-600">
              Take our quick assessment
            </Button>
          </p>
        </div>
      </div>
    </div>
  );
}