// First, install react-player
// npm install react-player

"use client";

import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TabsContent } from "@/components/ui/tabs";
import {
  PlayCircle,
  Eye,
  ThumbsUp,
  X,
  Volume2,
  VolumeX,
  Maximize,
  Pause,
} from "lucide-react";
import ReactPlayer from "react-player";

// Video reviews data with the provided YouTube URL
const videoReviews = [
  {
    id: 1,
    title: "From Band 6.0 to 7.5 in 2 Months",
    student: "Sarah Chen",
    avatar: "/students/sarah-chen.jpg",
    bandScore: 7.5,
    description:
      "Sarah shares how the writing feedback and speaking practice helped her achieve her target score for university admission.",
    views: "1.2K",
    likes: "245",
    duration: "3:45",
    course: "IELTS Academic",
    url: "https://youtu.be/rWjf7ce-BvU?si=dhhKafmB3uUtHW_e",
  },
  {
    id: 2,
    title: "Speaking Test Success Story",
    student: "Raj Patel",
    avatar: "/students/raj-patel.jpg",
    bandScore: 8.0,
    description:
      "How mock speaking tests with real examiners built my confidence and helped me score Band 8 in Speaking.",
    views: "2.1K",
    likes: "421",
    duration: "4:20",
    course: "IELTS General",
    url: "https://youtu.be/rWjf7ce-BvU?si=dhhKafmB3uUtHW_e",
  },
  {
    id: 3,
    title: "Writing Task 2 Breakthrough",
    student: "Emma Johnson",
    avatar: "/students/emma-johnson.jpg",
    bandScore: 7.5,
    description:
      "From struggling with writing structure to achieving Band 7.5 with personalized feedback and templates.",
    views: "1.8K",
    likes: "389",
    duration: "5:15",
    course: "IELTS Academic",
    url: "https://youtu.be/rWjf7ce-BvU?si=dhhKafmB3uUtHW_e",
  },
  {
    id: 4,
    title: "Listening Score Improvement",
    student: "Ahmed Hassan",
    avatar: "/students/ahmed-hassan.jpg",
    bandScore: 8.5,
    description:
      "How accent training and practice tests helped me improve from Band 6.5 to 8.5 in Listening.",
    views: "1.5K",
    likes: "312",
    duration: "3:30",
    course: "IELTS Academic",
    url: "https://youtu.be/rWjf7ce-BvU?si=dhhKafmB3uUtHW_e",
  },
  {
    id: 5,
    title: "Complete Preparation Journey",
    student: "Lisa Wang",
    avatar: "/students/lisa-wang.jpg",
    bandScore: 8.0,
    description:
      "My 3-month journey using all platform features to achieve overall Band 8.0 for scholarship.",
    views: "2.8K",
    likes: "567",
    duration: "6:10",
    course: "Complete Package",
    url: "https://youtu.be/rWjf7ce-BvU?si=dhhKafmB3uUtHW_e",
  },
  {
    id: 6,
    title: "Time Management Mastery",
    student: "David Kim",
    avatar: "/students/david-kim.jpg",
    bandScore: 7.5,
    description:
      "Learning to manage time effectively in reading and writing sections made all the difference.",
    views: "1.9K",
    likes: "401",
    duration: "4:45",
    course: "IELTS Academic",
    url: "https://youtu.be/rWjf7ce-BvU?si=dhhKafmB3uUtHW_e",
  },
];

export function VideoReviewsTab() {
  const [selectedVideo, setSelectedVideo] = useState < any > null;
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [played, setPlayed] = useState(0);
  const playerRef = useRef < any > null;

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

  return (
    <>
      <TabsContent value="video-reviews" className="space-y-8">
        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videoReviews.map((video) => (
            <Card
              key={video.id}
              className="group hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => handleVideoSelect(video)}
            >
              <CardContent className="p-0">
                {/* Video Thumbnail */}
                <div className="relative">
                  <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 rounded-t-lg relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Button
                        size="icon"
                        className="h-12 w-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 border-0 transition-transform group-hover:scale-110"
                      >
                        <PlayCircle className="h-6 w-6 text-white" />
                      </Button>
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

        {/* No Videos Message */}
        {videoReviews.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <PlayCircle className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No Video Reviews Yet
            </h3>
            <p className="text-gray-600">
              Be the first to share your IELTS success story!
            </p>
          </div>
        )}
      </TabsContent>

      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={selectedVideo.avatar} />
                  <AvatarFallback className="bg-gradient-to-br from-green-500 to-blue-600 text-white">
                    {selectedVideo.student
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {selectedVideo.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {selectedVideo.student} • Band {selectedVideo.bandScore}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCloseVideo}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Video Player */}
            <div className="relative bg-black">
              <ReactPlayer
                ref={playerRef}
                url={selectedVideo.url}
                width="100%"
                height="400px"
                playing={playing}
                muted={muted}
                onProgress={handleProgress}
                controls={false}
                config={{
                  youtube: {
                    playerVars: {
                      modestbranding: 1,
                      rel: 0,
                      showinfo: 0,
                    },
                  },
                }}
              />

              {/* Custom Controls Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                {/* Progress Bar */}
                <div
                  className="w-full h-2 bg-gray-600 rounded-full mb-4 cursor-pointer"
                  onClick={handleSeek}
                >
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all duration-100"
                    style={{ width: `${played * 100}%` }}
                  />
                </div>

                {/* Control Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setPlaying(!playing)}
                      className="h-8 w-8 text-white hover:bg-white/20"
                    >
                      {playing ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <PlayCircle className="h-4 w-4" />
                      )}
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setMuted(!muted)}
                      className="h-8 w-8 text-white hover:bg-white/20"
                    >
                      {muted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </Button>

                    <div className="text-white text-sm">
                      {Math.floor(played * parseInt(selectedVideo.duration))} /{" "}
                      {selectedVideo.duration}
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => playerRef.current?.requestFullscreen()}
                    className="h-8 w-8 text-white hover:bg-white/20"
                  >
                    <Maximize className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Video Description */}
            <div className="p-4 border-t border-gray-200">
              <p className="text-gray-700 mb-4">{selectedVideo.description}</p>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {selectedVideo.views} views
                </span>
                <span className="flex items-center gap-1">
                  <ThumbsUp className="h-4 w-4" />
                  {selectedVideo.likes} likes
                </span>
                <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                  {selectedVideo.course}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


// In your main component file
// import { VideoReviewsTab } from "./video-reviews-tab";

// // Then in your Tabs component, replace the existing Video Reviews tab with:
// <TabsTrigger value="video-reviews">Video Reviews</TabsTrigger>

// // And use the component:
// <VideoReviewsTab />