// app/video-page.tsx
import { VideoPlayer } from "@/components/video-player";

export default function VideoPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <VideoPlayer
          url="https://youtu.be/3CP2qxHkxCk?si=wwWBrkF-e6eAtxYg"
          title="IELTS Speaking Test: Band 9 Strategies"
          description="Master the IELTS speaking test with expert tips and real exam examples"
        />

        {/* Related Content */}
        <div className="mt-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Related IELTS Videos
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Add related video thumbnails here */}
          </div>
        </div>
      </div>
    </div>
  );
}
