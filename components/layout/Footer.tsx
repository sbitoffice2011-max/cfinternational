"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  // Mail,
  // Phone,
  MapPin,
  MessageCircle,
  BookOpen,
  Users,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { FaEnvelope, FaLocationDot, FaPhone } from "react-icons/fa6";
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "IELTS Preparation",
      links: [
        { name: "IELTS Tips & Strategies", href: "/tips" },
        { name: "Practice Tests", href: "/practice" },
        { name: "Study Materials", href: "/materials" },
      ],
    },
    {
      title: "Courses & Programs",
      links: [
        { name: "All Courses", href: "/courses" },
        { name: "IT Training", href: "/it-training" },
         { name: "Our Teachers", href: "/instructors" },
      ],
    },
    {
      title: "Study & Work Abroad",
      links: [
        { name: "Job Visa", href: "/job-visa" },
        { name: "Student Visa", href: "/student-visa" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Contact Us", href: "/contact" },
        { name: "FAQs", href: "/faq" },
       
      ],
    },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: FaFacebookF,
      href: "#",
      color: "hover:text-blue-600",
    },
    {
      name: "Twitter",
      icon: FaTwitter,
      href: "#",
      color: "hover:text-blue-400",
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      href: "#",
      color: "hover:text-pink-600",
    },
    {
      name: "YouTube",
      icon: FaYoutube,
      href: "#",
      color: "hover:text-red-600",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedinIn,
      href: "#",
      color: "hover:text-blue-500",
    },
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-800 to-blue-900 text-white">
      {/* Main Footer Content */}
      <div className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-4 xl:px-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center space-x-3">
                <Image
                  src={"/logo.png"}
                  alt="cf internation"
                  height={60}
                  width={120}
                />
              </Link>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-400">
                  <FaPhone className="h-4 w-4" />
                  <span>+8801919141273</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <FaEnvelope className="h-4 w-4" />
                  <span>info@cfinternational.edu.bd</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <FaLocationDot className="h-4 w-4" />
                  <span>
                     Grand Huq Tower, Mizan Road, Feni
                  </span>
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            {footerSections.map((section, index) => (
              <div key={section.title} className="lg:col-span-1">
                <h4 className="font-semibold text-lg mb-6 relative inline-block">
                  {section.title}
                  <div className="absolute bottom-0 left-0 w-8 h-0.5 bg-blue-500"></div>
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center group"
                      >
                        <ArrowRight className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Separator className="bg-gray-700" />

      {/* Bottom Footer */}
      <div className="py-8">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-center lg:text-left">
              <p>
                &copy; {currentYear}
                {"  "} Developed by Skill Based IT (SBIT)
              </p>
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-6 text-gray-400">
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </Link>


            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <Button
                  key={social.name}
                  variant="ghost"
                  size="icon"
                  className={`text-gray-400 ${social.color} hover:bg-gray-800`}
                  asChild
                >
                  <Link href={social.href}>
                    <social.icon className="h-5 w-5" />
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Quick Actions */}
      <div className="lg:hidden bg-gray-800 border-t border-gray-700 fixed bottom-0 left-0 right-0 z-10000">
        <div className="grid grid-cols-4">
          <Link
            href="/courses"
            className="flex flex-col items-center py-3 text-blue-400"
          >
            <BookOpen className="h-5 w-5" />
            <span className="text-xs mt-1">Courses</span>
          </Link>
          <Link
            href="/practice"
            className="flex flex-col items-center py-3 text-gray-400"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="text-xs mt-1">Practice</span>
          </Link>
          <Link
            href="/contact"
            className="flex flex-col items-center py-3 text-gray-400"
          >
            <FaPhone className="h-5 w-5" />
            <span className="text-xs mt-1">Contact</span>
          </Link>
          <Link
            href="/help"
            className="flex flex-col items-center py-3 text-gray-400"
          >
            <Users className="h-5 w-5" />
            <span className="text-xs mt-1">Help</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
