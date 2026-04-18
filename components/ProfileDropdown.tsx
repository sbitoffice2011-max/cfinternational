"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  User,
  Settings,
  CreditCard,
  BookOpen,
  BarChart3,
  Bookmark,
  Bell,
  HelpCircle,
  LogOut,
  Mail,
  Shield,
  Crown,
  Target,
  Award,
  Star,
  Calendar,
  FileText,
  Video,
  MessageCircle,
  Zap,
} from "lucide-react";

interface UserData {
  name: string;
  email: string;
  avatar?: string;
  bandScore?: number;
  targetScore?: number;
  membership: "free" | "premium" | "ultimate";
  studyStreak?: number;
}

interface ProfileDropdownProps {
  user: UserData | null;
}

export function ProfileDropdown({ user }: ProfileDropdownProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  // Mock user data - replace with actual user data from your auth system
  const mockUser: UserData = {
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    avatar: "/avatars/alex-johnson.jpg",
    bandScore: 6.5,
    targetScore: 7.5,
    membership: "premium",
    studyStreak: 12,
  };

  const currentUser = user || mockUser;

  const handleLogout = () => {
    // Implement logout logic here
    console.log("Logging out...");
    setIsOpen(false);
    router.push("/");
  };

  const getMembershipBadge = (membership: string) => {
    switch (membership) {
      case "premium":
        return { label: "Premium", color: "text-purple-600 bg-purple-100", icon: Crown };
      case "ultimate":
        return { label: "Ultimate", color: "text-yellow-600 bg-yellow-100", icon: Zap };
      default:
        return { label: "Free", color: "text-gray-600 bg-gray-100", icon: Star };
    }
  };

  const membershipBadge = getMembershipBadge(currentUser.membership);
  const MembershipIcon = membershipBadge.icon;

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="relative h-8 w-8 rounded-full border-2 border-transparent hover:border-blue-100 transition-all duration-200"
        >
          <Avatar className="h-8 w-8">
            <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-sm font-semibold">
              {currentUser.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-96 rounded-xl shadow-xl border border-gray-200"
        align="end"
        forceMount
      >
        {/* User Header Section */}
        <DropdownMenuLabel className="p-4">
          <div className="flex items-start gap-3">
            <Avatar className="h-12 w-12 border-2 border-blue-100">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold">
                {currentUser.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-gray-900 truncate">
                  {currentUser.name}
                </h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${membershipBadge.color} flex items-center gap-1`}>
                  <MembershipIcon className="h-3 w-3" />
                  {membershipBadge.label}
                </span>
              </div>
              <p className="text-sm text-gray-600 truncate mb-2">
                {currentUser.email}
              </p>

              {/* IELTS Progress */}
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <Target className="h-3 w-3 text-blue-600" />
                  <span className="font-medium">{currentUser.bandScore}</span>
                  <span className="text-gray-500">Current</span>
                </div>
                <div className="flex items-center gap-1">
                  <Award className="h-3 w-3 text-green-600" />
                  <span className="font-medium">{currentUser.targetScore}</span>
                  <span className="text-gray-500">Target</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3 text-orange-600" />
                  <span className="font-medium">{currentUser.studyStreak}</span>
                  <span className="text-gray-500">Days</span>
                </div>
              </div>
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        {/* Quick Actions */}
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href="/dashboard" className="cursor-pointer">
              <BarChart3 className="h-4 w-4 mr-3 text-blue-600" />
              <span>Dashboard</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/dashboard/my-courses" className="cursor-pointer">
              <BookOpen className="h-4 w-4 mr-3 text-green-600" />
              <span>My Courses</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/dashboard/practice-tests" className="cursor-pointer">
              <FileText className="h-4 w-4 mr-3 text-purple-600" />
              <span>Practice Tests</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        {/* Study Tools */}
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href="/dashboard/progress" className="cursor-pointer">
              <BarChart3 className="h-4 w-4 mr-3 text-indigo-600" />
              <span>Progress Tracking</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/dashboard/bookmarks" className="cursor-pointer">
              <Bookmark className="h-4 w-4 mr-3 text-yellow-600" />
              <span>Bookmarks</span>
              <span className="ml-auto text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                12
              </span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/live-lessons" className="cursor-pointer">
              <Video className="h-4 w-4 mr-3 text-red-600" />
              <span>Live Lessons</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        {/* Account Settings */}
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href="/dashboard/profile" className="cursor-pointer">
              <User className="h-4 w-4 mr-3 text-gray-600" />
              <span>Profile Settings</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/dashboard/settings" className="cursor-pointer">
              <Settings className="h-4 w-4 mr-3 text-gray-600" />
              <span>Account Settings</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/dashboard/billing" className="cursor-pointer">
              <CreditCard className="h-4 w-4 mr-3 text-gray-600" />
              <span>Billing & Subscription</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/dashboard/notifications" className="cursor-pointer">
              <Bell className="h-4 w-4 mr-3 text-gray-600" />
              <span>Notifications</span>
              <span className="ml-auto text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">
                3
              </span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        {/* Support */}
        {/* <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href="/help" className="cursor-pointer">
              <HelpCircle className="h-4 w-4 mr-3 text-gray-600" />
              <span>Help & Support</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/contact" className="cursor-pointer">
              <MessageCircle className="h-4 w-4 mr-3 text-gray-600" />
              <span>Contact Us</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/privacy" className="cursor-pointer">
              <Shield className="h-4 w-4 mr-3 text-gray-600" />
              <span>Privacy & Security</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup> */}

        <DropdownMenuSeparator />

        {/* Upgrade CTA for free users */}
        {currentUser.membership === "free" && (
          <>
            <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 mx-3 rounded-lg mb-2">
              <div className="flex items-center gap-2 mb-1">
                <Crown className="h-4 w-4 text-yellow-600" />
                <span className="text-sm font-semibold text-gray-900">
                  Upgrade to Premium
                </span>
              </div>
              <p className="text-xs text-gray-600 mb-2">
                Unlock all features and accelerate your IELTS success
              </p>
              <Button
                size="sm"
                className="w-full text-xs h-7 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                asChild
              >
                <Link href="/pricing" onClick={() => setIsOpen(false)}>
                  Upgrade Now
                </Link>
              </Button>
            </div>
            <DropdownMenuSeparator />
          </>
        )}

        {/* Logout */}
        <DropdownMenuItem
          className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4 mr-3" />
          <span>Log Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}