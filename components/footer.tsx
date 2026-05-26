import Link from 'next/link'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border/40 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-accent font-light tracking-widest mb-4">Hungarysnowboard</h3>
            <p className="text-sm text-foreground/60 font-light leading-relaxed">
              Premium magyar síelési és snowboard felület. Fedezd fel a téli sportok világát.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-light text-foreground mb-4 text-sm">Linkek</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-foreground/60 hover:text-accent transition-colors">Kezdőlap</Link></li>
              <li><Link href="/about" className="text-sm text-foreground/60 hover:text-accent transition-colors">Tudnivalók</Link></li>
              <li><Link href="/blog" className="text-sm text-foreground/60 hover:text-accent transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-sm text-foreground/60 hover:text-accent transition-colors">Kapcsolat</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-light text-foreground mb-4 text-sm">Kategóriák</h4>
            <ul className="space-y-2">
              <li><Link href="/disciplines" className="text-sm text-foreground/60 hover:text-accent transition-colors">Diszciplínák</Link></li>
              <li><Link href="/learning" className="text-sm text-foreground/60 hover:text-accent transition-colors">Tanulás</Link></li>
              <li><Link href="/equipment" className="text-sm text-foreground/60 hover:text-accent transition-colors">Felszerelés</Link></li>
              <li><Link href="/safety" className="text-sm text-foreground/60 hover:text-accent transition-colors">Biztonság</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-light text-foreground mb-4 text-sm">Jogi</h4>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="text-sm text-foreground/60 hover:text-accent transition-colors">Adatvédelem</Link></li>
              <li><Link href="/cookies" className="text-sm text-foreground/60 hover:text-accent transition-colors">Sütik</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border/40 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-foreground/50">
          <p>&copy; {currentYear} Hungarysnowboard. info@hungarysnowboard.com</p>
          <p className="mt-4 md:mt-0">Készült passion-nal a téli sportok szerelmeseinek.</p>
        </div>
      </div>
    </footer>
  )
}
