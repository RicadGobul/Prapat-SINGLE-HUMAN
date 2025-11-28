import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Building2, Wrench, FileText, Home, Calendar, MapPin, Users, Square, ArrowRight } from 'lucide-react'

export default function PortfolioPage() {
  const projects = [
    {
      id: 1,
      title: 'Grand City Residence',
      category: 'Pengembangan Lahan',
      icon: Home,
      description: 'Pengembangan kawasan perumahan modern dengan konsep hijau dan fasilitas lengkap di Jakarta Selatan.',
      longDescription: 'Proyek pengembangan mixed-use area seluas 5 hektar dengan 200 unit rumah, commercial area, dan fasilitas publik.',
      location: 'Jakarta Selatan',
      year: '2023',
      area: '5 Ha',
      client: 'PT. Citra Abadi',
      status: 'Completed',
      features: [
        '200 unit residential',
        'Commercial area 2,000 m²',
        'Green park 1 Ha',
        'Smart home system',
        'Solar panel',
        'Rainwater harvesting'
      ],
      achievements: [
        'Best Green Development Award 2023',
        '90% sold out dalam 6 bulan',
        'LEED Gold Certification'
      ]
    },
    {
      id: 2,
      title: 'Plaza Office Tower',
      category: 'Konstruksi & Sipil',
      icon: Building2,
      description: 'Pembangunan gedung perkantoran 25 lantai dengan desain modern dan teknologi hijau.',
      longDescription: 'Gedung perkantoran grade A dengan fasilitas lengkap dan sistem bangunan cerdas di area CBD Jakarta.',
      location: 'Jakarta Pusat',
      year: '2022',
      area: '35,000 m²',
      client: 'PT. Maju Bersama',
      status: 'Completed',
      features: [
        '25 lantai perkantoran',
        '4 lantai basement',
        'Green building certification',
        'Smart building system',
        'Energy efficient design',
        'Helipad'
      ],
      achievements: [
        'Best Office Building 2022',
        'Green Mark Gold Certification',
        'Occupancy rate 95%'
      ]
    },
    {
      id: 3,
      title: 'Coastal Highway Project',
      category: 'Infrastruktur',
      icon: Blueprint,
      description: 'Pembangunan jalan tol pantai sepanjang 45 km dengan 5 interchange dan 12 jembatan.',
      longDescription: 'Proyek infrastruktur strategis untuk menghubungkan kawasan industri dengan pelabuhan utama.',
      location: 'Jawa Barat',
      year: '2023',
      area: '45 km',
      client: 'Kementerian PUPR',
      status: 'In Progress',
      features: [
        '45 km jalan tol',
        '5 interchange',
        '12 jembatan',
        'Toll gate 8 unit',
        'Drainase sistem',
        'Safety corridor'
      ],
      achievements: [
        'On schedule completion',
        'Zero accident record',
        'ISO 45001 certified'
      ]
    },
    {
      id: 4,
      title: 'Industrial Complex Development',
      category: 'Pengembangan Lahan',
      icon: Home,
      description: 'Pengembangan kawasan industri seluas 50 hektar dengan infrastruktur lengkap.',
      longDescription: 'Kawasan industri modern dengan fasilitas pendukung untuk meningkatkan investasi di Jawa Timur.',
      location: 'Surabaya',
      year: '2022',
      area: '50 Ha',
      client: 'PT. Industrial Jaya',
      status: 'Completed',
      features: [
        'Ready-to-build land',
        'Road infrastructure',
        'Power plant 20 MW',
        'Water treatment plant',
        'Waste management',
        'One-stop service'
      ],
      achievements: [
        '80% occupied',
        'Foreign investment attraction',
        'Best Industrial Park 2022'
      ]
    },
    {
      id: 5,
      title: 'Heritage Building Renovation',
      category: 'Konstruksi & Sipil',
      icon: Wrench,
      description: 'Restorasi gedung bersejarah menjadi hotel boutique bintang 5 dengan mempertahankan nilai arsitektural.',
      longDescription: 'Proyek renovasi gedung cagar budaya menjadi hotel mewah dengan sentuhan modern dan fasilitas premium.',
      location: 'Jakarta Pusat',
      year: '2021',
      area: '8,000 m²',
      client: 'PT. Heritage Hospitality',
      status: 'Completed',
      features: [
        '120 kamar hotel',
        'Heritage preservation',
        'Modern amenities',
        'Fine dining restaurant',
        'Spa & wellness',
        'Event space'
      ],
      achievements: [
        'Heritage Conservation Award',
        'Best Boutique Hotel 2022',
        'Cultural tourism contribution'
      ]
    },
    {
      id: 6,
      title: 'Smart City Infrastructure',
      category: 'Infrastruktur',
      icon: FileText,
      description: 'Pengembangan infrastruktur smart city dengan sistem IoT dan teknologi berkelanjutan.',
      longDescription: 'Proyek kota cerdas dengan integrasi teknologi digital untuk meningkatkan kualitas hidup warga.',
      location: 'Tangerang',
      year: '2023',
      area: '15 km²',
      client: 'Pemerintah Kota Tangerang',
      status: 'In Progress',
      features: [
        'Smart traffic system',
        'Public WiFi',
        'Smart lighting',
        'CCTV monitoring',
        'E-government services',
        'Green spaces'
      ],
      achievements: [
        'Smart City Pioneer',
        'Digital transformation award',
        'Citizen satisfaction 92%'
      ]
    }
  ]

  const categories = [
    { name: 'Semua', value: 'all', icon: Building2 },
    { name: 'Pengembangan Lahan', value: 'development', icon: Home },
    { name: 'Konstruksi & Sipil', value: 'construction', icon: Wrench },
    { name: 'Infrastruktur', value: 'infrastructure', icon: FileText }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800'
      case 'In Progress':
        return 'bg-blue-100 text-blue-800'
      case 'Planning':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'Selesai'
      case 'In Progress':
        return 'Dalam Proses'
      case 'Planning':
        return 'Perencanaan'
      default:
        return status
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Portfolio Proyek Kami
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Karya terbaik kami dalam mewujudkan visi pembangunan Indonesia melalui berbagai proyek properti, konstruksi, dan infrastruktur.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="scroll-animate">
              <div className="text-3xl font-bold text-foreground mb-2">150+</div>
              <div className="text-muted-foreground">Proyek Selesai</div>
            </div>
            <div className="scroll-animate">
              <div className="text-3xl font-bold text-foreground mb-2">500+</div>
              <div className="text-muted-foreground">Klien Puas</div>
            </div>
            <div className="scroll-animate">
              <div className="text-3xl font-bold text-foreground mb-2">25+</div>
              <div className="text-muted-foreground">Penghargaan</div>
            </div>
            <div className="scroll-animate">
              <div className="text-3xl font-bold text-foreground mb-2">10+</div>
              <div className="text-muted-foreground">Tahun Pengalaman</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Proyek Unggulan
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Berbagai proyek yang telah kami kerjakan dengan standar kualitas tertinggi dan kepuasan klien
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {projects.map((project) => (
              <div key={project.id} className="scroll-animate">
                <Card className="border-border/50 h-full overflow-hidden hover:shadow-lg transition-all duration-300">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                          <project.icon className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                          <Badge className="bg-accent/20 text-accent-foreground mb-2">
                            {project.category}
                          </Badge>
                          <CardTitle className="text-xl text-foreground">{project.title}</CardTitle>
                        </div>
                      </div>
                      <Badge className={getStatusColor(project.status)}>
                        {getStatusText(project.status)}
                      </Badge>
                    </div>
                    <CardDescription className="text-lg leading-relaxed">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <p className="text-muted-foreground leading-relaxed">
                        {project.longDescription}
                      </p>

                      {/* Project Details */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-accent" />
                          <span className="text-sm text-muted-foreground">{project.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-accent" />
                          <span className="text-sm text-muted-foreground">{project.year}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Square className="w-4 h-4 text-accent" />
                          <span className="text-sm text-muted-foreground">{project.area}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-accent" />
                          <span className="text-sm text-muted-foreground">{project.client}</span>
                        </div>
                      </div>

                      {/* Features */}
                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-3">Fitur Proyek:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.features.slice(0, 3).map((feature, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                          {project.features.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{project.features.length - 3} lainnya
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Achievements */}
                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-3">Pencapaian:</h4>
                        <ul className="space-y-1">
                          {project.achievements.slice(0, 2).map((achievement, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex items-start space-x-2">
                              <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 flex-shrink-0"></div>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="corporate-gradient rounded-2xl p-12 text-center text-primary-foreground scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ingin Melihat Proyek Lainnya?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Kami memiliki lebih banyak portfolio proyek yang dapat kami tunjukkan. Hubungi kami untuk diskusi lebih detail.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                <a href="/contact">
                  Hubungi Kami
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-semibold">
                <a href="/services">
                  Lihat Layanan Kami
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}