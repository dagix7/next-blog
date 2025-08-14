export default function Article() {
  return (
    <article className="prose max-w-none">
      <h2 className="text-3xl font-bold mb-6">Mastering GitHub: Essential Tips for Developers</h2>
      <p>GitHub has become the backbone of modern software development, offering powerful tools for version control and collaboration.</p>
      
      <h3 className="text-2xl font-semibold mt-8 mb-4">1. Branching Strategy</h3>
      <p>Always create feature branches for new work instead of committing directly to main.</p>
      
      <h3 className="text-2xl font-semibold mt-8 mb-4">2. Meaningful Commit Messages</h3>
      <p>Write commit messages that explain <strong>why</strong> you made changes.</p>
    </article>
  )
}