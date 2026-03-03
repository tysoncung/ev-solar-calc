import { getPost, getAllPosts } from '@/lib/blog'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import type { Metadata } from 'next'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return getAllPosts().map(post => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost(params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: [post.author],
    },
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = getPost(params.slug)
  if (!post) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: 'EV Solar Calc' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-4 py-12">
        <div className="mb-8">
          <Link href="/blog" className="text-solar-600 hover:underline text-sm">← Back to blog</Link>
          <div className="flex flex-wrap gap-2 mt-4 mb-3">
            {post.tags.map(tag => (
              <span key={tag} className="text-xs bg-solar-100 dark:bg-solar-900/30 text-solar-700 dark:text-solar-400 px-2 py-0.5 rounded-full">{tag}</span>
            ))}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">{post.title}</h1>
          <div className="text-gray-500 text-sm">
            {post.date} · {post.readTime} min read · By {post.author}
          </div>
        </div>

        <div className="prose max-w-none">
          <MDXRemote source={post.content} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
        </div>

        {/* Affiliate CTA */}
        <div className="mt-12 card bg-solar-50 dark:bg-solar-900/20 border-solar-200 dark:border-solar-800 text-center">
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Want to compare battery prices?</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">Get free, no-obligation quotes from licensed installers near you.</p>
          {/* AFFILIATE: Replace href with affiliate link */}
          <a href="#get-quotes" className="btn-primary">⚡ Get Battery Quotes →</a>
        </div>

        {/* ADSENSE: Insert ad unit here */}
        <div className="mt-8 ad-slot">📢 Ad space — Google AdSense</div>
      </article>
    </>
  )
}
