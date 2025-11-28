import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, Users, Shield, AlertTriangle, Scale, Clock, Ban, CheckCircle } from 'lucide-react'

export default function TermsPage() {
  const lastUpdated = "15 Desember 2024"

  const sections = [
    {
      icon: FileText,
      title: "Penerimaan Syarat dan Ketentuan",
      content: [
        {
          subtitle: "Kesepakatan Mengikat",
          description: "Dengan mengakses dan menggunakan website PT. Prapat SINGLE HUMAN, Anda setuju untuk terikat oleh Syarat dan Ketentuan ini. Jika Anda tidak setuju dengan syarat-syarat ini, jangan gunakan website kami."
        },
        {
          subtitle: "Perubahan Syarat",
          description: "Kami berhak mengubah syarat dan ketentuan ini kapan saja. Perubahan akan berlaku efektif segera setelah dipublikasikan di website. Penggunaan berkelanjutan website Anda constitutes acceptance dari perubahan tersebut."
        },
        {
          subtitle: "Usia Pengguna",
          description: "Website ini ditujukan untuk pengguna yang berusia minimal 18 tahun atau telah mencapai usia dewasa menurut hukum yang berlaku di yurisdiksi Anda."
        }
      ]
    },
    {
      icon: Users,
      title: "Hak dan Kewajiban Pengguna",
      content: [
        {
          subtitle: "Penggunaan yang Diizinkan",
          description: "Anda dapat menggunakan website kami untuk tujuan informasi, komunikasi bisnis, dan layanan yang disediakan secara sah sesuai dengan syarat dan ketentuan yang berlaku."
        },
        {
          subtitle: "Kewajiban Pengguna",
          description: "Anda setuju untuk: (a) memberikan informasi yang akurat dan lengkap; (b) tidak memberikan informasi palsu atau menyesatkan; (c) memperbarui informasi Anda jika ada perubahan; (d) menjaga kerahasiaan akun Anda."
        },
        {
          subtitle: "Larangan Penggunaan",
          description: "Dilarang keras menggunakan website untuk: (a) aktivitas ilegal atau tidak sah; (b) mengirimkan virus atau malware; (c) spam atau unsolicited communications; (d) pelanggaran hak kekayaan intelektual; (e) pengumpulan data tanpa izin."
        }
      ]
    },
    {
      icon: Shield,
      title: "Layanan dan Produk",
      content: [
        {
          subtitle: "Deskripsi Layanan",
          description: "PT. Prapat SINGLE HUMAN menyediakan layanan realtor & properti, konstruksi & sipil, infrastruktur & perencanaan proyek, pengembangan lahan & housing project, serta konsultasi teknik & perencanaan bangunan."
        },
        {
          subtitle: "Ketersediaan Layanan",
          description: "Kami berusaha keras untuk menjaga ketersediaan layanan 24/7, namun tidak menjamin 100% uptime. Pemeliharaan terjadwal akan diinformasikan sebelumnya jika memungkinkan."
        },
        {
          subtitle: "Perubahan Layanan",
          description: "Kami berhak mengubah, menangguhkan, atau menghentikan layanan kapan saja dengan atau tanpa pemberitahuan sebelumnya."
        }
      ]
    },
    {
      icon: AlertTriangle,
      title: "Batasan Tanggung Jawab",
      content: [
        {
          subtitle: "Penafian Jaminan",
          description: "Website dan layanan kami disediakan 'sebagaimana adanya' tanpa jaminan tersurat maupun tersirat, termasuk jaminan kecocokan untuk tujuan tertentu atau non-infringement."
        },
        {
          subtitle: "Batasan Kerugian",
          description: "Dalam keadaan apa pun, PT. Prapat SINGLE HUMAN tidak bertanggung jawab atas kerugian tidak langsung, insidental, khusus, atau konsekuensial yang timbul dari penggunaan website kami."
        },
        {
          subtitle: "Force Majeure",
          description: "Kami tidak bertanggung jawab atas kegagalan kinerja yang disebabkan oleh keadaan di luar kendali kami, termasuk tetapi tidak terbatas pada bencana alam, perang, tindakan pemerintah, atau pemogokan."
        }
      ]
    },
    {
      icon: Scale,
      title: "Hak Kekayaan Intelektual",
      content: [
        {
          subtitle: "Konten Website",
          description: "Semua konten di website ini, termasuk teks, gambar, logo, desain, dan materi lainnya dilindungi oleh hak cipta dan merek dagang milik PT. Prapat SINGLE HUMAN atau pihak ketiga yang berwenang."
        },
        {
          subtitle: "Penggunaan Terbatas",
          description: "Anda diperbolehkan melihat, menyalin, dan mencetak konten dari website hanya untuk penggunaan pribadi dan non-komersial. Penggunaan komersial atau distribusi ulang memerlukan izin tertulis dari kami."
        },
        {
          subtitle: "Merek Dagang",
          description: "Nama PT. Prapat SINGLE HUMAN, logo, dan merek dagang lainnya adalah milik perusahaan dan tidak boleh digunakan tanpa izin tertulis."
        }
      ]
    },
    {
      icon: Clock,
      title: "Privasi dan Data Pribadi",
      content: [
        {
          subtitle: "Kebijakan Privasi",
          description: "Penggunaan data pribadi Anda diatur oleh Kebijakan Privasi kami yang terpisah. Dengan menggunakan website ini, Anda menyetujui pengumpulan dan penggunaan data sesuai dengan kebijakan tersebut."
        },
        {
          subtitle: "Cookie dan Tracking",
          description: "Kami menggunakan cookie dan teknologi pelacakan lainnya untuk meningkatkan pengalaman pengguna dan menganalisis penggunaan website. Anda dapat mengatur preferensi cookie melalui pengaturan browser."
        },
        {
          subtitle: "Keamanan Data",
          description: "Kami menerapkan langkah-langkah keamanan yang wajar untuk melindungi data pribadi Anda, namun tidak dapat menjamin keamanan absolut transmisi data melalui internet."
        }
      ]
    },
    {
      icon: Ban,
      title: "Pelanggaran dan Terminasi",
      content: [
        {
          subtitle: "Pelanggaran Syarat",
          description: "Pelanggaran terhadap syarat dan ketentuan ini dapat mengakibatkan: (a) peringatan tertulis; (b) penangguhan sementara akses; (c) terminasi permanen akses; (d) tindakan hukum yang sesuai."
        },
        {
          subtitle: "Terminasi oleh Pengguna",
          description: "Anda dapat berhenti menggunakan website kami kapan saja dengan menghentikan akses dan menghapus akun Anda jika ada."
        },
        {
          subtitle: "Efek Terminasi",
          description: "Setelah terminasi, hak Anda untuk menggunakan website dan layanan akan segera berakhir, namun ketentuan yang secara wajar bertahan akan tetap berlaku."
        }
      ]
    },
    {
      icon: CheckCircle,
      title: "Jaminan dan Representasi",
      content: [
        {
          subtitle: "Jaminan Pengguna",
          description: "Dengan menggunakan website ini, Anda menjamin bahwa: (a) Anda berusia minimal 18 tahun; (b) Anda memiliki kapasitas hukum untuk terikat kontrak; (c) Anda akan mematuhi semua syarat dan ketentuan."
        },
        {
          subtitle: "Representasi Perusahaan",
          description: "PT. Prapat SINGLE HUMAN menyatakan bahwa kami adalah entitas bisnis yang sah dan berlisensi untuk menyediakan layanan yang diiklankan di website ini."
        },
        {
          subtitle: "Akurasi Informasi",
          description: "Kami berusaha keras untuk menyediakan informasi yang akurat dan terkini, namun tidak menjamin bahwa semua informasi di website ini bebas dari kesalahan atau ketidakakuratan."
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
              <FileText className="w-10 h-10 text-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Syarat & Ketentuan
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Syarat dan ketentuan penggunaan website PT. Prapat SINGLE HUMAN, hak dan kewajiban pengguna, serta peraturan yang berlaku.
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
                    Selamat datang di website PT. Prapat SINGLE HUMAN. Syarat dan Ketentuan ini mengatur penggunaan website dan layanan yang kami sediakan. Dengan mengakses atau menggunakan website kami, Anda setuju untuk terikat oleh syarat-syarat ini.
                  </p>
                  <p>
                    Website ini dimiliki dan dioperasikan oleh PT. Prapat SINGLE HUMAN, perusahaan yang bergerak di bidang realtor & properti, konstruksi & sipil, infrastruktur & perencanaan proyek, pengembangan lahan & housing project, serta konsultasi teknik & perencanaan bangunan.
                  </p>
                  <p>
                    Harap baca Syarat dan Ketentuan ini dengan cermat. Jika Anda tidak setuju dengan bagian mana pun dari syarat ini, Anda tidak boleh menggunakan website kami.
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

      {/* Governing Law */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-border/50 scroll-animate">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">Hukum yang Berlaku dan Penyelesaian Sengketa</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6 text-muted-foreground">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Hukum yang Berlaku</h3>
                    <p className="leading-relaxed">
                      Syarat dan Ketentuan ini diatur oleh dan ditafsirkan sesuai dengan hukum Republik Indonesia. Setiap sengketa yang timbul dari atau berhubungan dengan syarat dan ketentuan ini akan diselesaikan sesuai dengan hukum Indonesia.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Yurisdiksi</h3>
                    <p className="leading-relaxed">
                      Anda setuju bahwa pengadilan di Jakarta, Indonesia memiliki yurisdiksi eksklusif untuk menangani setiap klaim atau sengketa yang timbul dari penggunaan website kami.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Penyelesaian Sengketa</h3>
                    <p className="leading-relaxed">
                      Kami berkomitmen untuk menyelesaikan sengketa secara damai. Jika terjadi sengketa, kami akan terlebih dahulu mencoba menyelesaikannya melalui negosiasi yang baik selama 30 hari sebelum mengambil tindakan hukum lebih lanjut.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-border/50 scroll-animate">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">Informasi Kontak</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan ini atau memerlukan informasi lebih lanjut, silakan hubungi kami:
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Legal Department</h3>
                      <div className="space-y-2 text-muted-foreground">
                        <p><strong>Email:</strong> legal@prapatsh.com</p>
                        <p><strong>Telepon:</strong> +62 877-7688-9913</p>
                        <p><strong>Alamat:</strong> Jalan Karang Anyar Permai LV No. 55, Jakarta 10740</p>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Customer Service</h3>
                      <div className="space-y-2 text-muted-foreground">
                        <p><strong>Email:</strong> support@prapatsh.com</p>
                        <p><strong>WhatsApp:</strong> +62 877-7688-9913</p>
                        <p><strong>Jam Operasional:</strong> Senin - Jumat, 08:00 - 17:00 WIB</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final Agreement */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-border/50 scroll-animate">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">Persetujuan Akhir</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-muted-foreground">
                  <p className="leading-relaxed">
                    Dengan melanjutkan penggunaan website PT. Prapat SINGLE HUMAN, Anda mengkonfirmasi bahwa Anda telah membaca, memahami, dan menyetujui untuk terikat oleh Syarat dan Ketentuan ini, serta Kebijakan Privasi kami.
                  </p>
                  <p className="leading-relaxed">
                    Jika Anda tidak setuju dengan bagian mana pun dari syarat ini, harap segera berhenti menggunakan website kami. PT. Prapat SINGLE HUMAN berhak untuk mengubah syarat dan ketentuan ini kapan saja tanpa pemberitahuan sebelumnya.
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