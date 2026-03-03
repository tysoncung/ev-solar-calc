import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const contentDir = path.join(process.cwd(), 'src/content')

export interface BlogPost {
  slug: string
  title: string
  description: string
  date: string
  author: string
  tags: string[]
  content: string
  readTime: number
}

export function getAllPosts(): BlogPost[] {
  const files = fs.readdirSync(contentDir).filter(f => f.endsWith('.mdx'))
  return files
    .map(file => getPost(file.replace('.mdx', '')))
    .filter((p): p is BlogPost => p !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPost(slug: string): BlogPost | null {
  const filePath = path.join(contentDir, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null
  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)
  const words = content.split(/\s+/).length
  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    author: data.author || 'Tyson Cung',
    tags: data.tags || [],
    content,
    readTime: Math.ceil(words / 200),
  }
}
