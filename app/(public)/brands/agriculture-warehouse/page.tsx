import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/brands";

export default function AgricultureWarehousePage() {
 

  const brands = [
    { name: "AGRI-STORE", type: "Storage Solutions" },
    { name: "CROP-HUB", type: "Distribution Network" },
    { name: "FRESH-LOCK", type: "Cold Storage" },
    { name: "GRAIN-FLOW", type: "Bulk Handling" },
    { name: "HARVEST-GUARD", type: "Quality Assurance" },
    { name: "BIO-VAULT", type: "Organic Storage" },
    { name: "SEED-SAFE", type: "Seed Preservation" },
    { name: "FARM-LOGIX", type: "Logistics Management" },
  ];

  const stats = [
    { number: "50,000+", label: "Square Meters Storage" },
    { number: "24/7", label: "Monitoring" },
    { number: "100+", label: "Local Partners" },
    { number: "15+", label: "Years Experience" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-96 md:h-[500px] flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
          alt="Agriculture Warehouse"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Agriculture & Warehouse
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto">
            Modern storage and distribution solutions for Malta's agricultural
            sector
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-4">Our Divisions</h3>
                  <nav className="space-y-2">
                    <Link
                      href="/brands/hospitality-and-leisure"
                      className="block py-2 px-3 text-slate-600 hover:bg-slate-100 rounded transition-colors"
                    >
                      Hospitality & Leisure
                    </Link>
                    <Link
                      href="/brands/healthcare-services"
                      className="block py-2 px-3 text-slate-600 hover:bg-slate-100 rounded transition-colors"
                    >
                      Healthcare Services
                    </Link>
                    <Link
                      href="/brands/contract-catering"
                      className="block py-2 px-3 text-slate-600 hover:bg-slate-100 rounded transition-colors"
                    >
                      Contract Catering
                    </Link>
                    <Link
                      href="/brands/property-development"
                      className="block py-2 px-3 text-slate-600 hover:bg-slate-100 rounded transition-colors"
                    >
                      Property Development
                    </Link>
                    <Link
                      href="/brands/agriculture-warehouse"
                      className="block py-2 px-3 bg-green-50 text-green-700 font-semibold rounded"
                    >
                      Agriculture & Warehouse
                    </Link>
                  </nav>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="prose prose-lg max-w-none">
                <h2 className="text-3xl font-bold text-slate-800 mb-6">
                  Agriculture & Warehouse
                </h2>

                <div className="mb-8">
                  <Image
                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
                    alt="Modern Agriculture Warehouse"
                    width={800}
                    height={400}
                    className="rounded-lg w-full h-64 object-cover mb-6"
                  />
                </div>

                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  The db Group has established itself as a key player in Malta's
                  agricultural supply chain, providing state-of-the-art
                  warehouse and storage solutions tailored to the unique needs
                  of the agricultural industry.
                </p>

                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  With over 15 years of experience in logistics and storage
                  management, our agriculture and warehouse division operates
                  modern facilities equipped with advanced temperature control
                  systems, ensuring optimal preservation of agricultural
                  products from farm to market.
                </p>

                <div className="bg-green-50 border-l-4 border-green-500 p-6 mb-8">
                  <h3 className="text-xl font-semibold text-green-800 mb-3">
                    Our Commitment
                  </h3>
                  <p className="text-green-700">
                    We are dedicated to supporting Malta's agricultural sector
                    through reliable storage solutions, efficient distribution
                    networks, and sustainable practices that minimize
                    environmental impact while maximizing product quality and
                    shelf life.
                  </p>
                </div>
              </div>

              {/* Services Grid */}
              <div className="mt-12">
                <h3 className="text-2xl font-bold text-slate-800 mb-8">
                  Our Services
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {services.map((service, index) => (
                    <Card
                      key={index}
                      className="overflow-hidden group hover:shadow-lg transition-shadow p-0"
                    >
                      <div className="relative h-52">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h4 className="font-semibold text-lg mb-2 text-slate-800">
                          {service.title}
                        </h4>
                        <p className="text-slate-600 text-sm">
                          {service.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">
            Our Agriculture Brands
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {brands.map((brand, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-md transition-shadow"
              >
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg text-green-700 mb-2">
                    {brand.name}
                  </h3>
                  <Badge variant="secondary" className="text-xs">
                    {brand.type}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Mission */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-slate-800">
                Our Mission
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p className="font-semibold text-lg">ONE WORD WHICH...</p>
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
                  <h3 className="text-2xl font-bold text-green-600">
                    Excellence
                  </h3>
                </div>
              </div>
            </div>

            {/* Contact */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6 text-slate-800">
                  Contact Us
                </h2>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-2">
                      Agriculture & Warehouse Division
                    </h4>
                    <p className="text-slate-600">
                      db Group
                      <br />
                      c/o Seabank Resort & Spa
                      <br />
                      Malta Road, Mellieha Bay,
                      <br />
                      Mellieha, MLH 9064, Malta
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-600">
                      <strong>T:</strong> (+356) 2289 1000
                      <br />
                      <strong>E:</strong> agriculture@dbgroupmalta.com
                    </p>
                  </div>
                  <Button
                    className="bg-green-600 hover:bg-green-700 text-white"
                    asChild
                  >
                    <Link href="/contact/agriculture">Get In Touch</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Partner With Us?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Discover how our agriculture and warehouse solutions can transform
            your supply chain
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/contact/agriculture">Request a Consultation</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-transparent border-white text-white hover:bg-white hover:text-green-600"
              asChild
            >
              <Link href="/services/agriculture">View Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex gap-6 mb-4 md:mb-0">
              <Link
                href="/privacy-policy"
                className="text-sm hover:text-green-400 transition-colors"
              >
                PRIVACY POLICY
              </Link>
              
            </div>
            <div className="text-sm text-slate-400">
              Concept Stadium | Crafting Web Solutions
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
