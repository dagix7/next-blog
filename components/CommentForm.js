import { useState } from 'react'

export default function CommentForm() {
  const [name, setName] = useState('')
  const [comment, setComment] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Add comment logic here
    setName('')
    setComment('')
  }

  return (
    <div className="card p-8 my-12">
      <h2 className="text-2xl font-bold text-[var(--text)] mb-6">Leave a Comment</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-[var(--dark-gray)] mb-2">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--dark-gray)] mb-2">Comment</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent min-h-[150px]"
            required
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary px-8 py-3 text-lg"
        >
          Post Comment
        </button>
      </form>
    </div>
  )
}