import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Building2, Wrench, FileText, Home, TrendingUp, CheckCircle, Star, Clock, Users, Shield } from 'lucide-react'

export default function ServicesPage() {
  const services = [
    {
      id: 'property',
      icon: Building2,
      title: 'Penjualan & Pembelian Properti',
      description: 'Layanan realtor profesional untuk membantu Anda menemukan properti impian atau menjual properti Anda dengan nilai terbaik.',
      longDescription: 'Kami menyediakan layanan lengkap untuk transaksi properti residential dan commercial. Tim realtor berpengalaman kami siap membantu Anda dari pencarian hingga penyelesaian transaksi.',
      features: [
        'Konsultasi kebutuhan properti',
        'Pencarian properti sesuai budget',
        'Negosiasi harga terbaik',
        'Due diligence properti',
        'Bantuan proses KPR',
        'Legal documentation'
      ],
      benefits: [
        'Akses ke database properti eksklusif',
        'Harga kompetitif',
        'Proses transparan dan aman',
        'Tim berpengalaman 10+ tahun'
      ]
    },
    {
      id: 'construction',
      icon: Wrench,
      title: 'Jasa Konstruksi & Renovasi',
      description: 'Konstruksi bangunan baru dan renovasi dengan kualitas terbaik, standar keselamatan tinggi, dan tepat waktu.',
      longDescription: 'Melayani pembangunan rumah, gedung kantor, pabrik, dan renovasi bangunan existing dengan menggunakan material berkualitas dan tenaga kerja terampil.',
      features: [
        'Desain dan perencanaan',
        'Pembangunan baru',
        'Renovasi total/parsial',
        'Manajemen proyek',
        'Quality control',
        'Garansi konstruksi'
      ],
      benefits: [
        'Kualitas terjamin',
        'Tepat waktu',
        'Harga transparan',
        'Standar keselamatan K3'
      ]
    },
    {
      id: 'consulting',
      icon: TrendingUp,
      title: 'Konsultasi Teknik & Sipil',
      description: 'Konsultasi profesional untuk perencanaan teknik sipil, struktur, dan manajemen konstruksi.',
      longDescription: 'Tim konsultan teknik kami menyediakan solusi teknis untuk berbagai tantangan konstruksi dan infrastruktur dengan pendekatan yang inovatif dan efisien.',
      features: [
        'Analisis struktur bangunan',
        'Perencanaan teknik sipil',
        'Feasibility study',
        'Pengawasan proyek',
        'Audit bangunan',
        'Expert witness'
      ],
      benefits: [
        'Solusi teknis optimal',
        'Efisiensi biaya',
        'Mitigasi risiko',
        'Sertifikasi resmi'
      ]
    },
    {
      id: 'infrastructure',
      icon: FileText,
      title: 'Perencanaan Infrastruktur',
      description: 'Perencanaan dan desain infrastruktur skala besar yang berkelanjutan dan sesuai standar nasional.',
      longDescription: 'Melayani perencanaan infrastruktur jalan, jembatan, drainase, dan utilitas kota dengan pendekatan smart city dan berkelanjutan.',
      features: [
        'Master plan infrastruktur',
        'Desain jalan & jembatan',
        'Perencanaan drainase',
        'Sistem utilitas kota',
        'Environmental impact assessment',
        'Public facility planning'
      ],
      benefits: [
        'Desain berkelanjutan',
        'Teknologi terkini',
        'Kompatibel dengan smart city',
        'Sesuai regulasi'
      ]
    },
    {
      id: 'development',
      icon: Home,
      title: 'Pengembangan Lahan & Housing Project',
      description: 'Pengembangan lahan dan proyek perumahan dengan konsep modern, hijau, dan berkelanjutan.',
      longDescription: 'Mengembangkan kawasan perumahan, komersial, dan mixed-use dengan konsep yang memperhatikan aspek lingkungan, sosial, dan ekonomi.',
      features: [
        'Land acquisition',
        'Site planning & design',
        'Perizinan lengkap',
        'Pembangunan infrastruktur',
        'Marketing & sales',
        'After-sales service'
      ],
      benefits: [
        'Lokasi strategis',
        'Konsep hijau',
        'Fasilitas lengkap',
        'Investment return tinggi'
      ]
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Konsultasi Awal',
      description: 'Diskusi kebutuhan dan tujuan proyek Anda dengan tim konsultan kami.'
    },
    {
      step: '02',
      title: 'Perencanaan & Desain',
      description: 'Pembuatan rencana detail dan desain sesuai kebutuhan dan anggaran.'
    },
    {
      step: '03',
      title: 'Penawaran & Kesepakatan',
      description: 'Presentasi proposal dan penandatanganan kontrak kerja sama.'
    },
    {
      step: '04',
      title: 'Implementasi Proyek',
      description: 'Pelaksanaan proyek dengan manajemen dan pengawasan ketat.'
    },
    {
      step: '05',
      title: 'Serah Terima & Garansi',
      description: 'Penyerahan hasil proyek dan layanan purna jual.'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Layanan Profesional Kami
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Solusi komprehensif untuk semua kebutuhan properti, konstruksi, dan infrastruktur Anda dengan standar kualitas tertinggi.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div key={service.id} className="scroll-animate">
                <Card className="border-border/50 h-full">
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center">
                        <service.icon className="w-8 h-8 text-accent" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-foreground">{service.title}</CardTitle>
                      </div>
                    </div>
                    <CardDescription className="text-lg text-muted-foreground leading-relaxed">
                      {service.longDescription}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-3 flex items-center">
                          <CheckCircle className="w-5 h-5 text-accent mr-2" />
                          Layanan Include
                        </h4>
                        <ul className="space-y-2">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-3 flex items-center">
                          <Star className="w-5 h-5 text-accent mr-2" />
                          Keunggulan
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {service.benefits.map((benefit, idx) => (
                            <Badge key={idx} className="bg-accent/20 text-accent-foreground">
                              {benefit}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Proses Kerja Kami
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Metodologi sistematis untuk memastikan keberhasilan setiap proyek
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center scroll-animate">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-accent font-bold text-xl">{step.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="scroll-animate">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Mengapa Memilih Layanan Kami?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Kami adalah mitra terpercaya dengan pengalaman lebih dari 10 tahun dalam industri properti dan konstruksi di Indonesia.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Shield className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Bergaransi & Terpercaya</h3>
                    <p className="text-muted-foreground">Semua layanan kami dilengkapi dengan garansi dan asuransi untuk perlindungan maksimal.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Users className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Tim Profesional</h3>
                    <p className="text-muted-foreground">Tim kami terdiri dari ahli berpengalaman dan bersertifikasi di bidangnya masing-masing.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Tepat Waktu</h3>
                    <p className="text-muted-foreground">Kami berkomitmen untuk menyelesaikan proyek sesuai timeline yang disepakati.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="scroll-animate">
              <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 text-primary-foreground">
                <h3 className="text-2xl font-bold mb-6 text-accent">Butuh Konsultasi?</h3>
                <p className="text-primary-foreground/90 mb-6 leading-relaxed">
                  Tim ahli kami siap memberikan konsultasi gratis untuk membantu Anda menemukan solusi terbaik untuk kebutuhan properti dan konstruksi Anda.
                </p>
                <div className="space-y-4 mb-6">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <span className="text-primary-foreground/90">Konsultasi tanpa biaya</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <span className="text-primary-foreground/90">Analisis kebutuhan detail</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <span className="text-primary-foreground/90">Rekomendasi solusi optimal</span>
                  </div>
                </div>
                <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold w-full">
                  <Link href="/contact">
                    Ajukan Konsultasi Gratis
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="corporate-gradient rounded-2xl p-12 text-center text-primary-foreground scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Siap Memulai Proyek Anda?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Hubungi kami hari ini untuk diskusi lebih lanjut tentang kebutuhan properti, konstruksi, dan infrastruktur Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                <Link href="/contact">
                  Hubungi Kami Sekarang
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-semibold">
                <Link href="/portfolio">
                  Lihat Portfolio Proyek
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}