'use client'

import { DetailPageLayout } from '@/components/detail-page-layout'
import { useState } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setSubmitted(false), 5000)
      }
    } catch (error) {
      console.error('Hiba az üzenet küldésekor:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <DetailPageLayout
      title="Kapcsolat"
      subtitle="Szeretnél vel bennünk beszélni? Küldj el egy üzenetet, vagy vegyél fel kapcsolatot az alábbi módokon."
      breadcrumbs={[
        { label: 'Információ', href: '/' }
      ]}
    >
      <div className="space-y-12">

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-light text-foreground mb-8">Küldj Üzenetet</h2>

          {submitted && (
            <div className="mb-6 p-4 bg-primary/10 border border-primary/30 rounded-sm">
              <p className="text-primary text-sm font-light">
                Köszönöm az üzenetedet! Hamarosan válaszolunk.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-light text-foreground mb-2">
                Név
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-card border border-border/40 rounded-sm text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent/50 transition-colors"
                placeholder="Az te neved"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-light text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-card border border-border/40 rounded-sm text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent/50 transition-colors"
                placeholder="a-te@email-ed.hu"
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-light text-foreground mb-2">
                Tárgy
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-card border border-border/40 rounded-sm text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent/50 transition-colors"
                placeholder="Mit akarok beszélni?"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-light text-foreground mb-2">
                Üzenet
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-card border border-border/40 rounded-sm text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent/50 transition-colors resize-none"
                placeholder="Az te üzented..."
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed font-light"
            >
              {isLoading ? 'Küldés...' : 'Üzenet Küldése'}
            </button>
          </form>
        </div>

        <div className="bg-card/50 border border-border/40 p-8 rounded-sm">
          <h3 className="text-xl font-light text-foreground mb-4">Gyakori Kérdések</h3>
          <p className="text-foreground/70 font-light">
            Az válaszideje általában 24-48 óra. Összekölt nálunk az ésszerű megjegyzésekért és kérdésekért. Az szpámot azonnal törlünk.
          </p>
        </div>
      </div>
    </DetailPageLayout>
  )
}
