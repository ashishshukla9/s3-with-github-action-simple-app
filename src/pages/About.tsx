
export default function About() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20">
      <div className="max-w-3xl">
        <span className="text-blue-600 font-semibold">ABOUT US</span>

        <h1 className="text-4xl md:text-5xl font-bold mt-4">
          We Build Digital Experiences That Matter.
        </h1>

        <p className="text-gray-600 text-lg leading-8 mt-7">
          We believe technology should make life simpler.
          Our goal is to build beautiful, scalable and
          high-performance digital products.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-16">
        {[
          ["Our Mission", "Deliver quality digital solutions."],
          ["Our Vision", "Make technology accessible to everyone."],
          ["Our Values", "Innovation, quality and transparency."],
        ].map(([title, description]) => (
          <div key={title} className="p-8 bg-blue-50 rounded-xl">
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="text-gray-600 mt-4">{description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
