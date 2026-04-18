import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  Clock,
  Users,
  BookOpen,
  GraduationCap,
  Globe,
  Target,
} from "lucide-react";
import Link from "next/link";
import { Course } from "@/data/course-data";

const CourseCard = ({ course }: { course: Course }) => {
  return (
    <Card
      key={course.id}
      className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200 h-full flex flex-col"
    >
      <CardContent className="p-6 flex-1 flex flex-col">
        {/* Course Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center ${course.type === "ielts"
                ? "bg-blue-100"
                : course.type === "spoken-english"
                  ? "bg-green-100"
                  : course.type === "ict"
                    ? "bg-purple-100"
                    : course.type === "ielts-registration"
                      ? "bg-orange-100"
                      : "bg-red-100"
                }`}
            >
              {course.type === "ielts" && (
                <Target className="h-5 w-5 text-blue-600" />
              )}
              {course.type === "spoken-english" && (
                <Users className="h-5 w-5 text-green-600" />
              )}
              {course.type === "ict" && (
                <GraduationCap className="h-5 w-5 text-purple-600" />
              )}
              {course.type === "ielts-registration" && (
                <BookOpen className="h-5 w-5 text-orange-600" />
              )}
              {course.type === "ukvi-ielts" && (
                <Globe className="h-5 w-5 text-red-600" />
              )}
            </div>
            <div>
              <span className="text-sm font-semibold text-gray-700 block">
                {course.category}
              </span>
              <div className="flex items-center gap-1 mt-1">
                {course.popular && (
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                )}
              </div>
            </div>
          </div>
          <Badge variant="secondary" className="bg-gray-100">
            {course.level}
          </Badge>
        </div>

        {/* Course Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight hover:text-blue-600 cursor-pointer transition-colors">
          {course.title}
        </h3>


        {/* Course Description Preview */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">
          {course.description.substring(0, 150)}...
        </p>

        {/* Course Features Preview */}
        <div className="space-y-2 mb-4">
          {course.features.slice(0, 2).map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-sm text-gray-600"
            >
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="line-clamp-1">{feature}</span>
            </div>
          ))}
          {course.features.length > 2 && (
            <div className="text-sm text-blue-600 font-medium">
              +{course.features.length - 2} more features
            </div>
          )}
        </div>

        {/* Course Metadata */}
        <div className="grid grid-cols-2 gap-3 mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-gray-400" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-gray-400" />
            <span>{course.level}</span>
          </div>
        </div>

        {/* Action Button */}
        <Button
          asChild
          className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-auto"
        >
          <Link href={``}>Enroll Now</Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export default CourseCard;
