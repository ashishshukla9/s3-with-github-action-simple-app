
export default function Contact() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-14">
        <span className="text-blue-600 font-semibold">CONTACT US</span>
        <h1 className="text-4xl font-bold mt-4">Let's Talk</h1>
        <p className="text-gray-600 mt-4">
          Have a project in mind? We would love to hear from you.
        </p>
      </div>

      <div className="max-w-2xl mx-auto bg-white border rounded-2xl p-8 shadow-sm">
        <form className="space-y-6">
          <div>
            <label className="block font-medium mb-2">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Message</label>
            <textarea
              rows={5}
              placeholder="Write your message..."
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="button"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
}
