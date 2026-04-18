// app/news-events/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calendar,
  Clock,
  User,
  Eye,
  Share2,
  Bookmark,
  Search,
  Filter,
  ArrowRight,
  Video,
  Users,
  Award,
  GraduationCap,
  Globe,
  MessageCircle,
  PlayCircle,
  MapPin,
  Star,
  TrendingUp,
  BookOpen,
  Mail
} from "lucide-react";

export default function NewsEventsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  // Mock data for news and events
  const newsEventsData = {
    news: [
      {
        id: 1,
        title: "IELTS Test Format Updates for 2024 - What You Need to Know",
        excerpt: "Important changes to the IELTS test format starting April 2024. Learn how these updates affect your preparation strategy.",
        content: "The International English Language Testing System (IELTS) has announced several key updates to the test format effective April 2024. These changes are designed to make the test more relevant to modern communication needs while maintaining the high standards of assessment.",
        // image: "/news/ielts-updates-2024.jpg",
        image: "https://scontent.fcgp3-2.fna.fbcdn.net/v/t39.30808-6/566236665_1501710784651287_4051265552891013948_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=833d8c&_nc_ohc=FrLBZ9Ep9CQQ7kNvwEsNCvl&_nc_oc=AdmZ_ZDZ17yNVgRWcZJjbFxVID4nzv4maxBdOfkzwpsf1sBVMr0hGcvv1CwxUCY6cWU&_nc_zt=23&_nc_ht=scontent.fcgp3-2.fna&_nc_gid=PnsJAZhl5Sa1uxkcNnjReA&oh=00_AfjskRslgk9Ym3eXI1UMvS-xxAJ8gTrxrFKQeW_ObjD6aA&oe=692306D1",
        category: "test-updates",
        author: "Dr. Sarah Johnson",
        date: "2024-03-15",
        readTime: "5 min read",
        views: 1247,
        featured: true,
        tags: ["Test Updates", "2024", "Important"]
      },
      {
        id: 2,
        title: "Student Achieves Band 9 in Writing - Shares Success Strategy",
        excerpt: "Meet Maria Chen who scored a perfect 9 in IELTS Writing. Discover her unique preparation techniques and study schedule.",
        content: "Maria Chen, a 22-year-old engineering student from China, achieved the remarkable feat of scoring Band 9 in IELTS Writing. In this exclusive interview, she shares her daily routine, practice methods, and mindset that led to this exceptional achievement.",
        image: "/news/band9-success.jpg",
        category: "success-stories",
        author: "Emma Davis",
        date: "2024-03-12",
        readTime: "8 min read",
        views: 2893,
        featured: true,
        tags: ["Band 9", "Success Story", "Writing Tips"]
      },
      {
        id: 3,
        title: "New AI-Powered Speaking Practice Tool Launched",
        excerpt: "Our platform now features advanced AI technology for instant speaking test evaluation and personalized feedback.",
        content: "We're excited to announce the launch of our new AI-powered speaking practice tool. This innovative feature provides instant feedback on pronunciation, fluency, vocabulary, and grammar, helping students improve their speaking skills more efficiently.",
        image: "/news/ai-speaking-tool.jpg",
        category: "platform-updates",
        author: "Tech Team",
        date: "2024-03-10",
        readTime: "4 min read",
        views: 1562,
        featured: false,
        tags: ["AI Technology", "New Feature", "Speaking Practice"]
      },
      {
        id: 4,
        title: "Study Abroad Trends 2024: Most Popular Destinations for IELTS Test Takers",
        excerpt: "Analysis of study abroad preferences among IELTS candidates and emerging destination trends for international education.",
        content: "Our comprehensive analysis reveals shifting trends in study abroad preferences. While traditional destinations remain popular, new emerging countries are gaining traction among international students.",
        image: "/news/study-abroad-trends.jpg",
        category: "study-abroad",
        author: "International Team",
        date: "2024-03-08",
        readTime: "6 min read",
        views: 1987,
        featured: false,
        tags: ["Study Abroad", "Trends", "Universities"]
      }
    ],
    events: [
      {
        id: 1,
        title: "Free IELTS Masterclass: Writing Task 2 Strategies",
        excerpt: "Join our expert instructor for a comprehensive masterclass on mastering Writing Task 2 with band 9 techniques.",
        content: "This 2-hour masterclass will cover advanced strategies for IELTS Writing Task 2, including essay structure, vocabulary enhancement, and time management techniques used by high-scoring students.",
        image: "/events/writing-masterclass.jpg",
        category: "webinar",
        speaker: "Dr. Sarah Johnson",
        date: "2024-04-15",
        time: "14:00 - 16:00 GMT",
        type: "online",
        price: "Free",
        seats: 500,
        registered: 347,
        featured: true,
        tags: ["Writing", "Masterclass", "Free"]
      },
      {
        id: 2,
        title: "IELTS Speaking Practice Workshop - Live Mock Tests",
        excerpt: "Practice your speaking skills with real-time feedback from certified IELTS examiners in small group sessions.",
        content: "Participate in realistic speaking test simulations with immediate feedback from former IELTS examiners. Limited to 10 participants per session for personalized attention.",
        image: "/events/speaking-workshop.jpg",
        category: "workshop",
        speaker: "Michael Roberts",
        date: "2024-04-20",
        time: "10:00 - 13:00 GMT",
        type: "online",
        price: "$25",
        seats: 40,
        registered: 28,
        featured: true,
        tags: ["Speaking", "Workshop", "Mock Test"]
      },
      {
        id: 3,
        title: "Study Abroad Fair 2024 - Meet University Representatives",
        excerpt: "Connect directly with admission officers from top universities in UK, USA, Canada, Australia, and Europe.",
        content: "Our annual study abroad fair brings together representatives from 50+ international universities. Get your documents evaluated, learn about scholarships, and receive application guidance.",
        image: "/events/study-abroad-fair.jpg",
        category: "fair",
        speaker: "Multiple University Reps",
        date: "2024-05-05",
        time: "09:00 - 17:00 GMT",
        type: "in-person",
        location: "London Conference Center",
        price: "Free",
        seats: 300,
        registered: 189,
        featured: false,
        tags: ["Study Abroad", "University Fair", "Free Event"]
      },
      {
        id: 4,
        title: "IELTS Crash Course Weekend Intensive",
        excerpt: "Accelerate your preparation with our 2-day intensive crash course covering all four test sections.",
        content: "This intensive weekend course is designed for students with limited time. Cover essential strategies, practice with real test materials, and get personalized feedback from expert instructors.",
        image: "/events/crash-course.jpg",
        category: "course",
        speaker: "Expert Instructor Team",
        date: "2024-04-27",
        time: "09:00 - 17:00 GMT",
        type: "online",
        price: "$149",
        seats: 30,
        registered: 22,
        featured: false,
        tags: ["Crash Course", "Intensive", "Weekend"]
      }
    ]
  };

  const categories = [
    { id: "all", name: "All Categories" },
    { id: "test-updates", name: "Test Updates" },
    { id: "success-stories", name: "Success Stories" },
    { id: "platform-updates", name: "Platform Updates" },
    { id: "study-abroad", name: "Study Abroad" },
    { id: "tips-strategies", name: "Tips & Strategies" }
  ];

  const eventTypes = [
    { id: "all", name: "All Events" },
    { id: "webinar", name: "Webinars" },
    { id: "workshop", name: "Workshops" },
    { id: "fair", name: "Fairs" },
    { id: "course", name: "Courses" }
  ];

  const filteredNews = newsEventsData.news.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredEvents = newsEventsData.events.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredNews = newsEventsData.news.filter(item => item.featured);
  const featuredEvents = newsEventsData.events.filter(item => item.featured);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-700 border-blue-200">
            Latest Updates
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            News & <span className="text-blue-600">Events</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest IELTS test changes, success stories, platform updates, and upcoming events
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm border">
            <div className="text-3xl font-bold text-blue-600 mb-2">{newsEventsData.news.length}+</div>
            <div className="text-sm text-gray-600">News Articles</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm border">
            <div className="text-3xl font-bold text-green-600 mb-2">{newsEventsData.events.length}+</div>
            <div className="text-sm text-gray-600">Upcoming Events</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm border">
            <div className="text-3xl font-bold text-purple-600 mb-2">15K+</div>
            <div className="text-sm text-gray-600">Monthly Readers</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm border">
            <div className="text-3xl font-bold text-orange-600 mb-2">94%</div>
            <div className="text-sm text-gray-600">Satisfaction Rate</div>
          </div>
        </div>

        {/* Search and Filter Section */}
        <Card className="mb-8 border-2 border-blue-100">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              {/* Search */}
              <div className="lg:col-span-2 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search news and events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Category Filter */}
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger>
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Newsletter Signup Button */}
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Mail className="h-4 w-4 mr-2" />
                Subscribe to Newsletter
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tabs Section */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid grid-cols-3">
            <TabsTrigger value="all">All Updates</TabsTrigger>
            <TabsTrigger value="news">News Articles</TabsTrigger>
            <TabsTrigger value="events">Upcoming Events</TabsTrigger>
          </TabsList>

          {/* All Content Tab */}
          <TabsContent value="all" className="space-y-12">
            {/* Featured Section */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Star className="h-6 w-6 text-yellow-500" />
                Featured Updates
              </h2>
              
              {/* Featured News */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {featuredNews.map((item) => (
                  <Card key={item.id} className="group hover:shadow-xl transition-all duration-300 border-2 border-blue-200 pt-0">
                    <CardContent className="p-0">
                      <div className="relative">
                        <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-lg flex items-center justify-center">
                          <BookOpen className="h-12 w-12 text-white opacity-80" />
                        </div>
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-white text-blue-600 border-0">
                            {item.tags[0]}
                          </Badge>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {formatDate(item.date)}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {item.readTime}
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            {item.views}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 mb-4 line-clamp-2">
                          {item.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{item.author}</span>
                          </div>
                          <Button variant="ghost" size="sm" asChild>
                            <Link href={`/news-events/${item.id}`}>
                              Read More
                              <ArrowRight className="h-4 w-4 ml-2" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Featured Events */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {featuredEvents.map((event) => (
                  <Card key={event.id} className="group hover:shadow-xl transition-all duration-300 border-2 border-green-200 pt-0">
                    <CardContent className="p-0">
                      <div className="relative">
                        <div className="h-48 bg-gradient-to-r from-green-500 to-blue-600 rounded-t-lg flex items-center justify-center">
                          <Users className="h-12 w-12 text-white opacity-80" />
                        </div>
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-white text-green-600 border-0">
                            {event.type === 'online' ? 'Online' : 'In-Person'}
                          </Badge>
                        </div>
                        <div className="absolute top-4 right-4">
                          <Badge className={event.price === 'Free' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}>
                            {event.price}
                          </Badge>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {formatDate(event.date)}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {event.time}
                          </div>
                          {event.type === 'in-person' && (
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {event.location}
                            </div>
                          )}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                          {event.title}
                        </h3>
                        <p className="text-gray-600 mb-4 line-clamp-2">
                          {event.excerpt}
                        </p>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{event.speaker}</span>
                          </div>
                          <div className="text-sm text-gray-600">
                            {event.registered}/{event.seats} registered
                          </div>
                        </div>
                        <Button className="w-full bg-green-600 hover:bg-green-700">
                          Register Now
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recent Updates Grid */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Updates</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...filteredNews, ...filteredEvents]
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .slice(0, 6)
                  .map((item) => (
                    <Card key={item.id} className="hover:shadow-lg transition-shadow duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="outline" className="text-xs">
                            {'speaker' in item ? 'Event' : 'News'}
                          </Badge>
                          <span className="text-xs text-gray-500">
                            {formatDate(item.date)}
                          </span>
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                          {item.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <Button variant="ghost" size="sm" asChild>
                            <Link href={`/news-events/${item.id}`}>
                              Read More
                            </Link>
                          </Button>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Bookmark className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Share2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          </TabsContent>

          {/* News Only Tab */}
          <TabsContent value="news">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNews.map((item) => (
                <Card key={item.id} className="hover:shadow-lg transition-shadow duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline" className="text-xs">
                        {item.category.replace('-', ' ')}
                      </Badge>
                      <span className="text-xs text-gray-500">
                        {formatDate(item.date)}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                      {item.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {item.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {item.readTime}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {item.views}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="px-6 pb-6 pt-0">
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href={`/news-events/${item.id}`}>
                        Read Full Article
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Events Only Tab */}
          <TabsContent value="events">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event) => (
                <Card key={event.id} className="hover:shadow-lg transition-shadow duration-300 group border-2 border-transparent hover:border-green-200">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={
                        event.type === 'online' ? 'bg-blue-100 text-blue-700' : 
                        event.type === 'in-person' ? 'bg-green-100 text-green-700' : 
                        'bg-purple-100 text-purple-700'
                      }>
                        {event.type}
                      </Badge>
                      <Badge variant={event.price === 'Free' ? "default" : "secondary"}>
                        {event.price}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg group-hover:text-green-600 transition-colors line-clamp-2">
                      {event.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span>{event.time}</span>
                    </div>
                    {event.type === 'in-person' && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <User className="h-4 w-4" />
                      <span>{event.speaker}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{event.registered}/{event.seats} registered</span>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full"
                          style={{ width: `${(event.registered / event.seats) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full bg-green-600 hover:bg-green-700">
                      Register for Event
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Newsletter CTA */}
        <Card className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <CardContent className="p-8 text-center">
            <div className="max-w-2xl mx-auto">
              <Mail className="h-12 w-12 mx-auto mb-4 text-blue-200" />
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Stay Updated with IELTS News
              </h3>
              <p className="text-blue-100 text-lg mb-6">
                Get the latest test updates, preparation tips, and event notifications delivered to your inbox
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <Input 
                  placeholder="Enter your email" 
                //   className="bg-white/20 border-white/30 text-white placeholder-blue-200"
                  className="bg-white border-white/30 text-white/20 placeholder-blue-200"
                />
                <Button className="bg-white text-blue-600 hover:bg-gray-100 whitespace-nowrap">
                  Subscribe Now
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}