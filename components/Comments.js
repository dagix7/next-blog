export default function Comments() {
  const comments = [
    { name: 'John', text: 'Great article! Very helpful for my team.', date: 'July 10, 2025' },
    { name: 'Sarah', text: 'These GitHub tips saved me hours of work. Thanks for sharing!', date: 'July 11, 2025' }
  ]

  return (
    <div className="my-12">
      <h2 className="text-2xl font-bold text-[var(--text)] mb-8">Comments ({comments.length})</h2>
      <div className="space-y-6">
        {comments.map((comment, i) => (
          <div key={i} className="card p-6">
            <div className="flex justify-between items-start">
              <h4 className="font-bold text-lg text-[var(--text)]">{comment.name}</h4>
              <time className="text-sm text-[var(--gray)]">{comment.date}</time>
            </div>
            <p className="mt-3 text-[var(--dark-gray)]">{comment.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}