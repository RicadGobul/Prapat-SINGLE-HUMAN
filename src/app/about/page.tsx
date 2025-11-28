import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Users, Target, Eye, Award, Certificate, Building, TrendingUp, Handshake } from 'lucide-react'

export default function AboutPage() {
  const timeline = [
    {
      year: '2014',
      title: 'Didirikan',
      description: 'PT. Prapat SINGLE HUMAN didirikan dengan visi menjadi mitra terpercaya dalam industri properti dan konstruksi.'
    },
    {
      year: '2016',
      title: 'Ekspansi Layanan',
      description: 'Meluncurkan layanan konsultasi teknik dan perencanaan infrastruktur yang komprehensif.'
    },
    {
      year: '2018',
      title: 'Penghargaan Pertama',
      description: 'Menerima penghargaan sebagai Kontraktor Terbaik untuk proyek komersial skala menengah.'
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Mengadopsi teknologi modern dalam manajemen proyek dan desain bangunan.'
    },
    {
      year: '2022',
      title: 'Ekspansi Regional',
      description: 'Memperluas jangkauan layanan ke beberapa kota besar di Indonesia.'
    },
    {
      year: '2024',
      title: 'Komitmen Keberlanjutan',
      description: 'Menjadi pelopor dalam konstruksi hijau dan pengembangan properti berkelanjutan.'
    }
  ]

  const certifications = [
    {
      name: 'ISO 9001:2015',
      description: 'Sistem Manajemen Mutu',
      issuer: 'BSI Group Indonesia',
      valid: '2023 - 2026'
    },
    {
      name: 'ISO 14001:2015',
      description: 'Sistem Manajemen Lingkungan',
      issuer: 'BSI Group Indonesia',
      valid: '2023 - 2026'
    },
    {
      name: 'ISO 45001:2018',
      description: 'Sistem Manajemen Kesehatan dan Keselamatan Kerja',
      issuer: 'BSI Group Indonesia',
      valid: '2023 - 2026'
    },
    {
      name: 'SBU Konstruksi',
      description: 'Sertifikat Badan Usaha Jasa Pelaksana Konstruksi',
      issuer: 'LPJK',
      valid: '2022 - 2027'
    },
    {
      name: 'SBU Perencana',
      description: 'Sertifikat Badan Usaha Jasa Perencana Konstruksi',
      issuer: 'LPJK',
      valid: '2022 - 2027'
    },
    {
      name: 'REI Membership',
      description: 'Anggota Asosiasi Real Estate Indonesia',
      issuer: 'REI Pusat',
      valid: '2014 - Sekarang'
    }
  ]

  const values = [
    {
      icon: Handshake,
      title: 'Integritas',
      description: 'Kami berkomitmen pada kejujuran, transparansi, dan etika bisnis yang tinggi dalam setiap interaksi dengan klien dan mitra.'
    },
    {
      icon: TrendingUp,
      title: 'Inovasi',
      description: 'Terus berinovasi dalam teknologi, metode konstruksi, dan solusi properti untuk memberikan nilai terbaik bagi klien.'
    },
    {
      icon: Users,
      title: 'Profesionalisme',
      description: 'Tim kami terdiri dari profesional berpengalaman yang berdedikasi untuk memberikan layanan terbaik.'
    },
    {
      icon: Target,
      title: 'Kualitas',
      description: 'Standar kualitas tertinggi dalam setiap proyek dengan jaminan kepuasan dan keamanan.'
    }
  ]

  const leadership = [
    {
      name: 'Ir. Budi Santoso, MT.',
      position: 'Direktur Utama',
      experience: '20+ tahun pengalaman dalam industri konstruksi dan properti',
      education: 'S1 Teknik Sipil - Institut Teknologi Bandung, S2 Teknik Sipil - Universitas Indonesia'
    },
    {
      name: 'Dra. Ratna Sari, MM.',
      position: 'Direktur Operasional',
      experience: '15+ tahun pengalaman dalam manajemen proyek dan operasional',
      education: 'S1 Arsitektur - Universitas Gadjah Mada, S2 Manajemen - Universitas Indonesia'
    },
    {
      name: 'Ahmad Wijaya, ST., MT.',
      position: 'Direktur Teknik',
      experience: '18+ tahun pengalaman dalam perencanaan dan pengawasan konstruksi',
      education: 'S1 Teknik Sipil - ITS, S2 Teknik Sipil - Institut Teknologi Bandung'
    },
    {
      name: 'Siti Nurhaliza, SE., MM.',
      position: 'Direktur Keuangan',
      experience: '12+ tahun pengalaman dalam keuangan dan manajemen risiko',
      education: 'S1 Akuntansi - Universitas Indonesia, S2 Manajemen Keuangan - Universitas Indonesia'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Tentang PT. Prapat SINGLE HUMAN
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Mitra terpercaya dalam mewujudkan visi pembangunan Indonesia melalui solusi properti, konstruksi, dan infrastruktur yang komprehensif.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="scroll-animate">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Eye className="w-6 h-6 text-accent" />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Visi Kami</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Menjadi perusahaan terkemuka di Indonesia yang menyediakan solusi terintegrasi untuk properti, konstruksi, dan infrastruktur dengan standar kualitas internasional, berlandaskan integritas dan keberlanjutan.
              </p>
            </div>

            <div className="scroll-animate">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-accent" />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Misi Kami</h2>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground leading-relaxed">
                    Memberikan layanan properti, konstruksi, dan infrastruktur yang berkualitas tinggi dengan nilai tambah bagi stakeholder.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground leading-relaxed">
                    Mengembangkan inovasi dan teknologi terkini untuk meningkatkan efisiensi dan keberlanjutan proyek.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground leading-relaxed">
                    Membangun tim profesional yang kompeten dan berintegritas tinggi.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground leading-relaxed">
                    Berkontribusi pada pembangunan berkelanjutan di Indonesia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nilai-Nilai Perusahaan
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Prinsip yang memandu setiap keputusan dan tindakan kami
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="border-border/50 text-center scroll-animate">
                  <CardHeader>
                    <div className="w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                    <CardTitle className="text-xl text-foreground">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Perjalanan Kami
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Sejak 2014, kami terus berkembang dan berinovasi untuk melayani Indonesia lebih baik
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-border"></div>
              {timeline.map((item, index) => (
                <div key={index} className={`flex items-center mb-12 ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                  <div className="w-1/2 pr-8 text-right">
                    <div className={`scroll-animate ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                      <Badge className="bg-accent text-accent-foreground mb-2">{item.year}</Badge>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-accent rounded-full border-4 border-background relative z-10"></div>
                  <div className="w-1/2 pl-8">
                    <div className="scroll-animate"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Tim Pimpinan
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dipimpin oleh profesional berpengalaman dengan dedikasi tinggi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {leadership.map((leader, index) => (
              <Card key={index} className="border-border/50 scroll-animate">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-accent/10 rounded-full flex items-center justify-center">
                      <Users className="w-8 h-8 text-accent" />
                    </div>
                    <div>
                      <CardTitle className="text-xl text-foreground">{leader.name}</CardTitle>
                      <Badge className="bg-accent/20 text-accent-foreground mt-1">{leader.position}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-foreground">Pengalaman</p>
                      <p className="text-sm text-muted-foreground">{leader.experience}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Pendidikan</p>
                      <p className="text-sm text-muted-foreground">{leader.education}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <Certificate className="w-8 h-8 text-accent" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Sertifikasi & Legalitas</h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Terdaftar dan bersertifikasi sesuai standar nasional dan internasional
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <Card key={index} className="border-border/50 hover:shadow-lg transition-all duration-300 scroll-animate">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Award className="w-6 h-6 text-accent" />
                    <CardTitle className="text-lg text-foreground">{cert.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-foreground">{cert.description}</p>
                    <p className="text-sm text-muted-foreground">Penerbit: {cert.issuer}</p>
                    <p className="text-sm text-muted-foreground">Berlaku: {cert.valid}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="corporate-gradient rounded-2xl p-12 text-center text-primary-foreground scroll-animate">
            <Building className="w-16 h-16 text-accent mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Bergabunglah dengan Kami
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Mari bersama-sama membangun Indonesia yang lebih baik melalui solusi properti, konstruksi, dan infrastruktur yang inovatif dan berkelanjutan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-4 text-lg transition-colors duration-200"
              >
                Hubungi Kami
              </a>
              <a
                href="/portfolio"
                className="inline-flex items-center justify-center rounded-lg border border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-semibold px-8 py-4 text-lg transition-colors duration-200"
              >
                Lihat Portfolio
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}