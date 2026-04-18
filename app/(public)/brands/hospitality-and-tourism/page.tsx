import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { brands } from "@/data/brands";

export default function HospitalityAndLeisurePage() {
 

  const features = [
    {
      title: "30+ Years Experience",
      description: "Three decades of excellence in hospitality",
      icon: "🏨",
    },
    {
      title: "Largest Hotels in Malta",
      description: "Leading accommodation provider on the islands",
      icon: "🏝️",
    },
    {
      title: "12 Restaurants",
      description: "Diverse culinary experiences from casual to fine dining",
      icon: "🍽️",
    },
    {
      title: "All-Inclusive Resorts",
      description: "Complete vacation experiences for every guest",
      icon: "⭐",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-0" />
        <Image
          src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&h=800&fit=crop"
          alt="Luxury Hotel"
          fill
          className="object-cover z-0"
          priority
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          {/* <Badge className="mb-4 bg-yellow-400 text-slate-900 hover:bg-yellow-300">
            Hospitality & Leisure
          </Badge> */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Hospitality & Leisure
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Creating unforgettable experiences across Malta's finest hotels,
            resorts, and restaurants
          </p>
        </div>
      </section>

      {/* Hero Section */}
      {/* <section className="relative py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <Breadcrumb className="mb-8">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link
                      href="/"
                      className="text-white/80 hover:text-white transition-colors"
                    >
                      Home
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-white/80" />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link
                      href="/brands"
                      className="text-white/80 hover:text-white transition-colors"
                    >
                      Brands
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-white/80" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-white">
                    Hospitality & Tourism
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Hospitality & Tourism
            </h1>
            <p className="text-xl md:text-2xl text-blue-200 leading-relaxed">
              Creating unforgettable experiences across Malta's finest hotels,
              resorts, and restaurants
            </p>
          </div>
        </div>
      </section>  */}

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-800 mb-6">
                Excellence in Hospitality
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  The db Group boasts an impressive track record of over 30
                  years in the hospitality & leisure industry, firmly
                  established as a leader with the largest hotels on the
                  beautiful Maltese islands.
                </p>
                <p>
                  Within our extensive portfolio, our hospitality and leisure
                  segment comprises two of Malta's largest all-inclusive
                  resorts, a charming boutique hotel in Valletta, and a diverse
                  portfolio of 12 restaurants. These dining establishments range
                  from Michelin listed restaurants to vibrant lounges and
                  franchises, offering a diverse culinary experience for our
                  valued guests.
                </p>
                <p className="font-semibold text-slate-800">
                  Our commitment to providing exceptional service and
                  unforgettable experiences remains unwavering across all our
                  ventures.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop"
                alt="Hotel Interior"
                width={300}
                height={200}
                className="rounded-lg shadow-lg"
              />
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop"
                alt="Restaurant"
                width={300}
                height={200}
                className="rounded-lg shadow-lg mt-8"
              />
              <Image
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&h=400&fit=crop"
                alt="Dining Experience"
                width={300}
                height={200}
                className="rounded-lg shadow-lg"
              />
              <Image
                src="https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?w=600&h=400&fit=crop"
                alt="Resort Pool"
                width={300}
                height={200}
                className="rounded-lg shadow-lg mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">
            Why Choose Our Hospitality
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Our Hospitality Brands
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Discover our diverse portfolio of hotels, resorts, and dining
              establishments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {brands.map((brand, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 pt-0"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg group-hover:text-blue-600 transition-colors duration-300">
                    {brand.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {brand.description}
                  </p>
                  <Button
                    variant="ghost"
                    className="w-full mt-4 group-hover:bg-blue-50 transition-colors duration-300"
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Contact Section */}
      <section className="py-16 bg-gradient-to-br from-slate-800 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Mission */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Our Mission</h2>
              <div className="space-y-4 text-slate-200 leading-relaxed">
                <p className="text-lg font-semibold">ONE WORD WHICH...</p>
                <p>
                  Is the essence of success of our business. Always reminds us
                  of how we got here.
                </p>
                <p>
                  Has guided us for three decades. Inspires all our new
                  ventures.
                </p>
                <p>Distinguishes us from others. Explains our staying power.</p>
                <p>Defines who we are. Is our future.</p>
                <div className="mt-8">
                  <h3 className="text-2xl font-bold text-yellow-400">
                    Excellence
                  </h3>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Contact Us</h2>
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="space-y-4 text-slate-200">
                    <div>
                      <h4 className="font-semibold text-white">db Group</h4>
                      <p>
                        c/o Seabank Resort & Spa
                        <br />
                        Malta Road, Mellieha Bay,
                        <br />
                        Mellieha, MLH 9064, Malta
                      </p>
                    </div>
                    <div>
                      <p>
                        <strong>T:</strong> (+356) 2289 1000
                        <br />
                        <strong>E:</strong> info@dbgroupmalta.com
                      </p>
                    </div>
                    <Button className="bg-yellow-400 text-slate-900 hover:bg-yellow-300">
                      Get In Touch
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Related Sectors */}
      {/* <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">
            Explore Our Other Sectors
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="text-blue-600">
                  Healthcare Services
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Comprehensive medical and healthcare solutions
                </p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="text-green-600">
                  Contract Catering
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Professional catering services for businesses
                </p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="text-purple-600">
                  Property Development
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Innovative real estate and development projects
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section> */}
    </div>
  );
}

