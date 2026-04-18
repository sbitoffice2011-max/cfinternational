"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

import {
  BookOpen,
  FileText,
  GraduationCap,
  Star,
  Globe,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Menu,
  X,
  ShieldCheck,
  Video,
  Users,
  Info,
  Calendar,
  Award,
  Trophy,
  FileImage,
} from "lucide-react";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { ProfileDropdown } from "../ProfileDropdown";
import {
  FaBuilding,
  FaGraduationCap,
  FaHospital,
  FaHotel,
  FaTractor,
  FaUtensils,
} from "react-icons/fa";
import { SiAdguard } from "react-icons/si";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const navigationItems = [
    {
      title: "Brands",
      href: "/brands",
      icon: SiAdguard,
      items: [
        {
          title: "CF Education",
          href: "/brands/education",
          icon: FaGraduationCap,
        },
        {
          title: "Hospitality & Tourism",
          href: "/brands/hospitality-and-tourism",
          icon: FaHotel,
        },
        {
          title: "Agriculture & Warehouse",
          href: "/brands/agriculture-warehouse",
          icon: FaTractor,
        },
        {
          title: "Property Development",
          href: "/brands/property-development",
          icon: FaBuilding,
        },
      ],
    },
    {
      title: "IELTS Prepration",
      href: "/ielts-prep",
      icon: GraduationCap,
      items: [
        { title: "Mock Tests", href: "/ielts-prep/tests", icon: FileText },
      ],
    },
    {
      title: "All Courses",
      href: "/courses",
      icon: BookOpen,
      items: [
        {
          title: "Explore all Courses",
          href: "/courses",
          icon: Star,
        },
        {
          title: "It Training",
          href: "/it-training",
          icon: Star,
        },
      ],
    },
    {
      title: "Study & Work Abroad",
      href: "/study-abroad",
      icon: Globe,
      items: [
        // {
        //   title: "University Partners",
        //   href: "/study-abroad/universities",
        //   icon: GraduationCap,
        // },
        // { title: "Visa Guidance", href: "/study-abroad/visa", icon: FileText },
        // {
        //   title: "Scholarships",
        //   href: "/study-abroad/scholarships",
        //   icon: Star,
        // },
        { title: "Job Visa", href: "/job-visa", icon: Star },
        { title: "Student Visa", href: "/student-visa", icon: Star },
      ],
    },
    {
      title: "Contact & Support",
      href: "/contact",
      icon: Phone,
      items: [
        {
          title: "Contact Form",
          href: "/contact",
          icon: Mail,
          description: "Get in touch",
        },
        {
          title: "About Us",
          href: "/about",
          icon: Info,
          description: "About us",
        },
        // {
        //   title: "Live Chat",
        //   href: "/contact/chat",
        //   icon: MessageCircle,
        //   description: "Instant support",
        // },
        // {
        //   title: "Phone Support",
        //   href: "/contact/phone",
        //   icon: Phone,
        //   description: "Call us directly",
        // },
        // {
        //   title: "Office Locations",
        //   href: "/contact/locations",
        //   icon: MapPin,
        //   description: "Visit our centers",
        // },
        // {
        //   title: "Technical Support",
        //   href: "/contact/technical",
        //   icon: Settings,
        //   description: "Help with platform",
        // },
      ],
    },
    {
      title: "News & Events",
      href: "/news-events",
      icon: FileText,
      items: [
        // {
        //   title: "News & Events",
        //   href: "/news-events",
        //   icon: FileText,
        //   description: "Stay updated with CF International announcements",
        // },
        {
          title: "Photo Gallery",
          href: "/gallery",
          icon: FileImage,
          description: "Stay updated with CF International announcements",
        },
      
      ],
    },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <Image
                src={"/logo.jpg"}
                alt="cf internation"
                height={56}
                width={120}
              />
            </Link>
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              <NavigationMenu viewport={false}>
                <NavigationMenuList>
                  {navigationItems.map((item) => (
                    <NavigationMenuItem key={item.title}>
                      <NavigationMenuTrigger className="text-gray-700 hover:text-blue-600 data-[state=open]:text-blue-600">
                        {item.title}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="flex flex-col gap-2 w-[250px] ">
                          {item.items.map((subItem: any) => (
                            <li key={subItem.title}>
                              <NavigationMenuLink>
                                <Link
                                  href={subItem.href}
                                  // className="flex items-center justify-between gap-3 p-2 rounded-lg text-gray-600 hover:bg-blue-50 text-sm ml-2"
                                  className="flex items-center space-x-3 p-1 leading-none no-underline outline-none transition-colors text-gray-600  rounded-lg"
                                  onClick={() => setIsOpen(false)}
                                >
                                  <subItem.icon className="h-3.5 w-3.5 text-gray-400" />
                                  <span>{subItem.title}</span>
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            </div>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Auth Buttons or Profile Dropdown */}
            {isAuthenticated ? (
              <ProfileDropdown user={null} />
            ) : (
              // <AdminDropdown admin={null} />

              <div className="flex items-center space-x-2 ml-2">
                {/* <Button
                  onClick={() => router.push("/sign-in")}
                  variant="ghost"
                  size="sm"
                  className="h-8 px-3 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                >
                  Log In
                </Button>
                <Button
                  onClick={() => router.push("/sign-up")}
                  size="sm"
                  className="h-8 px-4 text-sm bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  // className="h-8 px-4 text-sm bg-gradient-to-r from-sky-600 to-green-600 hover:from-sky-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  // className="h-8 px-4 text-sm bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Sign Up Free
                </Button> */}
              </div>
            )}

            {/* <div className="w-60 h-8 rounded-lg border-2 bg-gradient-to-r from-sky-600 to-green-600 hover:from-sky-700 hover:to-green-700"></div> */}

            <div className="hidden lg:flex items-center space-x-1">
              <Image
                src={"/british.png"}
                alt="cf internation"
                height={110}
                width={120}
              // height={80}
              // width={90}
              />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm">
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="flex items-center justify-between mb-6 p-4 border-b bg-white z-100 border-gray-200">
                  <Link
                    href="/"
                    className="flex items-center space-x-3"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                      <GraduationCap className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <span className="text-lg font-bold text-gray-900 block">
                        ErsExamktibrar
                      </span>
                      <span className="text-xs text-gray-500 block">
                        IELTS Preparation
                      </span>
                    </div>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                  >
                    <X className="h-6 w-6" />
                  </Button>
                </div>

                {/* Mobile Navigation with Accordion */}
                <nav className="flex-1 overflow-y-auto">
                  <ul className="space-y-1 p-2">
                    {navigationItems.map((item) => (
                      <li
                        key={item.title}
                        className="border-b border-gray-100 last:border-b-0"
                      >
                        <details className="group">
                          <summary className="flex items-center justify-between p-3 cursor-pointer list-none">
                            <div className="flex items-center space-x-3">
                              <item.icon className="h-5 w-5 text-blue-600" />
                              <span className="font-medium text-gray-900">
                                {item.title}
                              </span>
                            </div>
                            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                          </summary>
                          <ul className="ml-8 mt-1 space-y-1 pb-2">
                            <li>
                              <Link
                                href={item.href}
                                className="flex items-center space-x-3 p-2 rounded-lg text-gray-700 hover:bg-gray-50"
                                onClick={() => setIsOpen(false)}
                              >
                                <span className="text-sm">
                                  All {item.title}
                                </span>
                              </Link>
                            </li>
                            {item.items.map((subItem: any) => (
                              <li key={subItem.title}>
                                <Link
                                  href={subItem.href}
                                  className="flex items-center space-x-3 p-2 rounded-lg text-gray-600 hover:bg-gray-50 text-sm"
                                  onClick={() => setIsOpen(false)}
                                >
                                  <subItem.icon className="h-4 w-4" />
                                  <span>{subItem.title}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </details>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Add Profile section to mobile menu if authenticated */}
                {isAuthenticated && (
                  <div className="border-t border-gray-100 p-4 bg-gray-50">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        AJ
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">
                          Alex Johnson
                        </div>
                        <div className="text-xs text-gray-600">
                          Premium Member
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full text-sm"
                      onClick={() => {
                        setIsOpen(false);
                        router.push("/profile");
                      }}
                    >
                      View Profile
                    </Button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
