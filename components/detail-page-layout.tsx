'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

interface DetailPageProps {
  title: string
  subtitle?: string
  breadcrumbs?: Array<{ label: string; href: string }>
  children: React.ReactNode
  heroImageUrl?: string
}

export function DetailPageLayout({
  title,
  breadcrumbs,
  children,
}: DetailPageProps) {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-card/50 border-b border-border/40">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumbs */}
          {breadcrumbs && breadcrumbs.length > 0 && (
            <div className="flex items-center gap-2 mb-8 text-sm">
              <Link href="/" className="text-foreground/60 hover:text-accent transition-colors">
                Kezdőlap
              </Link>
              {breadcrumbs.map((crumb, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-foreground/40" />
                  <Link
                    href={crumb.href}
                    className="text-foreground/60 hover:text-accent transition-colors"
                  >
                    {crumb.label}
                  </Link>
                </div>
              ))}
            </div>
          )}

          {/* Hero Content */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-foreground leading-tight">
              {title}
            </h1>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto prose prose-invert max-w-none">
          {children}
        </div>
      </section>

      <Footer />
    </main>
  )
}
