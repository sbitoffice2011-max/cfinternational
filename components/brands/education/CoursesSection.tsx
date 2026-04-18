"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { courseData } from "@/data/course-data";
import CourseCard from "./CourseCard";


export default function CoursesSection() {
  const router = useRouter();
  const categories = Array.from(
    new Set(courseData.map((course) => course.category))
  );
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courseData.map((course) => (
            <CourseCard key={course.id} course={{ ...course }} />
          ))}
        </div>
      </div>
    </div>
  );
}
