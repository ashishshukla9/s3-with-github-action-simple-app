
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <section className="bg-blue-50 py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-blue-600 font-semibold text-sm">
            WELCOME TO MY WEBSITE
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mt-5 leading-tight">
            Build Something
            <span className="text-blue-600"> Amazing </span>
            With Us.
          </h1>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
            We create modern, responsive and user-friendly
            digital experiences using the latest technologies.
          </p>

          <div className="flex justify-center gap-4 mt-9">
            <Link
              to="/about"
              className="bg-blue-600 text-white px-7 py-3 rounded-lg hover:bg-blue-700"
            >
              Explore More
            </Link>

            <Link
              to="/contact"
              className="border border-gray-300 bg-white px-7 py-3 rounded-lg hover:bg-gray-100"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center">
          What We Offer
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {[
            ["01", "Web Development", "Modern and responsive websites."],
            ["02", "UI/UX Design", "Beautiful and easy-to-use interfaces."],
            ["03", "Performance", "Fast and optimized applications."],
          ].map(([number, title, description]) => (
            <div key={number} className="bg-white border rounded-xl p-8 hover:shadow-lg transition">
              <span className="text-blue-600 font-bold text-xl">{number}</span>
              <h3 className="text-xl font-bold mt-5">{title}</h3>
              <p className="text-gray-600 mt-3">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
