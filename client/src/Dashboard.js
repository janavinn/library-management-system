import React from "react";

function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-indigo-700 text-white p-6 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-3">
          <img
            src="/logo.png" // replace with your logo
            alt="Library Logo"
            className="w-12 h-12 rounded-full"
          />
          <h1 className="text-2xl font-bold">BMSCE Library Portal</h1>
        </div>
        <div className="flex gap-4">
          <button className="bg-white text-indigo-700 px-4 py-2 rounded-lg shadow hover:bg-gray-100">
            Student Login
          </button>
          <button className="bg-yellow-400 text-black px-4 py-2 rounded-lg shadow hover:bg-yellow-300">
            Admin Login
          </button>
        </div>
      </header>

      {/* Welcome + Navigation */}
      <section className="p-8 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome to the BMSCE Library
        </h2>
        <p className="text-gray-600 mb-6">
          Explore, search, and stay updated with our library resources.
        </p>
        <nav className="flex justify-center gap-6 text-indigo-700 font-medium">
          <a href="#">Home</a>
          <a href="#">About the Library</a>
          <a href="#">Contact Us</a>
          <a href="#">Help / FAQ</a>
        </nav>
      </section>

      {/* Search Books (Guest Access) */}
      <section className="p-6 bg-white shadow rounded-lg mx-6 md:mx-20 mb-8">
        <h3 className="text-xl font-semibold mb-4">Search Books (Guest Access)</h3>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search by title, author, or category..."
            className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button className="bg-indigo-600 text-white px-6 rounded-lg hover:bg-indigo-500">
            Search
          </button>
        </div>
        {/* Demo results */}
        <p className="mt-3 text-gray-500 text-sm">
          *Login for full details and borrowing options
        </p>
      </section>

      {/* Announcements + Library Info */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mx-6 md:mx-20 mb-10">
        {/* Announcements */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Announcements / News</h3>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>📢 New arrivals: Data Science & AI collection (Aug 2025)</li>
            <li>📢 Library closed on Aug 29 (holiday)</li>
            <li>📢 Workshop: Research Paper Writing - Sept 5</li>
          </ul>
        </div>

        {/* Hours & Location */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Library Hours & Location</h3>
          <p className="text-gray-700">📍 BMSCE Main Campus, Bengaluru</p>
          <p className="mt-2">Mon - Fri: 9 AM - 7 PM</p>
          <p>Sat: 9 AM - 1 PM</p>
          <p>Sun: Closed</p>
        </div>
      </section>

      {/* Quick Links */}
      <section className="bg-white shadow rounded-lg p-6 mx-6 md:mx-20 mb-10">
        <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-indigo-700">
          <a href="#" className="hover:underline">
            📖 Library Rules
          </a>
          <a href="#" className="hover:underline">
            📚 Borrowing Policies
          </a>
          <a href="#" className="hover:underline">
            📝 Resources & Guides
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-700 text-white text-center p-6 mt-auto">
        <p>📧 Email: library@bmsce.ac.in | ☎ Phone: +91 98765 43210</p>
        <p className="mt-2">© 2025 BMSCE Library. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Dashboard;
