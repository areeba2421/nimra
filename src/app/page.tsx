"use client";

export default function Page() {
  return (
    <div className="scroll-smooth">
      {/* Navbar */}
      <header className="p-4 bg-blue-600 text-white flex gap-6 justify-center sticky top-0 shadow-md z-50">
        <a href="#home" className="hover:text-yellow-300">Home</a>
        <a href="#about" className="hover:text-yellow-300">About</a>
        <a href="#contact" className="hover:text-yellow-300">Contact</a>
      </header>

      {/* Home Section */}
      <section
        id="home"
        className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-100 to-blue-200"
      >
        <h1 className="text-5xl font-extrabold mb-6 text-blue-700">🏠 Welcome to Home</h1>
        <img src="/ad.jpg" alt="Home" className="rounded-full shadow-lg w-96 hover:scale-105 transition" />
        <p className="mt-4 text-lg text-gray-700 max-w-xl text-center">
          This is the home section of our Next.js + Tailwind project. Explore About and Contact below!
        </p>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-white to-gray-100"
      >
        <h1 className="text-5xl font-extrabold mb-6 text-green-800">ℹ️ About Us</h1>
        <img src="/gg.jpg" alt="About" className="rounded-2xl shadow-lg w-96 mb-6 hover:scale-105 transition" />
        <p className="max-w-2xl text-center text-gray-600 text-lg leading-relaxed mb-8">
          We are a passionate team dedicated to building modern and user-friendly web apps.
          Our mission is to create fast, reliable, and scalable solutions for everyone.
        </p>

        {/* Mission & Vision Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mb-10">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">🎯 Mission</h2>
            <p>Deliver high-quality digital solutions that improve business efficiency.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">🚀 Vision</h2>
            <p>Empower clients globally with future-ready web technologies.</p>
          </div>
        </div>

        {/* Team Section */}
        <div className="max-w-4xl">
          <h2 className="text-2xl font-bold mb-6">👨‍👩‍👧 Meet Our Team</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-lg shadow hover:scale-105 transition">
              <img src="/team1.jpg" alt="Team Member" className="rounded-full w-24 h-24 mx-auto mb-3" />
              <h3 className="font-semibold">Areeba Yaqoob</h3>
              <p className="text-gray-600 text-sm">Frontend Developer</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow hover:scale-105 transition">
              <img src="/team2.jpg" alt="Team Member" className="rounded-full w-24 h-24 mx-auto mb-3" />
              <h3 className="font-semibold">Ali Khan</h3>
              <p className="text-gray-600 text-sm">Backend Developer</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow hover:scale-105 transition">
              <img src="/team3.jpg" alt="Team Member" className="rounded-full w-24 h-24 mx-auto mb-3" />
              <h3 className="font-semibold">Sara Ahmed</h3>
              <p className="text-gray-600 text-sm">UI/UX Designer</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-gray-100 to-gray-200"
      >
        <h1 className="text-5xl font-extrabold mb-6 text-red-800">📩 Contact Us</h1>
        <img src="/ac.jpg" alt="Contact" className="rounded-2xl shadow-lg w-96 mb-6 hover:scale-105 transition" />

        {/* Info */}
        <div className="space-y-2 mb-6 text-center">
          <p>📞 Phone: +92 300 1234567</p>
          <p>📧 Email: info@example.com</p>
          <p>🏢 Address: Karachi, Pakistan</p>
        </div>

        {/* Form */}
        <form className="bg-white p-8 rounded-2xl shadow-xl space-y-4 w-96 mb-8">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={4}
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 w-full transition"
          >
            Send Message
          </button>
        </form>

        {/* Social Links */}
        <div className="flex gap-6">
          <a href="#" className="text-blue-600 hover:text-blue-800 text-xl">🌐 Facebook</a>
          <a href="#" className="text-pink-600 hover:text-pink-800 text-xl">📸 Instagram</a>
          <a href="#" className="text-sky-600 hover:text-sky-800 text-xl">💼 LinkedIn</a>
        </div>
      </section>
    </div>
  );
}
