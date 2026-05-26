import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import Image from 'next/image'
import { blogPosts, blogImages } from '@/lib/blog-data'
import { ChevronRight, ArrowLeft } from 'lucide-react'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.id,
  }))
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = blogPosts.find(p => p.id === slug)

  if (!post) {
    notFound()
  }

  const heroImage = blogImages[post.id]

  // Get related posts
  const relatedPosts = blogPosts
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3)

  // Get post index for navigation
  const postIndex = blogPosts.findIndex(p => p.id === post.id)
  const prevPost = postIndex > 0 ? blogPosts[postIndex - 1] : null
  const nextPost = postIndex < blogPosts.length - 1 ? blogPosts[postIndex + 1] : null

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-20 px-4 bg-card/50 border-b border-border/40">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 mb-8 text-sm">
            <Link href="/" className="text-foreground/60 hover:text-accent transition-colors">
              Kezdőlap
            </Link>
            <ChevronRight className="w-4 h-4 text-foreground/40" />
            <Link href="/blog" className="text-foreground/60 hover:text-accent transition-colors">
              Blog
            </Link>
            <ChevronRight className="w-4 h-4 text-foreground/40" />
            <span className="text-foreground/60">{post.category}</span>
          </div>

          {/* Post Header */}
          <div className="space-y-4">
            <div className="inline-block">
              <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-light tracking-widest uppercase rounded-sm">
                {post.category}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-foreground leading-tight">
              {post.title}
            </h1>
            <p className="text-lg text-foreground/70 font-light">
              {post.excerpt}
            </p>
            <div className="flex items-center gap-4 text-sm text-foreground/60 pt-4">
              <span>{post.readTime} perc olvasás</span>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      {heroImage && (
        <section className="px-4 pt-8">
          <div className="max-w-4xl mx-auto">
            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-sm bg-card/50">
              <Image
                src={heroImage}
                alt={post.title}
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* Blog Post Content */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <article className="prose prose-invert max-w-none">
            <div className="whitespace-pre-wrap text-foreground/70 font-light leading-relaxed">
              {post.content}
            </div>
          </article>
        </div>
      </section>

      {/* Navigation */}
      {(prevPost || nextPost) && (
        <section className="py-12 px-4 border-t border-border/40">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {prevPost && (
                <Link
                  href={`/blog/${prevPost.id}`}
                  className="group p-6 bg-card border border-border/40 hover:border-accent/50 rounded-sm transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <ArrowLeft className="w-5 h-5 text-accent flex-shrink-0 mt-1 group-hover:-translate-x-1 transition-transform" />
                    <div>
                      <p className="text-xs text-foreground/50 mb-1">Előző Cikk</p>
                      <p className="text-foreground group-hover:text-accent transition-colors font-light line-clamp-2">
                        {prevPost.title}
                      </p>
                    </div>
                  </div>
                </Link>
              )}
              {nextPost && (
                <Link
                  href={`/blog/${nextPost.id}`}
                  className="group p-6 bg-card border border-border/40 hover:border-accent/50 rounded-sm transition-all duration-300 md:text-right"
                >
                  <div className="flex items-start gap-3 justify-end">
                    <div>
                      <p className="text-xs text-foreground/50 mb-1">Következő Cikk</p>
                      <p className="text-foreground group-hover:text-accent transition-colors font-light line-clamp-2">
                        {nextPost.title}
                      </p>
                    </div>
                    <ArrowLeft className="w-5 h-5 text-accent flex-shrink-0 mt-1 group-hover:translate-x-1 transition-transform rotate-180" />
                  </div>
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 px-4 bg-card/30">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-light text-foreground mb-8">
              Kapcsolódó Cikkek
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  href={`/blog/${relatedPost.id}`}
                  className="group p-6 bg-card border border-border/40 hover:border-accent/50 rounded-sm transition-all duration-300"
                >
                  <h4 className="text-lg font-light text-foreground mb-2 group-hover:text-accent transition-colors line-clamp-2">
                    {relatedPost.title}
                  </h4>
                  <p className="text-foreground/60 font-light text-sm mb-4 line-clamp-2">
                    {relatedPost.excerpt}
                  </p>
                  <span className="text-xs text-foreground/50">{relatedPost.readTime} perc</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Back to Blog Link */}
      <section className="py-12 px-4 border-t border-border/40">
        <div className="max-w-4xl mx-auto text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 text-accent hover:bg-accent/10 rounded-sm transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
            Vissza a Bloghoz
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
