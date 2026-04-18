"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Phone, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden text-white">

      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover"
        poster="/images/visa-poster.jpg"
      >
        <source src="/videos/visa-hero2.mp4" type="video/mp4" />
        <source src="/videos/visa-hero.webm" type="video/webm" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-10" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-4xl mx-auto text-center">

          <Badge
            variant="secondary"
            className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur"
          >
            Trusted Visa & Immigration Consultants
          </Badge>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Empowering Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
              Global Journey
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
            Comprehensive Student and Job Visa Solutions for Your
            International Dreams
          </p>

          <p className="text-lg text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            Welcome to CF International, your trusted partner for all your
            student visa and job visa needs. With our extensive experience and
            expertise in Visa/immigration services, we are committed to
            assisting you in making your dreams of studying or working abroad
            a reality.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">

            <Button
              size="lg"
              className="bg-white text-blue-900 hover:bg-gray-100 font-semibold"
            >
              <Phone className="h-5 w-5 mr-2" />
              Free Consultation
            </Button>

            <Link href="#services">
              <Button
                size="lg"
                variant="outline"
                // className="border-white text-white hover:bg-white/10"
                 className="border-white text-white bg-gray-600 hover:bg-white/10 text-lg cursor-pointer"
              >
                Our Services
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>

          </div>

        </div>
      </div>

    </section>
  )
}