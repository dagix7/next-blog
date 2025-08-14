import Head from 'next/head'
import Link from 'next/link'

export default function Layout({ children }) {
  return (
    <>
      <Head>
        <title>Next.js Blog</title>
        <link rel="icon" href="/favicon.ico" />
        <meta name="description" content="A modern blog built with Next.js" />
      </Head>
      
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-10 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link href="/" className="text-xl font-bold bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] bg-clip-text text-transparent">
              DevBlog
            </Link>  
            <div className="flex space-x-8">
              <Link href="/" className="text-gray-600 hover:text-[var(--primary)] transition-colors font-medium">
                Home
              </Link>
              <Link href="/blog" className="text-gray-600 hover:text-[var(--primary)] transition-colors font-medium">
                Blog 
              </Link>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      
      <footer className="bg-white/80 border-t border-gray-200 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600">
          © {new Date().getFullYear()} DevBlog. All rights reserved.
        </div>
      </footer>
    </>
  )
}