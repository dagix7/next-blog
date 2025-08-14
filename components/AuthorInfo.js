import Image from 'next/image'

export default function AuthorInfo() {
  return (
    <div className="card p-6 flex items-center gap-6 mb-10">
      <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-md">
        <Image
          src="/IMG_8322.JPG"
          alt="Author"
          fill
          className="object-cover"
        />
      </div>
      <div>
        <h3 className="text-2xl font-bold text-[var(--text)]">Dagi</h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[var(--gray)]">Published on</span>
          <time className="font-medium text-[var(--dark-gray)]">July 9, 2025</time>
        </div>
      </div>
    </div>
  )
}