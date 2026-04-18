"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Target,
  Star,
  Users,
  Award,
  Clock,
  PlayCircle,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

import { useRouter } from "next/navigation";

export default function HeroSection() {
  const [currentBandScore, setCurrentBandScore] = useState("5.0");
  const [targetBandScore, setTargetBandScore] = useState("7.0");
  const [testDate, setTestDate] = useState("");
  const [animatedScore, setAnimatedScore] = useState(0);

  const bandScores = [
    "4.0",
    "4.5",
    "5.0",
    "5.5",
    "6.0",
    "6.5",
    "7.0",
    "7.5",
    "8.0",
    "8.5",
    "9.0",
  ];

  const router = useRouter();

  useEffect(() => {
    // Animate the success score counter
    const timer = setTimeout(() => {
      setAnimatedScore(95);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { icon: Users, value: "50,000+", label: "Successful Students" },
    { icon: Star, value: "4.8/5", label: "Average Rating" },
    { icon: Award, value: "7.5+", label: "Average Band Score" },
    { icon: Clock, value: "95%", label: "Success Rate" },
  ];

  const features = [
    "Expert IELTS instructors",
    "Personalized study plans",
    "Real practice tests",
    "Live speaking sessions",
    "Band score guarantee",
    "24/7 support",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-10"></div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-40 right-20 w-32 h-32 bg-purple-500/10 rounded-full blur-xl"></div>
      <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-indigo-500/10 rounded-full blur-lg"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-8">
            {/* Badges */}
            <div className="flex flex-wrap gap-3">
              <Badge
                variant="secondary"
                className="bg-white/10 text-white border-0 backdrop-blur-sm"
              >
                <TrendingUp className="h-3 w-3 mr-1" />
                Most Trusted IELTS Platform
              </Badge>
              <Badge
                variant="secondary"
                className="bg-green-500/20 text-green-300 border-0"
              >
                <CheckCircle2 className="h-3 w-3 mr-1" />
                Band Score Guarantee
              </Badge>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Achieve Your Dream
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  {" "}
                  IELTS Score
                </span>
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed max-w-2xl">
                Join 50,000+ students who achieved their target band score with
                our expert-led preparation programs. Get personalized study
                plans, real practice tests, and live coaching.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => router.push("/ielts-prep/tests")}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-3 h-auto cursor-pointer"
              >
                Mock Test
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white bg-gray-600 hover:bg-white/10 text-lg px-8 py-3 h-auto cursor-pointer"
              >
                <PlayCircle className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Quick Assessment Card */}
            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
              <CardContent className="p-6">
                <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5 text-blue-400" />
                  Get Your Personalized Study Plan
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Select
                    value={currentBandScore}
                    onValueChange={setCurrentBandScore}
                  >
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue placeholder="Current Score" />
                    </SelectTrigger>
                    <SelectContent>
                      {bandScores.map((score) => (
                        <SelectItem key={score} value={score}>
                          Band {score}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select
                    value={targetBandScore}
                    onValueChange={setTargetBandScore}
                  >
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue placeholder="Target Score" />
                    </SelectTrigger>
                    <SelectContent>
                      {bandScores.map((score) => (
                        <SelectItem key={score} value={score}>
                          Band {score}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Input
                    type="date"
                    value={testDate}
                    onChange={(e) => setTestDate(e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/50"
                    placeholder="Test Date"
                  />
                </div>
                <Button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 cursor-pointer">
                  Generate Study Plan
                </Button>
              </CardContent>
            </Card>

            {/* Features Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-blue-100"
                >
                  <CheckCircle2 className="h-4 w-4 text-green-400 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content */}
          <div className="relative">
            {/* Main Card */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 shadow-2xl">
              <CardContent className="p-8">
                {/* Success Score */}
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
                    <Award className="h-5 w-5 text-yellow-400" />
                    <span className="text-white font-semibold">
                      Success Score:{" "}
                    </span>
                    <span className="text-green-400 font-bold text-lg">
                      {animatedScore}%
                    </span>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-6 mb-8">
                  {stats.map((stat, index) => {
                    const IconComponent = stat.icon;
                    return (
                      <div key={index} className="text-center">
                        <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                          <IconComponent className="h-6 w-6 text-blue-400" />
                        </div>
                        <div className="text-2xl font-bold text-white">
                          {stat.value}
                        </div>
                        <div className="text-blue-200 text-sm">
                          {stat.label}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Student Success Story */}
                <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">S</span>
                    </div>
                    <div>
                      <div className="text-white font-semibold">Sarah Chen</div>
                      <div className="text-blue-200 text-sm">
                        Improved from 6.0 to 8.0
                      </div>
                    </div>
                    <div className="ml-auto bg-yellow-500/20 px-3 py-1 rounded-full">
                      <span className="text-yellow-400 font-bold">8.0</span>
                    </div>
                  </div>
                  <p className="text-blue-100 text-sm italic">
                    "The personalized study plan and expert feedback helped me
                    achieve my dream score for university admission!"
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl p-4 shadow-2xl">
              <div className="text-white text-center">
                <div className="text-2xl font-bold">7.5+</div>
                <div className="text-xs">Avg. Band Score</div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-4 shadow-2xl">
              <div className="text-white text-center">
                <div className="text-2xl font-bold">30-day</div>
                <div className="text-xs">Money Back</div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-20 text-center">
          <p className="text-blue-200 mb-6">
            Trusted by students from top universities worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-80">
            {[
              { name: "British Council", logo: "BC" },
              // { name: "IDP Education", logo: "IDP" },
              { name: "Cambridge", logo: "CAM" },
              { name: "University of Toronto", logo: "UoT" },
              { name: "University of Melbourne", logo: "UoM" },
            ].map((org, index) => (
              <div
                key={index}
                className="flex items-center gap-2 text-white/60"
              >
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <span className="font-bold text-xs">{org.logo}</span>
                </div>
                <span className="text-sm">{org.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
