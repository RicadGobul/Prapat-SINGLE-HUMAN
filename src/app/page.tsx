import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, Building2, Home, FileText, Wrench, TrendingUp, Users, Award, Clock, CheckCircle } from 'lucide-react'

export default function Home() {
  const services = [
    {
      icon: Building2,
      title: 'Realtor & Properti',
      description: 'Penjualan dan pembelian properti dengan layanan profesional dan terpercaya.'
    },
    {
      icon: Wrench,
      title: 'Konstruksi & Sipil',
      description: 'Jasa konstruksi dan renovasi dengan kualitas terbaik dan standar keselamatan tinggi.'
    },
    {
      icon: FileText,
      title: 'Infrastruktur & Perencanaan',
      description: 'Perencanaan proyek infrastruktur yang komprehensif dan berkelanjutan.'
    },
    {
      icon: Home,
      title: 'Pengembangan Lahan',
      description: 'Pengembangan lahan dan housing project dengan konsep modern dan hijau.'
    },
    {
      icon: TrendingUp,
      title: 'Konsultasi Teknik',
      description: 'Konsultasi teknik dan perencanaan bangunan dengan tim ahli berpengalaman.'
    }
  ]

  const stats = [
    { icon: Building2, label: 'Proyek Selesai', value: '150+' },
    { icon: Users, label: 'Klien Puas', value: '500+' },
    { icon: Award, label: 'Penghargaan', value: '25+' },
    { icon: Clock, label: 'Tahun Pengalaman', value: '10+' }
  ]

  const whyChooseUs = [
    {
      icon: CheckCircle,
      title: 'Profesional & Terpercaya',
      description: 'Tim berpengalaman dengan reputasi terbaik di industri.'
    },
    {
      icon: CheckCircle,
      title: 'Kualitas Terjamin',
      description: 'Standar kualitas tinggi dengan jaminan kepuasan klien.'
    },
    {
      icon: CheckCircle,
      title: 'Harga Kompetitif',
      description: 'Penawaran harga yang kompetitif dengan nilai terbaik.'
    },
    {
      icon: CheckCircle,
      title: 'Layanan Lengkap',
      description: 'Solusi one-stop service untuk semua kebutuhan properti dan konstruksi.'
    }
  ]

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 corporate-gradient opacity-95"></div>
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
              PT. Prapat
              <span className="block text-accent">SINGLE HUMAN</span>
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed">
              Mitra Terpercaya untuk Solusi Properti, Konstruksi & Infrastruktur
            </p>
            <p className="text-lg text-primary-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed">
              Mewujudkan visi pembangunan Indonesia dengan layanan realtor, konstruksi, dan infrastruktur yang komprehensif, profesional, dan berkelanjutan.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-4 text-lg btn-hover">
                <Link href="/contact">
                  Hubungi Kami
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-semibold px-8 py-4 text-lg btn-hover">
                <Link href="/services">
                  Lihat Layanan
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary-foreground/50 rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center scroll-animate stagger-animate" data-delay={index * 100}>
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 scale-animate">
                    <Icon className="w-8 h-8 text-accent" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Layanan Unggulan Kami
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Solusi komprehensif untuk semua kebutuhan properti, konstruksi, dan infrastruktur Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 scroll-animate card-hover stagger-animate" data-delay={index * 150}>
                  <CardHeader>
                    <div className="w-14 h-14 bg-accent/20 rounded-lg flex items-center justify-center mb-4 scale-animate">
                      <Icon className="w-7 h-7 text-accent" />
                    </div>
                    <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold">
              <Link href="/services">
                Lihat Semua Layanan
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="scroll-animate">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Mengapa Memilih PT. Prapat SINGLE HUMAN?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Kami adalah mitra terpercaya yang telah berpengalaman selama lebih dari 10 tahun dalam industri properti dan konstruksi di Indonesia.
              </p>
              
              <div className="space-y-6">
                {whyChooseUs.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <Icon className="w-4 h-4 text-accent-foreground" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                        <p className="text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="scroll-animate">
              <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 text-primary-foreground">
                <h3 className="text-2xl font-bold mb-6 text-accent">Konsultasi Gratis</h3>
                <p className="text-primary-foreground/90 mb-6 leading-relaxed">
                  Dapatkan konsultasi gratis dengan tim ahli kami untuk proyek properti dan konstruksi Anda. Kami siap membantu mewujudkan visi Anda.
                </p>
                <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                  <Link href="/contact">
                    Ajukan Konsultasi
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="corporate-gradient rounded-2xl p-12 text-center text-primary-foreground scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Jadikan Ide Anda Menjadi Kenyataan
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Wujudkan proyek impian Anda bersama tim profesional yang berpengalaman dan terpercaya.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                <Link href="/contact">
                  Konsultasi Gratis Sekarang
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-semibold">
                <Link href="/portfolio">
                  Lihat Portfolio
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}