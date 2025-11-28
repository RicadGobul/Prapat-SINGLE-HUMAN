'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Phone, Mail, MapPin, Clock, Building, Send, MessageSquare, User, Briefcase } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: ''
      })
    }, 3000)
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Alamat Kantor',
      details: [
        'Jalan Karang Anyar Permai LV No. 55 Blok A1 No. 1',
        'Sawah Besar, RT.1/RW.12, Karang Anyar',
        'Kecamatan Sawah Besar, Kota Jakarta',
        'Daerah Khusus Ibukota Jakarta, 10740'
      ]
    },
    {
      icon: Phone,
      title: 'Kontak Telepon',
      details: [
        '+62 877-7688-9913 (WhatsApp)',
        '+62 21-1234-5678 (Kantor)',
        '+62 21-1234-5679 (Fax)'
      ]
    },
    {
      icon: Mail,
      title: 'Email',
      details: [
        'info@prapatsh.com',
        'marketing@prapatsh.com',
        'support@prapatsh.com'
      ]
    },
    {
      icon: Clock,
      title: 'Jam Operasional',
      details: [
        'Senin - Jumat: 08:00 - 17:00',
        'Sabtu: 08:00 - 15:00',
        'Minggu & Hari Libur: Tutup'
      ]
    }
  ]

  const services = [
    'Penjualan & Pembelian Properti',
    'Jasa Konstruksi & Renovasi',
    'Konsultasi Teknik & Sipil',
    'Perencanaan Infrastruktur',
    'Pengembangan Lahan'
  ]

  const branches = [
    {
      city: 'Jakarta Pusat',
      address: 'Jalan Karang Anyar Permai LV No. 55',
      phone: '+62 21-1234-5678',
      email: 'jakarta@prapatsh.com'
    },
    {
      city: 'Surabaya',
      address: 'Jalan Raya Darmo No. 123',
      phone: '+62 31-1234-5678',
      email: 'surabaya@prapatsh.com'
    },
    {
      city: 'Bandung',
      address: 'Jalan Sukajadi No. 456',
      phone: '+62 22-1234-5678',
      email: 'bandung@prapatsh.com'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Hubungi Kami
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Siap membantu mewujudkan proyek properti, konstruksi, dan infrastruktur Anda. Hubungi kami untuk konsultasi gratis.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <Card key={index} className="border-border/50 text-center scroll-animate">
                  <CardHeader>
                    <div className="w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                    <CardTitle className="text-lg text-foreground">{info.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-1">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-sm text-muted-foreground">{detail}</p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="scroll-animate">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground flex items-center">
                    <MessageSquare className="w-6 h-6 text-accent mr-3" />
                    Kirim Pesan
                  </CardTitle>
                  <CardDescription className="text-lg">
                    Isi formulir di bawah ini dan tim kami akan segera menghubungi Anda.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isSubmitted ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Send className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">Pesan Terkirim!</h3>
                      <p className="text-muted-foreground">Terima kasih telah menghubungi kami. Tim kami akan segera merespons pesan Anda.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                            Nama Lengkap *
                          </label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                            <Input
                              id="name"
                              name="name"
                              type="text"
                              required
                              value={formData.name}
                              onChange={handleInputChange}
                              className="pl-10"
                              placeholder="John Doe"
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                            Email *
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              required
                              value={formData.email}
                              onChange={handleInputChange}
                              className="pl-10"
                              placeholder="john@example.com"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                            Nomor Telepon *
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                            <Input
                              id="phone"
                              name="phone"
                              type="tel"
                              required
                              value={formData.phone}
                              onChange={handleInputChange}
                              className="pl-10"
                              placeholder="+62 812-3456-7890"
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                            Perusahaan
                          </label>
                          <div className="relative">
                            <Briefcase className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                            <Input
                              id="company"
                              name="company"
                              type="text"
                              value={formData.company}
                              onChange={handleInputChange}
                              className="pl-10"
                              placeholder="PT. Example"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                          Layanan yang Dibutuhkan
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        >
                          <option value="">Pilih Layanan</option>
                          {services.map((service) => (
                            <option key={service} value={service}>{service}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                          Pesan *
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Jelaskan kebutuhan proyek Anda secara detail..."
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin mr-2"></div>
                            Mengirim...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Kirim Pesan
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Map & Quick Contact */}
            <div className="space-y-8">
              {/* Google Maps */}
              <div className="scroll-animate">
                <Card className="border-border/50 overflow-hidden">
                  <CardHeader>
                    <CardTitle className="text-xl text-foreground flex items-center">
                      <MapPin className="w-5 h-5 text-accent mr-2" />
                      Lokasi Kami
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613507864!3d-6.194741395493371!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5390917b759%3A0x6b45e67356080477!2sMonas!5e0!3m2!1sen!2sid!4v1234567890"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="PT. Prapat SINGLE HUMAN Location"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Contact */}
              <div className="scroll-animate">
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="text-xl text-foreground">Kontak Cepat</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold">
                        <Phone className="w-4 h-4 mr-2" />
                        +62 877-7688-9913 (WhatsApp)
                      </Button>
                      <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold">
                        <Mail className="w-4 h-4 mr-2" />
                        info@prapatsh.com
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branch Offices */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Kantor Cabang
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Kami hadir di beberapa kota besar untuk melayani Anda lebih baik
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {branches.map((branch, index) => (
              <Card key={index} className="border-border/50 scroll-animate">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Building className="w-6 h-6 text-accent" />
                    <CardTitle className="text-xl text-foreground">{branch.city}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{branch.address}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{branch.phone}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{branch.email}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="corporate-gradient rounded-2xl p-12 text-center text-primary-foreground scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Siap Memulai Proyek Anda?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Tim profesional kami siap membantu mewujudkan visi properti dan konstruksi Anda. Konsultasi gratis tanpa biaya.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                <Phone className="w-4 h-4 mr-2" />
                Hubungi Sekarang
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-semibold">
                Jadwalkan Konsultasi
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}