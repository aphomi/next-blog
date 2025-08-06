import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#e1ffe5] font-serif p-8">
      <h1 className="text-4xl font-bold mb-6">Welcome to My Blog</h1>
      <p className="mb-4">
        Explore my thoughts, stories, and conversations with trees.
      </p>
      <Link href="/blog" className="inline-block bg-green-700 text-white px-6 py-3 rounded hover:bg-green-800 transition">
      Read the Blog
       </Link>

    </div>
  );
}
