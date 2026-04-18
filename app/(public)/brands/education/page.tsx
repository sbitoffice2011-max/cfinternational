import HeroSection from "@/components/brands/education/HeroSection";
import RoleSelection from "@/components/brands/education/RoleSelection";
import { FeaturesSection } from "@/components/brands/education/FeaturesSection";
import { TestimonialsSection } from "@/components/brands/education/Testimonial";
import Marquee from "@/components/brands/education/Marquee";
import { Card, CardContent } from "@/components/ui/card";
import {
  Badge,
  BookOpen,
  Clock,
  Globe,
  GraduationCap,
  Link,
  Star,
  Target,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { courseData } from "@/data/course-data";
import CoursesSection from "@/components/brands/education/CoursesSection";


export default function Home() {
  return (
    <div>
      <HeroSection />
      {/* <RoleSelection /> */}
      <CoursesSection />
      {/* <FeaturesSection /> */}
      <TestimonialsSection />
      <Marquee />
    </div>
  );
}

