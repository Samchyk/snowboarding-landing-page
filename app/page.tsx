import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { ArrowRight, Zap, Shield, Users } from 'lucide-react'

export default function Home() {
  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Dinamikus Tanulás',
      description: 'Fedezd fel a modern sítechnikákat és fejleszd készségeidet profi tanácsokkal.'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Biztonság Elsősorban',
      description: 'Tanulj meg biztosan síelni. Teljes útmutató a legfontosabb biztonsági tippekhez.'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Közösség',
      description: 'Csatlakozz az alpesi sportok szerelmeseinek világméretű közösségéhez.'
    }
  ]

  const categories = [
    { title: 'Diszciplínák', description: 'Fedezd fel a síelés különféle stílusait', href: '/disciplines' },
    { title: 'Tanulás', description: 'Kezdj el síelni vagy fejleszd továbbá készségeidet', href: '/learning' },
    { title: 'Felszerelés', description: 'Teljes útmutató a megfelelő felszereléshez', href: '/equipment' },
    { title: 'Biztonság', description: 'Alapvető biztonsági szabályok és tippek', href: '/safety' },
    { title: 'Fizikai Edzés', description: 'Edzési programok sísporthoz', href: '/fitness' },
    { title: 'Történelem', description: 'Felfedezd a síelés gazdag történetét', href: '/history' }
  ]

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Cinematic Hero Section */}
      <section className="relative w-full h-screen overflow-hidden">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/hero-snowboard.jpg)',
            backgroundPosition: 'center 30%'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background/90" />
        </div>

        {/* Hero Content */}
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center space-y-8 px-4 max-w-3xl mx-auto">
            <div className="space-y-4">
              <p className="text-accent text-sm font-light tracking-widest uppercase">A Téli Sport Közösség</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light text-foreground leading-tight">
                Szágulj az Alpok Közül
              </h1>
              <p className="text-xl text-foreground/80 font-light max-w-2xl mx-auto">
                Fedezd fel a síelés és snowboarding világát. Tanulj, növekedj, és éld meg a téli abentúra csúcsát.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                href="/disciplines"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Fedezz Fel <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/learning"
                className="px-8 py-3 border border-accent/50 text-accent rounded-sm hover:bg-accent/10 transition-all duration-300"
              >
                Kezdj El Tanulni
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border border-accent/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-accent rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <p className="text-accent text-sm font-light tracking-widest uppercase mb-4">Miért Bennünk?</p>
            <h2 className="text-4xl font-light text-foreground">Amit Kínálunk</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {features.map((feature, idx) => (
              <div key={idx} className="group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center text-primary flex-shrink-0 group-hover:text-accent transition-colors">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-light text-foreground mb-2">{feature.title}</h3>
                    <p className="text-foreground/60 font-light leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <p className="text-accent text-sm font-light tracking-widest uppercase mb-4">Felfedezni Való</p>
            <h2 className="text-4xl font-light text-foreground">Kategóriák</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, idx) => (
              <Link
                key={idx}
                href={category.href}
                className="group p-6 bg-card border border-border/40 hover:border-accent/50 rounded-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
              >
                <h3 className="text-lg font-light text-foreground mb-2 group-hover:text-accent transition-colors">
                  {category.title}
                </h3>
                <p className="text-foreground/60 font-light text-sm mb-4">{category.description}</p>
                <div className="flex items-center gap-2 text-accent text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Tovább <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-card/50 border-y border-border/40">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-light text-foreground">
            Kész az Abentúrára?
          </h2>
          <p className="text-lg text-foreground/70 font-light">
            Fedezz fel minden, amit tudnod kell a síelésről és snowboardingról. Kezdj el felfedezni ma.
          </p>
          <Link
            href="/blog"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-all duration-300"
          >
            Olvass Blog Cikkeket
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
