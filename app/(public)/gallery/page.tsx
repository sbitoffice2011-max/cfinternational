// app/gallery/page.tsx
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Search,
  Grid,
  Share2,
  Heart,
  Trophy,
  Users,
  BookOpen,
  Award,
  Star,
  Image as ImageIcon,
  FileText,
} from "lucide-react";
import Image from "next/image";

// Mock gallery data
const galleryItems = [
  {
    id: 1,
    title: "Band 9 Writing Sample",
    type: "material",
    category: "writing",
    image:
      // "https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "/gallery/image1.jpg",
    description: "Perfect IELTS Writing Task 2 essay with examiner comments",
    tags: ["Writing", "Band 9", "Sample Answer"],
    stats: {
      downloads: 1247,
      likes: 892,
      views: 3560,
    },
    date: "2024-01-15",
    featured: true,
  },
  {
    id: 2,
    title: "Speaking Test Simulation",
    type: "video",
    category: "speaking",
    image: "/gallery/image2.jpg",
    description: "Full speaking test simulation with band 8.5 student",
    tags: ["Speaking", "Simulation", "Band 8.5"],
    stats: {
      downloads: 856,
      likes: 623,
      views: 2890,
    },
    date: "2024-01-12",
    featured: true,
  },
  {
    id: 3,
    title: "Student Success Story - Band 7.5",
    type: "success",
    category: "success",
    image: "/gallery/image3.jpg",
    description: "Maria improved from Band 5.5 to 7.5 in 3 months",
    tags: ["Success", "Band 7.5", "3 Months"],
    stats: {
      downloads: 342,
      likes: 456,
      views: 1780,
    },
    date: "2024-01-10",
  },
  {
    id: 4,
    title: "Live Class Recording",
    type: "video",
    category: "classroom",
    image: "/gallery/image1.jpg",
    description: "Expert IELTS instructor teaching reading strategies",
    tags: ["Live Class", "Reading", "Expert"],
    stats: {
      downloads: 723,
      likes: 534,
      views: 2340,
    },
    date: "2024-01-08",
  },
  {
    id: 5,
    title: "Vocabulary Flashcards",
    type: "material",
    category: "vocabulary",
    image:
      "https://scontent.fcgp3-1.fna.fbcdn.net/v/t39.30808-6/561658709_1496819711807061_4764769836569924263_n.jpg?stp=c200.0.1200.1200a_dst-jpg_s206x206_tt6&_nc_cat=103&ccb=1-7&_nc_sid=50ad20&_nc_ohc=KJntOFKz1qsQ7kNvwEzcrkN&_nc_oc=Adkm8AWaWYv8jZHNAERCc_IXTwpcN16JK8aN8NX9ZjWMPSbTnsPsj9LqNUhRmtlMjSA&_nc_zt=23&_nc_ht=scontent.fcgp3-1.fna&_nc_gid=ajbpslqZ--s71wSnDNSJ-Q&oh=00_Afh2QizHQO-E6-XISmatQnYfK1_2wImxclUHn4ypJU-VAA&oe=69233687",
    description: "Academic vocabulary set for Band 7+ candidates",
    tags: ["Vocabulary", "Flashcards", "Academic"],
    stats: {
      downloads: 1567,
      likes: 1023,
      views: 4120,
    },
    date: "2024-01-05",
    featured: true,
  },
  {
    id: 6,
    title: "Certificate of Achievement",
    type: "certificate",
    category: "certificates",
    image: "/gallery/image2.jpg",
    description: "Official IELTS preparation completion certificate",
    tags: ["Certificate", "Achievement", "Completion"],
    stats: {
      downloads: 289,
      likes: 367,
      views: 1560,
    },
    date: "2024-01-03",
  },
  {
    id: 7,
    title: "Listening Practice Audio",
    type: "material",
    category: "listening",
    image:
      "https://scontent.fcgp3-2.fna.fbcdn.net/v/t39.30808-6/557628737_1486147706207595_2201233287679049098_n.jpg?stp=c0.132.1200.1200a_dst-jpg_s206x206_tt6&_nc_cat=102&ccb=1-7&_nc_sid=50ad20&_nc_ohc=5G0k76FawD0Q7kNvwERC7dL&_nc_oc=AdkQFe_5A05hxSHEMkyMgxkCaauxIuuhHhkBLezVn-hMrRoA_2aEKfBI7S2Tlc17vdA&_nc_zt=23&_nc_ht=scontent.fcgp3-2.fna&_nc_gid=n6x4v_hCh5-1P5Ty9FsHkg&oh=00_Afgc9iuEPyS5-FLH_Rs-wXPthneFKcjLdMgH21S9iGWPXQ&oe=692336BE",
    description: "Authentic British accent listening exercises",
    tags: ["Listening", "Audio", "British Accent"],
    stats: {
      downloads: 934,
      likes: 678,
      views: 2980,
    },
    date: "2024-01-01",
  },
  {
    id: 8,
    title: "Study Group Session",
    type: "success",
    category: "classroom",
    image: "/gallery/image3.jpg",
    description: "Students practicing speaking in group sessions",
    tags: ["Study Group", "Speaking", "Collaboration"],
    stats: {
      downloads: 423,
      likes: 389,
      views: 1670,
    },
    date: "2023-12-28",
  },
  {
    id: 9,
    title: "IELTS Reading Practice",
    type: "material",
    category: "reading",
    image: "/gallery/image3.jpg",
    description: "Academic reading passages with comprehension questions",
    tags: ["Reading", "Academic", "Comprehension"],
    stats: {
      downloads: 1123,
      likes: 745,
      views: 3210,
    },
    date: "2023-12-25",
    featured: true,
  },
  {
    id: 10,
    title: "Grammar Masterclass",
    type: "video",
    category: "grammar",
    image: "/gallery/image3.jpg",
    description: "Advanced grammar structures for Band 8+ writing",
    tags: ["Grammar", "Advanced", "Writing"],
    stats: {
      downloads: 678,
      likes: 512,
      views: 2450,
    },
    date: "2023-12-20",
  },
  {
    id: 11,
    title: "Mock Test Results Analysis",
    type: "material",
    category: "analysis",
    image: "/gallery/image3.jpg",
    description: "Detailed performance analysis and improvement tips",
    tags: ["Analysis", "Results", "Improvement"],
    stats: {
      downloads: 890,
      likes: 623,
      views: 2780,
    },
    date: "2023-12-18",
  },
  {
    id: 12,
    title: "Study Abroad Guide",
    type: "material",
    category: "study-abroad",
    image: "/gallery/image3.jpg",
    description: "Complete guide to universities accepting IELTS scores",
    tags: ["Study Abroad", "Universities", "Guidance"],
    stats: {
      downloads: 1567,
      likes: 1023,
      views: 4120,
    },
    date: "2023-12-15",
    featured: true,
  },
];

const categories = [
  { id: "all", name: "All Resources", icon: Grid, count: galleryItems.length },
  {
    id: "success",
    name: "Success Stories",
    icon: Trophy,
    count: galleryItems.filter((item) => item.category === "success").length,
  },
  {
    id: "writing",
    name: "Writing Samples",
    icon: FileText,
    count: galleryItems.filter((item) => item.category === "writing").length,
  },
  {
    id: "speaking",
    name: "Speaking Tests",
    icon: Users,
    count: galleryItems.filter((item) => item.category === "speaking").length,
  },
  {
    id: "classroom",
    name: "Classroom",
    icon: BookOpen,
    count: galleryItems.filter((item) => item.category === "classroom").length,
  },
  {
    id: "certificates",
    name: "Certificates",
    icon: Award,
    count: galleryItems.filter((item) => item.category === "certificates")
      .length,
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [likedItems, setLikedItems] = useState<number[]>([]);

  const filteredItems = galleryItems.filter((item) => {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const toggleLike = (id: number) => {
    setLikedItems((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const getCategoryIcon = (categoryId: string) => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category?.icon || Grid;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <Badge
            variant="secondary"
            className="mb-4 bg-blue-100 text-blue-700 border-blue-200"
          >
            IELTS Resources
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            IELTS <span className="text-blue-600">Gallery</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our collection of study materials, success stories, and
            learning resources
          </p>
        </div>

        {/* Search and Filter Section */}
        <Card className="mb-8 border-2 border-blue-100">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 w-full lg:w-auto">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search resources..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full"
                />
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 mt-4">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <Button
                    key={category.id}
                    variant={
                      activeCategory === category.id ? "default" : "outline"
                    }
                    onClick={() => setActiveCategory(category.id)}
                    className={`flex items-center gap-2 ${
                      activeCategory === category.id
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-700 hover:bg-blue-50"
                    }`}
                  >
                    <IconComponent className="h-4 w-4" />
                    {category.name}
                    <Badge
                      variant="secondary"
                      className="ml-1 bg-blue-100 text-blue-700"
                    >
                      {category.count}
                    </Badge>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Gallery Grid */}
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "space-y-4"
          }
        >
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200 overflow-hidden py-0"
            >
              {/* Image/Video Thumbnail */}
              <div className="relative h-48 bg-gradient-to-br from-blue-100 to-purple-100 overflow-hidden">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />
                {/* Featured Badge */}
                {item.featured && (
                  <div className="absolute top-3 right-3 z-10">
                    <Badge
                      variant="secondary"
                      className="bg-yellow-100 text-yellow-700"
                    >
                      <Star className="h-3 w-3 mr-1 fill-yellow-400" />
                      Featured
                    </Badge>
                  </div>
                )}

                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                  {/* <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex gap-2">
                      <Button
                        size="icon"
                        variant="secondary"
                        className="h-8 w-8 bg-white/90"
                      >
                        <Heart className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="secondary"
                        className="h-8 w-8 bg-white/90"
                      >
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div> */}
                </div>

                {/* Action Buttons */}
                <div className="absolute top-12 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col gap-2">
                  <Button
                    size="icon"
                    variant="secondary"
                    className="h-8 w-8 bg-white/90 hover:bg-white"
                    onClick={() => toggleLike(item.id)}
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        likedItems.includes(item.id)
                          ? "fill-red-500 text-red-500"
                          : "text-gray-600"
                      }`}
                    />
                  </Button>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="h-8 w-8 bg-white/90 hover:bg-white"
                  >
                    <Share2 className="h-4 w-4 text-gray-600" />
                  </Button>
                </div>
              </div>

              <CardContent className="p-4">
                {/* Title and Description */}
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Heart className="h-3 w-3" />
                    <span>{item.stats.likes}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <ImageIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                No resources found
              </h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search or filters to find what you're looking
                for.
              </p>
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setActiveCategory("all");
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}

        {/* CTA Section */}
        <Card className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <CardContent className="p-8 text-center">
            <div className="max-w-2xl mx-auto">
              <Trophy className="h-12 w-12 mx-auto mb-4 text-yellow-300" />
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Add Your Success Story?
              </h3>
              <p className="text-blue-100 text-lg mb-6">
                Join thousands of successful IELTS students and share your
                journey to inspire others
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100"
                >
                  Share Your Story
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-blue-700"
                >
                  Browse More Resources
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
