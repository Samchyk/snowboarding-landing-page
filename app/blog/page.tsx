import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import Image from 'next/image'
import { blogPosts, blogImages } from '@/lib/blog-data'
import { ArrowRight } from 'lucide-react'

export default function Blog() {
  // Group posts by category
  const categories = [...new Set(blogPosts.map(post => post.category))]
  
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-20 px-4 bg-card/50 border-b border-border/40">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light text-foreground leading-tight">
              Blog
            </h1>
            <p className="text-xl text-foreground/70 font-light max-w-3xl">
              Cikkek, tippek és tanácsok az síelésről és snowboardingról. Tanulj az legjobb forrásokból.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          {categories.map((category) => {
            const postsInCategory = blogPosts.filter(post => post.category === category)
            return (
              <div key={category} className="mb-16">
                <h2 className="text-3xl font-light text-foreground mb-8">
                  {category}
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {postsInCategory.map((post) => (
                    <Link
                      key={post.id}
                      href={`/blog/${post.id}`}
                      className="group overflow-hidden bg-card border border-border/40 hover:border-accent/50 rounded-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 flex flex-col"
                    >
                      {/* Image */}
                      {blogImages[post.id] && (
                        <div className="relative h-48 w-full overflow-hidden bg-card/50">
                          <Image
                            src={blogImages[post.id]}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                      
                      {/* Content */}
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-lg font-light text-foreground mb-2 group-hover:text-accent transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        
                        <p className="text-foreground/60 font-light text-sm mb-4 line-clamp-3 flex-grow">
                          {post.excerpt}
                        </p>

                        <div className="flex items-center justify-between text-sm">
                          <span className="text-foreground/50 font-light">
                            {post.readTime} perc olvasás
                          </span>
                          <div className="flex items-center gap-2 text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                            Tovább <ArrowRight className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-card/50 border-t border-border/40">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-light text-foreground">
            Szeretnél Több Tartalmakat?
          </h2>
          <p className="text-lg text-foreground/70 font-light">
            Csatlakozz a mi közösségünkhöz és maradj frissítésben az legújabb cikkekről.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-all duration-300"
          >
            Kapcsolat Felvetel
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
