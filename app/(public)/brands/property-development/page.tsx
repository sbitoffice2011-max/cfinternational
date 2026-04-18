import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { property } from "@/data/brands";

export default function PropertyDevelopmentPage() {
  const propertyBrands = [
    { name: "SEABANK RESIDENCES", type: "Luxury Apartments" },
    { name: "PORTOMASO TOWERS", type: "Commercial & Residential" },
    { name: "TIGNÉ POINT", type: "Mixed Development" },
    { name: "MEDITERRANEAN VIEWS", type: "Seafront Villas" },
    { name: "VALETTA HERITAGE", type: "Restoration Projects" },
    { name: "MELLIEHA HEIGHTS", type: "Hillside Residences" },
    { name: "GOZO RETREATS", type: "Luxury Villas" },
    { name: "MARINA BAY", type: "Waterfront Development" },
  ];

  const currentProjects = [
    {
      title: "Seabank Residences Phase II",
      location: "Mellieha Bay",
      status: "Under Construction",
      completion: "Q4 2025",
      image:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&h=400&fit=crop",
    },
    {
      title: "Valletta Business Hub",
      location: "Valletta",
      status: "Planning Phase",
      completion: "Q2 2026",
      image:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&h=400&fit=crop",
    },
    {
      title: "Gozo Luxury Villas",
      location: "Gozo Island",
      status: "Completed",
      completion: "Q1 2024",
      image:
        "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=600&h=400&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-0" />
        <Image
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&h=800&fit=crop"
          alt="Luxury Hotel"
          fill
          className="object-cover z-0"
          priority
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Property Development
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Building the future of Malta with innovative, sustainable, and
            luxurious properties that redefine modern living.
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-800 mb-6">
                Shaping Malta's Skyline
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  With over three decades of excellence in property development,
                  db Group has established itself as a pioneering force in
                  Malta's real estate landscape. Our commitment to quality,
                  innovation, and sustainable development has transformed
                  skylines and created vibrant communities.
                </p>
                <p>
                  From luxury residential complexes to commercial hubs and
                  mixed-use developments, each project reflects our dedication
                  to architectural excellence and environmental responsibility.
                  We pride ourselves on creating spaces that enhance quality of
                  life while respecting Malta's rich heritage.
                </p>
                <p>
                  Our portfolio showcases a diverse range of properties, each
                  designed with meticulous attention to detail and built to the
                  highest international standards.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {property.map((image, index) => (
                <div
                  key={index}
                  className="relative h-64 rounded-xl overflow-hidden group hover:shadow-2xl transition-all duration-300"
                >
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold">{image.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Brands Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Our Property Portfolio
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Discover our diverse range of property developments across Malta
              and Gozo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {propertyBrands.map((brand, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <CardHeader>
                  <CardTitle className="text-lg text-slate-800 group-hover:text-blue-600 transition-colors">
                    {brand.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant="secondary" className="mb-2">
                    {brand.type}
                  </Badge>
                  <Button
                    variant="ghost"
                    className="w-full justify-start p-0 h-auto font-normal text-slate-600"
                  >
                    View Project Details →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Current Projects Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">
            Current & Completed Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {currentProjects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden group hover:shadow-xl transition-all duration-300 pt-0"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge
                      className={`
                        ${project.status === "Completed"
                          ? "bg-green-500"
                          : project.status === "Under Construction"
                            ? "bg-yellow-500"
                            : "bg-blue-500"
                        }
                      `}
                    >
                      {project.status}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-slate-800">
                    {project.title}
                  </CardTitle>
                  <p className="text-slate-600 flex items-center">
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    {project.location}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">Completion:</span>
                    <span className="font-semibold text-slate-800">
                      {project.completion}
                    </span>
                  </div>
                  <Button className="w-full mt-4">View Project</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
