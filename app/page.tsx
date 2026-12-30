
export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-24 text-center">
      <h1 className="text-5xl font-bold mb-6">
        Welcome to My Website
      </h1>

      <p className="text-gray-600 text-lg mb-8">
        Learn Next.js, React and Tailwind CSS with this basic project.
      </p>

      <a
        href="/about"
        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Explore More
      </a>
    </main>
  );
}
