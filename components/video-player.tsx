// components/video-player.tsx
"use client";

import { useState } from "react";
import ReactPlayer from "react-player";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  RotateCcw,
  Captions,
  Settings,
  Download,
  Share2,
  ThumbsUp,
  Bookmark,
} from "lucide-react";

interface VideoPlayerProps {
  url: string;
  title?: string;
  description?: string;
  className?: string;
}

export function VideoPlayer({
  url,
  title = "IELTS Preparation Guide",
  description = "Learn essential strategies for IELTS success",
  className = "",
}: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [played, setPlayed] = useState(0);
  const [loaded, setLoaded] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showControls, setShowControls] = useState(true);

  const handlePlayPause = () => {
    setPlaying(!playing);
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    if (newVolume > 0) {
      setMuted(false);
    }
  };

  const handleToggleMuted = () => {
    setMuted(!muted);
  };

  const handleProgress = (state: any) => {
    setPlayed(state.played);
    setLoaded(state.loaded);
  };

  const handleSeek = (value: number) => {
    setPlayed(value);
  };

  const handleDuration = (duration: number) => {
    setDuration(duration);
  };

  const formatTime = (seconds: number) => {
    const date = new Date(seconds * 1000);
    const hh = date.getUTCHours();
    const mm = date.getUTCMinutes();
    const ss = date.getUTCSeconds().toString().padStart(2, "0");
    if (hh) {
      return `${hh}:${mm.toString().padStart(2, "0")}:${ss}`;
    }
    return `${mm}:${ss}`;
  };

  return (
    <Card
      className={`overflow-hidden border-2 border-gray-200 hover:border-blue-300 transition-colors duration-300 ${className}`}
    >
      <CardContent className="p-0">
        {/* Video Container */}
        <div
          className="relative bg-black rounded-t-lg"
          onMouseEnter={() => setShowControls(true)}
          onMouseLeave={() => setShowControls(false)}
        >
          {/* React Player */}
          <div className="aspect-video">
            <ReactPlayer
              url={url}
              width="100%"
              height="100%"
              playing={playing}
              volume={muted ? 0 : volume}
              playbackRate={playbackRate}
              progressInterval={100}
              onProgress={handleProgress}
              onDuration={handleDuration}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => console.error("Error playing video")}
              controls={false}
              style={{ borderRadius: "8px 8px 0 0" }}
            />
          </div>

          {/* Custom Controls Overlay */}
          {showControls && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex flex-col justify-between p-4">
              {/* Top Controls */}
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-lg mb-1">
                    {title}
                  </h3>
                  <p className="text-gray-300 text-sm">{description}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20"
                  >
                    <Settings className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20"
                  >
                    <Maximize className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Center Play Button */}
              <div className="flex justify-center items-center">
                <Button
                  onClick={handlePlayPause}
                  size="icon"
                  className="h-16 w-16 bg-white/20 hover:bg-white/30 text-white rounded-full backdrop-blur-sm"
                >
                  {playing ? (
                    <Pause className="h-8 w-8" />
                  ) : (
                    <Play className="h-8 w-8 ml-1" />
                  )}
                </Button>
              </div>

              {/* Bottom Controls */}
              <div className="space-y-3">
                {/* Progress Bar */}
                <div className="w-full">
                  <Progress
                    value={played * 100}
                    className="h-1.5 bg-white/30 cursor-pointer"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const percent = (e.clientX - rect.left) / rect.width;
                      handleSeek(percent);
                    }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {/* Play/Pause */}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handlePlayPause}
                      className="text-white hover:bg-white/20"
                    >
                      {playing ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                    </Button>

                    {/* Volume Control */}
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={handleToggleMuted}
                        className="text-white hover:bg-white/20"
                      >
                        {muted || volume === 0 ? (
                          <VolumeX className="h-4 w-4" />
                        ) : (
                          <Volume2 className="h-4 w-4" />
                        )}
                      </Button>
                      <div className="w-20">
                        <Progress
                          value={muted ? 0 : volume * 100}
                          className="h-1.5 bg-white/30 cursor-pointer"
                          onClick={(e) => {
                            const rect =
                              e.currentTarget.getBoundingClientRect();
                            const percent =
                              (e.clientX - rect.left) / rect.width;
                            handleVolumeChange(percent);
                          }}
                        />
                      </div>
                    </div>

                    {/* Time Display */}
                    <div className="text-white text-sm font-mono">
                      {formatTime(played * duration)} / {formatTime(duration)}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-white hover:bg-white/20"
                    >
                      <Captions className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-white hover:bg-white/20"
                    >
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Fallback Play Button when controls are hidden */}
          {!showControls && !playing && (
            <div className="absolute inset-0 flex items-center justify-center">
              <Button
                onClick={handlePlayPause}
                size="icon"
                className="h-16 w-16 bg-white/20 hover:bg-white/30 text-white rounded-full backdrop-blur-sm opacity-0 hover:opacity-100 transition-opacity"
              >
                <Play className="h-8 w-8 ml-1" />
              </Button>
            </div>
          )}
        </div>

        {/* Video Info and Actions */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 text-lg mb-1">
                IELTS Preparation: Complete Guide to Band 9
              </h3>
              <p className="text-gray-600 text-sm">
                Learn proven strategies for all four IELTS sections from
                certified experts
              </p>
            </div>
            <div className="flex gap-1 ml-4">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <ThumbsUp className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Bookmark className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Video Stats */}
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
            <span>IELTS Mastery</span>
            <span>•</span>
            <span>25K views</span>
            <span>•</span>
            <span>2 weeks ago</span>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="text-xs">
              <Download className="h-3 w-3 mr-1.5" />
              Download Materials
            </Button>
            <Button variant="outline" size="sm" className="text-xs">
              <RotateCcw className="h-3 w-3 mr-1.5" />
              Watch Again
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
