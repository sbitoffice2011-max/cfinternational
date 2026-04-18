// app/feedback/page.tsx
"use client";

import { useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Star,
  PlayCircle,
  Target,
  Award,
  TrendingUp,
  MessageCircle,
  Video,
  User,
  Calendar,
  BookOpen,
  ThumbsUp,
  Share2,
  Flag,
  Camera,
  Mic,
  Headphones,
  PenTool,
  CheckCircle2,
  Quote,
  Heart,
  Download,
  Clock,
  Users,
  BarChart3,
  Crown,
  Zap,
  Eye,
  X,
  Pause,
  VolumeX,
  Volume2,
  Maximize,
} from "lucide-react";
import { successStories, textReviews, videoReviews } from "@/data/review";
import ReactPlayer from "react-player";

export default function FeedbackPage() {
  const [selectedVideo, setSelectedVideo] = useState<any>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [played, setPlayed] = useState(0);
  const playerRef = useRef<any>(null);

  const handleVideoSelect = (video: any) => {
    setSelectedVideo(video);
    setPlaying(true);
  };

  const handleCloseVideo = () => {
    setSelectedVideo(null);
    setPlaying(false);
    setPlayed(0);
  };

  const handleProgress = (state: any) => {
    setPlayed(state.played);
  };

  const handleSeek = (e: any) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    playerRef.current.seekTo(percent);
    setPlayed(percent);
  };

  const [activeTab, setActiveTab] = useState("text-reviews");
  const [newReview, setNewReview] = useState({
    name: "",
    bandScore: "",
    improvement: "",
    comment: "",
    rating: 5,
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle review submission
    console.log("New review:", newReview);
    setNewReview({
      name: "",
      bandScore: "",
      improvement: "",
      comment: "",
      rating: 5,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <Badge
            variant="secondary"
            className="mb-4 bg-green-100 text-green-700 border-green-200"
          >
            Success Stories
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Real IELTS <span className="text-blue-600">Success Stories</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how thousands of students achieved their target band scores
            with our proven IELTS preparation methods
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center p-6 border-2 border-blue-100">
            <CardContent className="p-0">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                15,000+
              </div>
              <div className="text-sm text-gray-600">Students Helped</div>
            </CardContent>
          </Card>
          <Card className="text-center p-6 border-2 border-green-100">
            <CardContent className="p-0">
              <div className="text-3xl font-bold text-green-600 mb-2">94%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </CardContent>
          </Card>
          <Card className="text-center p-6 border-2 border-purple-100">
            <CardContent className="p-0">
              <div className="text-3xl font-bold text-purple-600 mb-2">7.5</div>
              <div className="text-sm text-gray-600">Average Band Score</div>
            </CardContent>
          </Card>
          <Card className="text-center p-6 border-2 border-orange-100">
            <CardContent className="p-0">
              <div className="text-3xl font-bold text-orange-600 mb-2">1.2</div>
              <div className="text-sm text-gray-600">Avg. Improvement</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs Section */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-8"
        >
          <TabsList className="grid grid-cols-3 max-w-2xl mx-auto">
            <TabsTrigger
              value="text-reviews"
              className="flex items-center gap-2"
            >
              <MessageCircle className="h-4 w-4" />
              Text Reviews
            </TabsTrigger>
            <TabsTrigger
              value="video-reviews"
              className="flex items-center gap-2"
            >
              <Video className="h-4 w-4" />
              Video Reviews
            </TabsTrigger>
            <TabsTrigger
              value="success-stories"
              className="flex items-center gap-2"
            >
              <Award className="h-4 w-4" />
              Success Stories
            </TabsTrigger>
          </TabsList>

          {/* Text Reviews Tab */}
          <TabsContent value="text-reviews" className="space-y-8">
            {/* Add Review Form */}
            <Card className="border-2 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-blue-600" />
                  Share Your IELTS Experience
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">
                        Your Name
                      </label>
                      <Input
                        placeholder="Enter your name"
                        value={newReview.name}
                        onChange={(e) =>
                          setNewReview({ ...newReview, name: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">
                        Your Band Score
                      </label>
                      <Input
                        placeholder="e.g., 7.5"
                        value={newReview.bandScore}
                        onChange={(e) =>
                          setNewReview({
                            ...newReview,
                            bandScore: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Your Rating
                    </label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() =>
                            setNewReview({ ...newReview, rating: star })
                          }
                          className="text-2xl"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              star <= newReview.rating
                                ? "text-yellow-400 fill-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Your Experience
                    </label>
                    <Textarea
                      placeholder="Tell us about your IELTS journey and how our platform helped you..."
                      rows={4}
                      value={newReview.comment}
                      onChange={(e) =>
                        setNewReview({ ...newReview, comment: e.target.value })
                      }
                    />
                  </div>
                  <Button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Submit Review
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Reviews Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {textReviews.map((review) => (
                <Card
                  key={review.id}
                  className="hover:shadow-lg transition-shadow duration-300"
                >
                  <CardContent className="p-6">
                    {/* Review Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12 border-2 border-white shadow">
                          <AvatarImage src={review.avatar} />
                          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                            {review.student
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-gray-900">
                              {review.student}
                            </h4>
                            {review.verified && (
                              <Badge
                                variant="secondary"
                                className="bg-green-100 text-green-700 text-xs"
                              >
                                Verified
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            {renderStars(review.rating)}
                            <span className="text-sm text-gray-600 ml-2">
                              Band {review.bandScore}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500">
                          {review.date}
                        </div>
                        <Badge
                          variant="outline"
                          className="bg-blue-50 text-blue-700 mt-1"
                        >
                          +{review.improvement}
                        </Badge>
                      </div>
                    </div>

                    {/* Review Content */}
                    <div className="mb-4">
                      <p className="text-gray-700 leading-relaxed">
                        {review.comment}
                      </p>
                    </div>

                    {/* Course Info */}
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                      <span>{review.course}</span>
                      <span>{review.duration}</span>
                    </div>

                    {/* Skills Breakdown */}
                    {/* <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1">
                          <Headphones className="h-3 w-3" />
                          Listening
                        </span>
                        <span className="font-semibold">
                          {review.skills.listening}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-3 w-3" />
                          Reading
                        </span>
                        <span className="font-semibold">
                          {review.skills.reading}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1">
                          <PenTool className="h-3 w-3" />
                          Writing
                        </span>
                        <span className="font-semibold">
                          {review.skills.writing}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1">
                          <Mic className="h-3 w-3" />
                          Speaking
                        </span>
                        <span className="font-semibold">
                          {review.skills.speaking}
                        </span>
                      </div>
                    </div> */}

                    {/* Actions */}
                    {/* <div className="flex items-center justify-between pt-4 border-t">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-gray-600"
                      >
                        <ThumbsUp className="h-4 w-4 mr-2" />
                        Helpful ({review.helpful})
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-gray-600"
                      >
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div> */}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Video Reviews Tab */}
          <TabsContent value="video-reviews" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videoReviews.map((video) => (
                <Card
                  key={video.id}
                  className="group hover:shadow-xl transition-all duration-300 p-0"
                >
                  <CardContent className="p-0">
                    {/* Video Thumbnail */}
                    <div className="relative">
                      <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 rounded-t-lg relative overflow-hidden">
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          {/* <Button
                            size="icon"
                            className="h-12 w-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 border-0"
                          >
                            <PlayCircle className="h-6 w-6 text-white" />
                          </Button> */}
                          <ReactPlayer
                            src="https://youtu.be/rWjf7ce-BvU?si=dhhKafmB3uUtHW_e"
                            width="100%"
                            height="100%"
                            controls
                            // playing
                            // loop
                          />
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                          {video.duration}
                        </div>
                      </div>
                    </div>

                    {/* Video Info */}
                    <div className="p-4">
                      <div className="flex items-start gap-3 mb-3">
                        <Avatar className="h-10 w-10 flex-shrink-0">
                          <AvatarImage src={video.avatar} />
                          <AvatarFallback className="bg-gradient-to-br from-green-500 to-blue-600 text-white text-sm">
                            {video.student
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 text-sm leading-tight mb-1">
                            {video.title}
                          </h4>
                          <div className="flex items-center gap-2 text-xs text-gray-600">
                            <span>{video.student}</span>
                            <span>•</span>
                            <span>Band {video.bandScore}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {video.description}
                      </p>

                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {video.views}
                          </span>
                          <span className="flex items-center gap-1">
                            <ThumbsUp className="h-3 w-3" />
                            {video.likes}
                          </span>
                        </div>
                        <Badge
                          variant="secondary"
                          className="bg-blue-50 text-blue-700"
                        >
                          {video.course}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Success Stories Tab */}
          <TabsContent value="success-stories" className="space-y-8">
            <div className="grid grid-cols-1 gap-8">
              {successStories.map((story) => (
                <Card
                  key={story.id}
                  className="border-2 border-green-200 hover:shadow-lg transition-shadow duration-300"
                >
                  <CardContent className="p-6">
                    {/* Story Header */}
                    <div className="flex items-start gap-6 mb-6">
                      <Avatar className="h-20 w-20 border-4 border-white shadow-lg">
                        <AvatarImage src={story.avatar} />
                        <AvatarFallback className="bg-gradient-to-br from-green-500 to-blue-600 text-white text-2xl">
                          {story.student
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-1">
                              {story.student}
                            </h3>
                            <p className="text-gray-600">{story.background}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-3xl font-bold text-green-600 mb-1">
                              Band {story.afterScore}
                            </div>
                            <div className="text-sm text-gray-600">
                              From {story.beforeScore} • +{story.improvement}{" "}
                              improvement
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Target className="h-4 w-4" />
                            {story.target}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {story.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <BookOpen className="h-4 w-4" />
                            {story.course}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Success Story */}
                    <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 mb-6">
                      <div className="flex items-start gap-3">
                        <Quote className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                        <p className="text-gray-700 leading-relaxed italic">
                          {story.story}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Achievements */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <Award className="h-5 w-5 text-green-600" />
                          Achievements
                        </h4>
                        <ul className="space-y-2">
                          {story.achievements.map((achievement, index) => (
                            <li
                              key={index}
                              className="flex items-center gap-2 text-sm text-gray-700"
                            >
                              <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Study Tips */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <Zap className="h-5 w-5 text-blue-600" />
                          Study Tips
                        </h4>
                        <ul className="space-y-2">
                          {story.tips.map((tip, index) => (
                            <li
                              key={index}
                              className="flex items-center gap-2 text-sm text-gray-700"
                            >
                              <Crown className="h-4 w-4 text-blue-500 flex-shrink-0" />
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <Card className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <CardContent className="p-12 text-center">
            <div className="max-w-3xl mx-auto">
              <Award className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Write Your Success Story?
              </h3>
              <p className="text-blue-100 text-xl mb-8">
                Join thousands of successful IELTS students and start your
                journey to your target band score today
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100 font-semibold"
                >
                  Start Free Trial
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-blue-700"
                >
                  Book a Consultation
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
