import Layout from '../components/Layout'

export default function Home() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Welcome to My Blog</h1>
        <p className="text-xl text-gray-600 mb-8">
          Discover the latest articles about web development and programming.
        </p>
        <a 
          href="/blog" 
          className="btn btn-primary inline-block"
        >
          View Blog Posts
        </a>
      </div>
    </Layout>
  )
}  