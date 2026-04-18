"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Star, Award
} from "lucide-react";
import { testimonials } from "@/data/fakeData";



export function TestimonialsSection() {
  // const [currentTestimonial, setCurrentTestimonial] = useState(0);

 

  
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
          }`}
      />
    ));
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge
            variant="secondary"
            className="mb-4 bg-green-100 text-green-700 border-green-200"
          >
            Success Stories
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            From Our <span className="text-blue-600">IELTS Achievers</span>
          </h2>
          <p className="text-xl text-gray-600">
            Join thousands of students who have achieved their target band scores with our platform
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm border">
            <div className="text-3xl font-bold text-blue-600 mb-2">15,000+</div>
            <div className="text-sm text-gray-600">Students Enrolled</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm border">
            <div className="text-3xl font-bold text-green-600 mb-2">94%</div>
            <div className="text-sm text-gray-600">Success Rate</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm border">
            <div className="text-3xl font-bold text-purple-600 mb-2">7.5</div>
            <div className="text-sm text-gray-600">Average Band Score</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm border">
            <div className="text-3xl font-bold text-orange-600 mb-2">4.9/5</div>
            <div className="text-sm text-gray-600">Student Rating</div>
          </div>
        </div>

        {/* Main Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <Card key={testimonial.id} className="hover:shadow-lg transition-shadow duration-300 border-2 border-gray-100">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-12 w-12 border-2 border-white shadow">
                    <AvatarImage src={testimonial.avatar} />
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <div className="flex items-center gap-1">
                      {renderStars(testimonial.rating)}
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  "{testimonial.comment}"
                </p>

                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    Band {testimonial.bandScore}
                  </Badge>
                  <span className="text-xs text-gray-500">{testimonial.date}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <Award className="h-12 w-12 mx-auto mb-4 text-yellow-300" />
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Achieve Your IELTS Goals?
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Join thousands of successful students and start your journey to IELTS success today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 cursor-pointer">
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-blue-700 cursor-pointer">
              View Success Stories
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}