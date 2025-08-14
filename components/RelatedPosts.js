import Link from 'next/link'

export default function RelatedPosts() {
  const posts = [
    { title: "Advanced GitHub Workflows", body: "Learn CI/CD pipelines and automation techniques", url: "#", topic: "GitHub" },
    { title: "React Performance Optimization", body: "Techniques to make your React apps blazing fast", url: "#", topic: "React" },
    { title: "TypeScript Best Practices", body: "Level up your TypeScript skills with these patterns", url: "#", topic: "TypeScript" }
  ]

  return (
    <div className="my-12">
      <h2 className="text-2xl font-bold text-[var(--text)] mb-8">You Might Also Like</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post, i) => (
          <Link
            key={i}
            href={post.url}
            className="card p-6 hover:shadow-lg transition-shadow duration-300 group"
          >
            <h3 className="text-xl font-bold text-[var(--text)] group-hover:text-[var(--primary)] transition-colors mb-3">
              {post.title}
            </h3>
            <p className="text-[var(--dark-gray)] mb-4">{post.body}</p>
            <span className="tag">{post.topic}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}