"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  FileText, 
  Users, 
  Video, 
  GraduationCap, 
  Star, 
  Globe, 
  MessageCircle, 
  Phone, 
  Mail, 
  MapPin, 
  Settings,
  Home,
  BarChart3,
  Target,
  Award,
  Clock,
  Calendar,
  Bookmark,
  Download,
  User,
  LogOut,
  ChevronRight,
  ChevronDown,
  Zap,
  Crown,
  Trophy,
  Brain,
  Languages,
  Mic,
  Headphones,
  PenTool,
  Bell,
  HelpCircle,
  CreditCard,
  Shield
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarItem {
  title: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  isActive?: boolean;
  items?: SidebarItem[];
}

export function DashboardSidebar() {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = (title: string) => {
    setExpandedItems(prev => 
      prev.includes(title) 
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const navigationItems: SidebarItem[] = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: Home,
      isActive: pathname === "/dashboard"
    },
    {
      title: "My Progress",
      href: "/dashboard/progress",
      icon: BarChart3,
      isActive: pathname === "/dashboard/progress",
      badge: "New"
    },
    {
      title: "Study Plan",
      href: "/dashboard/study-plan",
      icon: Target,
      isActive: pathname === "/dashboard/study-plan"
    },
    {
      title: "IELTS Preparation",
      href: "/dashboard/preparation",
      icon: GraduationCap,
      isActive: pathname.startsWith("/dashboard/preparation"),
      items: [
        {
          title: "Practice Tests",
          href: "/dashboard/preparation/tests",
          icon: FileText,
          isActive: pathname === "/dashboard/preparation/tests",
          badge: "12"
        },
        {
          title: "Writing Tasks",
          href: "/dashboard/preparation/writing",
          icon: PenTool,
          isActive: pathname === "/dashboard/preparation/writing",
          badge: "5"
        },
        {
          title: "Speaking Practice",
          href: "/dashboard/preparation/speaking",
          icon: Mic,
          isActive: pathname === "/dashboard/preparation/speaking"
        },
        {
          title: "Reading Exercises",
          href: "/dashboard/preparation/reading",
          icon: BookOpen,
          isActive: pathname === "/dashboard/preparation/reading"
        },
        {
          title: "Listening Tests",
          href: "/dashboard/preparation/listening",
          icon: Headphones,
          isActive: pathname === "/dashboard/preparation/listening"
        },
        {
          title: "Vocabulary Builder",
          href: "/dashboard/preparation/vocabulary",
          icon: Languages,
          isActive: pathname === "/dashboard/preparation/vocabulary",
          badge: "120"
        }
      ]
    },
    {
      title: "Live Lessons",
      href: "/dashboard/live-lessons",
      icon: Video,
      isActive: pathname.startsWith("/dashboard/live-lessons"),
      items: [
        {
          title: "Upcoming Classes",
          href: "/dashboard/live-lessons/schedule",
          icon: Calendar,
          isActive: pathname === "/dashboard/live-lessons/schedule",
          badge: "2"
        },
        {
          title: "My Instructors",
          href: "/dashboard/live-lessons/instructors",
          icon: Users,
          isActive: pathname === "/dashboard/live-lessons/instructors"
        },
        {
          title: "Class Recordings",
          href: "/dashboard/live-lessons/recordings",
          icon: Video,
          isActive: pathname === "/dashboard/live-lessons/recordings",
          badge: "45"
        },
        {
          title: "Group Discussions",
          href: "/dashboard/live-lessons/discussions",
          icon: MessageCircle,
          isActive: pathname === "/dashboard/live-lessons/discussions"
        }
      ]
    },
    {
      title: "My Courses",
      href: "/dashboard/courses",
      icon: BookOpen,
      isActive: pathname.startsWith("/dashboard/courses"),
      items: [
        {
          title: "IELTS Advanced",
          href: "/dashboard/courses/advanced",
          icon: Crown,
          isActive: pathname === "/dashboard/courses/advanced",
          badge: "Active"
        },
        {
          title: "Writing Mastery",
          href: "/dashboard/courses/writing",
          icon: PenTool,
          isActive: pathname === "/dashboard/courses/writing"
        },
        {
          title: "Completed Courses",
          href: "/dashboard/courses/completed",
          icon: Award,
          isActive: pathname === "/dashboard/courses/completed",
          badge: "3"
        }
      ]
    },
    {
      title: "Study Abroad",
      href: "/dashboard/study-abroad",
      icon: Globe,
      isActive: pathname.startsWith("/dashboard/study-abroad"),
      items: [
        {
          title: "University Applications",
          href: "/dashboard/study-abroad/universities",
          icon: GraduationCap,
          isActive: pathname === "/dashboard/study-abroad/universities"
        },
        {
          title: "Visa Guidance",
          href: "/dashboard/study-abroad/visa",
          icon: FileText,
          isActive: pathname === "/dashboard/study-abroad/visa"
        },
        {
          title: "Scholarship Opportunities",
          href: "/dashboard/study-abroad/scholarships",
          icon: Star,
          isActive: pathname === "/dashboard/study-abroad/scholarships",
          badge: "5"
        }
      ]
    },
    {
      title: "Resources",
      href: "/dashboard/resources",
      icon: Download,
      isActive: pathname.startsWith("/dashboard/resources"),
      items: [
        {
          title: "Study Materials",
          href: "/dashboard/resources/materials",
          icon: FileText,
          isActive: pathname === "/dashboard/resources/materials"
        },
        {
          title: "Band 9 Samples",
          href: "/dashboard/resources/samples",
          icon: Trophy,
          isActive: pathname === "/dashboard/resources/samples"
        },
        {
          title: "Vocabulary Lists",
          href: "/dashboard/resources/vocabulary",
          icon: Languages,
          isActive: pathname === "/dashboard/resources/vocabulary"
        },
        {
          title: "Grammar Guides",
          href: "/dashboard/resources/grammar",
          icon: BookOpen,
          isActive: pathname === "/dashboard/resources/grammar"
        }
      ]
    }
  ];

  const accountItems: SidebarItem[] = [
    {
      title: "Profile",
      href: "/dashboard/profile",
      icon: User,
      isActive: pathname === "/dashboard/profile"
    },
    {
      title: "Bookmarks",
      href: "/dashboard/bookmarks",
      icon: Bookmark,
      isActive: pathname === "/dashboard/bookmarks",
      badge: "8"
    },
    {
      title: "Notifications",
      href: "/dashboard/notifications",
      icon: Bell,
      isActive: pathname === "/dashboard/notifications",
      badge: "3"
    },
    {
      title: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
      isActive: pathname === "/dashboard/settings"
    },
    {
      title: "Help & Support",
      href: "/dashboard/help",
      icon: HelpCircle,
      isActive: pathname === "/dashboard/help"
    }
  ];

  const SidebarItemComponent = ({ item, level = 0 }: { item: SidebarItem; level?: number }) => {
    const hasChildren = item.items && item.items.length > 0;
    const isExpanded = expandedItems.includes(item.title);
    const Icon = item.icon;

    return (
      <div>
        <div
          className={cn(
            "flex items-center justify-between p-3 rounded-lg transition-all duration-200 group",
            item.isActive
              ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
              : "text-gray-700 hover:bg-blue-50 hover:text-blue-600",
            level > 0 && "ml-4"
          )}
        >
          <Link
            href={item.href}
            className="flex items-center gap-3 flex-1"
            onClick={(e) => {
              if (hasChildren) {
                e.preventDefault();
                toggleExpanded(item.title);
              }
            }}
          >
            <Icon className={cn(
              "h-4 w-4 flex-shrink-0",
              item.isActive ? "text-white" : "text-gray-500 group-hover:text-blue-600"
            )} />
            <span className={cn(
              "text-sm font-medium flex-1",
              item.isActive ? "text-white" : "text-gray-700 group-hover:text-blue-600"
            )}>
              {item.title}
            </span>
          </Link>

          <div className="flex items-center gap-2">
            {item.badge && (
              <Badge 
                variant={item.isActive ? "secondary" : "default"}
                className={cn(
                  "text-xs px-1.5 py-0 h-5",
                  item.isActive 
                    ? "bg-white/20 text-white border-0" 
                    : "bg-blue-100 text-blue-700"
                )}
              >
                {item.badge}
              </Badge>
            )}
            {hasChildren && (
              <ChevronDown className={cn(
                "h-3 w-3 transition-transform duration-200",
                isExpanded ? "rotate-180" : "",
                item.isActive ? "text-white" : "text-gray-400"
              )} />
            )}
          </div>
        </div>

        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1">
            {item.items!.map((childItem) => (
              <SidebarItemComponent 
                key={childItem.title} 
                item={childItem} 
                level={level + 1}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-lg font-bold text-gray-900 tracking-tight">
                ErsExamktibrar
              </span>
              <span className="text-[10px] text-gray-500 font-medium tracking-wide">
                IELTS DASHBOARD
              </span>
            </div>
          </Link>
        </div>

        {/* User Progress Summary */}
        <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50/30">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Target Band</span>
              <Badge className="bg-blue-100 text-blue-700">7.5</Badge>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-gray-600">
                <span>Progress</span>
                <span>65%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 h-1.5 rounded-full transition-all duration-300" 
                  style={{ width: '65%' }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-1">
            {navigationItems.map((item) => (
              <SidebarItemComponent key={item.title} item={item} />
            ))}
          </div>

          <Separator className="my-4" />

          {/* Account Section */}
          <div className="p-4 space-y-1">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">
              Account
            </h3>
            {accountItems.map((item) => (
              <SidebarItemComponent key={item.title} item={item} />
            ))}
          </div>
        </ScrollArea>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>Study Time Today</span>
              <span className="font-medium">2h 15m</span>
            </div>
            <Button 
              variant="outline" 
              className="w-full justify-center text-sm border-gray-300 hover:border-blue-300"
              onClick={() => {/* Logout logic */}}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}