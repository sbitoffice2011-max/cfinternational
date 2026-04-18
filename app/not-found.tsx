import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-sm border-2 border-blue-200 shadow-xl">
        <CardContent className="p-8 text-center">
          {/* Icon */}
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
          
          {/* Error Code */}
          <div className="text-6xl font-bold text-gray-900 mb-2">404</div>
          <div className="text-xl font-semibold text-gray-800 mb-4">
            Page Not Found
          </div>
          
          {/* Message */}
          <p className="text-gray-600 mb-6">
            The IELTS page you're looking for isn't available. Let's get you back to your preparation.
          </p>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
              <Link href="/">
                <Home className="h-4 w-4 mr-2" />
                Back to Home
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href="/courses">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Browse IELTS Courses
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}