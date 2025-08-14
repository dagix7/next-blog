import Layout from '../components/Layout'
import AuthorInfo from '../components/AuthorInfo'
import Article from '../components/Article'
import CommentForm from '../components/CommentForm'
import Comments from '../components/Comments'
import RelatedPosts from '../components/RelatedPosts'

export default function Blog() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-8 px-4">
        <AuthorInfo />
        <Article />
        <CommentForm />
        <Comments />
        <RelatedPosts />
      </div>
    </Layout>
  )
}