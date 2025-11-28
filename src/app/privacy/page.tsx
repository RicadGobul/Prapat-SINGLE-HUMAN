import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Shield, Eye, Lock, Database, ShieldCheck, Cookie, Globe, AlertCircle } from 'lucide-react'

export default function PrivacyPolicyPage() {
  const lastUpdated = "15 Desember 2024"

  const sections = [
    {
      icon: Eye,
      title: "Informasi yang Kami Kumpulkan",
      content: [
        {
          subtitle: "Informasi Identitas Pribadi",
          description: "Nama lengkap, alamat email, nomor telepon, alamat fisik, dan informasi identifikasi lainnya yang Anda berikan secara sukarela melalui formulir kontak, pendaftaran, atau komunikasi lainnya."
        },
        {
          subtitle: "Informasi Teknis",
          description: "Alamat IP, jenis browser, sistem operasi, waktu akses, dan informasi teknis lainnya yang dikumpulkan secara otomatis untuk keamanan dan analisis penggunaan website."
        },
        {
          subtitle: "Informasi Penggunaan",
          description: "Halaman yang dikunjungi, waktu yang dihabiskan, klik, dan perilaku pengguna lainnya untuk meningkatkan pengalaman pengguna dan kualitas layanan."
        },
        {
          subtitle: "Informasi Komunikasi",
          description: "Konten komunikasi Anda dengan kami, termasuk email, panggilan telepon, dan pesan lainnya untuk keperluan layanan pelanggan."
        }
      ]
    },
    {
      icon: Lock,
      title: "Cara Kami Menggunakan Informasi",
      content: [
        {
          subtitle: "Penyediaan Layanan",
          description: "Untuk memproses permintaan Anda, menyediakan layanan yang diminta, dan mengelola hubungan bisnis dengan Anda."
        },
        {
          subtitle: "Komunikasi",
          description: "Untuk menghubungi Anda terkait permintaan, memberikan informasi layanan, dan mengirimkan materi pemasaran yang relevan (dengan persetujuan Anda)."
        },
        {
          subtitle: "Peningkatan Layanan",
          description: "Untuk menganalisis penggunaan website, meningkatkan kualitas layanan, dan mengembangkan produk dan layanan baru."
        },
        {
          subtitle: "Kepatuhan Hukum",
          description: "Untuk mematuhi kewajiban hukum, melindungi hak-hak kami, dan mencegah aktivitas ilegal atau penyalahgunaan layanan."
        }
      ]
    },
    {
      icon: Database,
      title: "Basis Hukum Pemrosesan Data (GDPR)",
      content: [
        {
          subtitle: "Persetujuan (Artikel 6(1)(a))",
          description: "Kami memproses data Anda berdasarkan persetujuan eksplisit yang Anda berikan melalui formulir atau kegiatan lainnya."
        },
        {
          subtitle: "Kontrak (Artikel 6(1)(b))",
          description: "Pemrosesan data yang diperlukan untuk pelaksanaan kontrak layanan antara Anda dan PT. Prapat SINGLE HUMAN."
        },
        {
          subtitle: "Kewajiban Hukum (Artikel 6(1)(c))",
          description: "Pemrosesan data yang diperlukan untuk kepatuhan terhadap kewajiban hukum dan peraturan yang berlaku."
        },
        {
          subtitle: "Kepentingan Legitim (Artikel 6(1)(f))",
          description: "Pemrosesan data yang diperlukan untuk kepentingan legitim kami yang seimbang dengan hak dan kebebasan Anda."
        }
      ]
    },
    {
      icon: ShieldCheck,
      title: "Hak-Hak Anda (GDPR)",
      content: [
        {
          subtitle: "Hak Akses (Artikel 15)",
          description: "Hak untuk meminta salinan data pribadi yang kami simpan tentang Anda dan informasi tentang bagaimana kami menggunakannya."
        },
        {
          subtitle: "Hak Koreksi (Artikel 16)",
          description: "Hak untuk memperbaiki data pribadi yang tidak akurat atau tidak lengkap yang kami simpan tentang Anda."
        },
        {
          subtitle: "Hak Penghapusan (Artikel 17)",
          description: "Hak untuk meminta penghapusan data pribadi Anda dalam keadaan tertentu (Right to be Forgotten)."
        },
        {
          subtitle: "Hak Pembatasan (Artikel 18)",
          description: "Hak untuk membatasi pemrosesan data pribadi Anda dalam keadaan tertentu."
        },
        {
          subtitle: "Hak Portabilitas Data (Artikel 20)",
          description: "Hak untuk menerima data pribadi Anda dalam format terstruktur dan dapat digunakan secara umum."
        },
        {
          subtitle: "Hak Menolak (Artikel 21)",
          description: "Hak untuk menolak pemrosesan data pribadi Anda untuk tujuan pemasaran langsung atau kepentingan legitim lainnya."
        }
      ]
    },
    {
      icon: Cookie,
      title: "Cookie dan Teknologi Pelacakan",
      content: [
        {
          subtitle: "Cookie Esensial",
          description: "Cookie yang diperlukan untuk pengoperasian website dasar, seperti keamanan, jaringan, dan aksesibilitas."
        },
        {
          subtitle: "Cookie Kinerja",
          description: "Cookie yang membantu kami memahami bagaimana pengunjung berinteraksi dengan website kami dengan mengumpulkan dan melaporkan informasi secara anonim."
        },
        {
          subtitle: "Cookie Fungsionalitas",
          description: "Cookie yang memungkinkan website mengingat pilihan Anda dan menyediakan fitur yang lebih personal."
        },
        {
          subtitle: "Cookie Pemasaran",
          description: "Cookie yang digunakan untuk menampilkan iklan yang relevan bagi Anda dan kepentingan pemasaran lainnya."
        }
      ]
    },
    {
      icon: Shield,
      title: "Keamanan Data",
      content: [
        {
          subtitle: "Enkripsi Data",
          description: "Semua data pribadi dienkripsi menggunakan protokol SSL/TLS selama transmisi dan disimpan dengan enkripsi di server kami."
        },
        {
          subtitle: "Akses Terbatas",
          description: "Hanya personel yang berwenang yang memiliki akses ke data pribadi Anda dan hanya untuk tujuan yang sah."
        },
        {
          subtitle: "Audit Keamanan",
          description: "Kami melakukan audit keamanan berkala untuk memastikan integritas dan kerahasiaan data Anda."
        },
        {
          subtitle: "Backup dan Recovery",
          description: "Sistem backup dan pemulihan data yang andal untuk mencegah kehilangan data akibat insiden teknis."
        }
      ]
    },
    {
      icon: Globe,
      title: "Transfer Data Internasional",
      content: [
        {
          subtitle: "Transfer dalam EEA",
          description: "Data pribadi Anda mungkin ditransfer ke dan diproses di negara-negara di luar European Economic Area (EEA) dengan jaminan keamanan yang sesuai."
        },
        {
          subtitle: "Mekanisme Perlindungan",
          description: "Kami menggunakan Standard Contractual Clauses (SCC) dan mekanisme transfer data lainnya yang disetujui oleh GDPR."
        },
        {
          subtitle: "Kepatuhan Lokal",
          description: "Semua transfer data mematuhi peraturan perlindungan data lokal dan internasional yang berlaku."
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-10 h-10 text-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Kebijakan Privasi
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Kebijakan privasi PT. Prapat SINGLE HUMAN yang mematuhi standar internasional GDPR dan melindungi data pribadi Anda.
            </p>
            <p className="text-lg text-primary-foreground/80 mt-4">
              Terakhir diperbarui: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-border/50 scroll-animate">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">Pendahuluan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                  <p>
                    PT. Prapat SINGLE HUMAN ("kami", "perusahaan") berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, melindungi, dan membagikan informasi pribadi Anda saat Anda menggunakan website kami.
                  </p>
                  <p>
                    Kebijakan ini dirancang untuk mematuhi General Data Protection Regulation (GDPR) Uni Europe, Undang-Undang Informasi dan Transaksi Elektronik Indonesia, dan peraturan perlindungan data lainnya yang berlaku.
                  </p>
                  <p>
                    Dengan menggunakan website kami, Anda menyetujui praktik-praktik yang dijelaskan dalam kebijakan ini. Jika Anda tidak setuju dengan praktik ini, harap jangan menggunakan website kami.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            {sections.map((section, index) => {
              const Icon = section.icon
              return (
                <div key={index} className="scroll-animate">
                  <Card className="border-border/50">
                    <CardHeader>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                          <Icon className="w-6 h-6 text-accent" />
                        </div>
                        <CardTitle className="text-2xl text-foreground">{section.title}</CardTitle>
                      </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {section.content.map((item, idx) => (
                      <div key={idx}>
                        <h3 className="text-lg font-semibold text-foreground mb-2">{item.subtitle}</h3>
                        <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-border/50 scroll-animate">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <AlertCircle className="w-8 h-8 text-accent" />
                  <CardTitle className="text-2xl text-foreground">Hubungi Kami untuk Privasi Data</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau ingin menggunakan hak-hak privasi Anda, silakan hubungi kami melalui:
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Data Protection Officer</h3>
                      <div className="space-y-2 text-muted-foreground">
                        <p><strong>Email:</strong> privacy@prapatsh.com</p>
                        <p><strong>Telepon:</strong> +62 877-7688-9913</p>
                        <p><strong>Alamat:</strong> Jalan Karang Anyar Permai LV No. 55, Jakarta 10740</p>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Waktu Respons</h3>
                      <div className="space-y-2 text-muted-foreground">
                        <p>• Permintaan akses data: 30 hari</p>
                        <p>• Permintaan koreksi: 15 hari</p>
                        <p>• Permintaan penghapusan: 30 hari</p>
                        <p>• Keluhan privasi: 7 hari kerja</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-accent/10 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-3">Hak Mengajukan Keluhan</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Jika Anda merasa hak privasi Anda telah dilanggar, Anda berhak mengajukan keluhan kepada otoritas perlindungan data di yurisdiksi Anda. Untuk Indonesia, Anda dapat menghubungi Komisi Informasi dan Transaksi Elektronik.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Changes to Policy */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-border/50 scroll-animate">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">Perubahan Kebijakan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu untuk mencerminkan perubahan dalam praktik kami atau perubahan dalam hukum yang berlaku. Versi terbaru akan selalu tersedia di website kami.
                  </p>
                  <p>
                    Perubahan signifikan akan diberitahukan kepada Anda melalui email atau pemberitahuan di website kami sebelum perubahan tersebut berlaku. Kami menyarankan Anda untuk meninjau kebijakan ini secara berkala.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}