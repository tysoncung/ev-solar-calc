import Link from 'next/link'
import { getAllPosts } from '@/lib/blog'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog - Solar, EV & Battery Guides for Australia',
  description: 'Honest, data-driven articles about solar panels, home batteries, and electric vehicles in Australia.',
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900 dark:text-white">📖 Blog</h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
        Honest, data-driven articles about solar, batteries, and EVs in Australia.
      </p>

      <div className="space-y-6">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="card block hover:shadow-lg transition-shadow group">
            <div className="flex flex-wrap gap-2 mb-2">
              {post.tags.map(tag => (
                <span key={tag} className="text-xs bg-solar-100 dark:bg-solar-900/30 text-solar-700 dark:text-solar-400 px-2 py-0.5 rounded-full">{tag}</span>
              ))}
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-solar-600 transition-colors mb-2">
              {post.title}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-3">{post.description}</p>
            <div className="text-sm text-gray-500">
              {post.date} · {post.readTime} min read · {post.author}
            </div>
          </Link>
        ))}
      </div>

      {/* ADSENSE: Insert ad unit here */}
      <div className="mt-8 ad-slot">📢 Ad space — Google AdSense</div>
    </div>
  )
}
