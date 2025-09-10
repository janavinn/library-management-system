// Home.js
import React, { useState } from "react";
import {
  BookOpen,
  Clock,
  MapPin,
  Megaphone,
  FileText,
  ClipboardList,
  Search,
  User,
  Mail,
  HelpCircle,
} from "lucide-react";

const pages = {
  Home: "Home",
  About: "About",
  Contact: "Contact",
  Help: "Help",
  Login: "Login",
  Signup: "Signup",
};

// Component for the About page content
const AboutPage = () => (
  <div className="bg-gray-900 p-8 rounded-xl shadow-xl border border-gray-800 animate-fadeIn">
    <h3 className="text-3xl font-bold text-blue-400 mb-6 text-center">About Our Library</h3>
    <p className="text-gray-300 leading-relaxed text-lg mb-4">
      The BMSCE Library is the heart of our academic community. Our mission is to provide
      students, faculty, and staff with the resources and support they need to succeed in
      their studies and research. We offer a vast collection of books, journals, and
      digital resources to foster a culture of learning and discovery.
    </p>
    <p className="text-gray-300 leading-relaxed text-lg">
      Our modern facilities are designed for both collaborative work and individual study,
      with dedicated quiet zones, group study rooms, and computer labs. We are committed
      to adapting to the evolving needs of our users and leveraging technology to make
      knowledge more accessible than ever before.
    </p>
  </div>
);

// Component for the Contact page content
const ContactPage = () => (
  <div className="bg-gray-900 p-8 rounded-xl shadow-xl border border-gray-800 animate-fadeIn">
    <h3 className="text-3xl font-bold text-blue-400 mb-6 text-center">Get in Touch</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <div className="flex items-center gap-3 mb-4">
          <Mail size={24} className="text-blue-400" />
          <p className="text-gray-300">library@bmsce.ac.in</p>
        </div>
        <div className="flex items-center gap-3 mb-4">
          <Clock size={24} className="text-blue-400" />
          <p className="text-gray-300">Mon-Fri: 9 AM - 7 PM, Sat: 9 AM - 1 PM</p>
        </div>
        <div className="flex items-center gap-3 mb-4">
          <MapPin size={24} className="text-blue-400" />
          <p className="text-gray-300">BMSCE Main Campus, Bengaluru</p>
        </div>
      </div>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full bg-gray-800 text-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full bg-gray-800 text-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
        <textarea
          rows="4"
          placeholder="Your Message"
          className="w-full bg-gray-800 text-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        ></textarea>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-500 hover:shadow-lg transition"
        >
          Send Message
        </button>
      </form>
    </div>
  </div>
);

// Component for the Help page content
const HelpPage = () => (
  <div className="bg-gray-900 p-8 rounded-xl shadow-xl border border-gray-800 animate-fadeIn">
    <h3 className="text-3xl font-bold text-blue-400 mb-6 text-center">Frequently Asked Questions</h3>
    <div className="space-y-6">
      <div className="bg-gray-800 p-6 rounded-lg">
        <h4 className="flex items-center gap-2 text-lg font-semibold text-gray-200 mb-2">
          <HelpCircle size={20} className="text-blue-400" /> How do I borrow a book?
        </h4>
        <p className="text-gray-400 leading-relaxed">
          You must be a registered student or faculty member. Simply find the book you want
          in the catalog, present your ID card at the circulation desk, and a librarian
          will check out the book for you.
        </p>
      </div>
      <div className="bg-gray-800 p-6 rounded-lg">
        <h4 className="flex items-center gap-2 text-lg font-semibold text-gray-200 mb-2">
          <HelpCircle size={20} className="text-blue-400" /> What are the late fees?
        </h4>
        <p className="text-gray-400 leading-relaxed">
          A late fee of ₹10 per day is applied for each book returned after its due date.
          Please check your account page for due dates to avoid fines.
        </p>
      </div>
      <div className="bg-gray-800 p-6 rounded-lg">
        <h4 className="flex items-center gap-2 text-lg font-semibold text-gray-200 mb-2">
          <HelpCircle size={20} className="text-blue-400" /> How can I renew a book?
        </h4>
        <p className="text-gray-400 leading-relaxed">
          You can renew books online through your account portal, or by visiting the
          circulation desk. Books can be renewed up to two times, provided they have not
          been requested by another user.
        </p>
      </div>
    </div>
  </div>
);

export default function Home() {
  const [currentPage, setCurrentPage] = useState(pages.Home);

  const renderPage = () => {
    switch (currentPage) {
      case pages.Home:
        return (
          <>
            {/* Hero Section */}
            <section
              className="relative bg-cover bg-center h-[520px] flex items-center justify-center pt-[72px]"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1521587765099-efb55e17ac66?q=80&w=2940&auto=format&fit=crop')",
              }}
            >
              <div className="absolute inset-0 bg-gray-950/90"></div>
              <div className="relative z-10 text-center px-6 animate-fadeIn">
                <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white drop-shadow-lg">
                  Modern Library <span className="text-blue-400">Portal</span>
                </h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg font-light drop-shadow-md text-gray-200">
                  Your centralized hub for academic resources. Access our extensive
                  collection, stay informed with the latest news, and manage your
                  library account effortlessly.
                </p>
                <a
                  href="/catalog"
                  className="inline-block mt-8 px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-full shadow-lg hover:scale-105 hover:shadow-blue-600/50 transition transform"
                >
                  Explore Library Catalog
                </a>
              </div>
            </section>
            
            {/* Main Content */}
            <main className="max-w-7xl mx-auto py-20 px-6 md:px-10">
              {/* Search & Announcements */}
              <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Search Box */}
                <div className="bg-gray-900 p-8 rounded-xl shadow-xl border border-gray-800 lg:col-span-2 hover:shadow-blue-600/20 transition">
                  <h3 className="text-xl font-semibold text-white mb-4">
                    Search Books (Guest Access)
                  </h3>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="text"
                        placeholder="Search by title, author, or category..."
                        className="w-full bg-gray-800 text-white rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                      />
                    </div>
                    <button className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-500 hover:shadow-lg transition">
                        Search
                    </button>
                  </div>
                  <p className="mt-4 text-gray-400 text-sm">
                    *Login for full details and borrowing options
                  </p>
                </div>

                {/* Announcements */}
                <div className="bg-gray-900 p-8 rounded-xl shadow-xl border border-gray-800 hover:shadow-blue-600/20 transition">
                  <h3 className="flex items-center gap-2 text-xl font-semibold mb-4 text-white">
                    <Megaphone className="w-6 h-6 text-blue-400" />
                    Announcements
                  </h3>
                  <ul className="space-y-3 text-gray-300 text-sm leading-relaxed">
                    <li>✨ New arrivals: Data Science & AI collection (Aug 2025)</li>
                    <li>📅 Library closed on Aug 29 (holiday)</li>
                    <li>📝 Workshop: Research Paper Writing - Sept 5</li>
                  </ul>
                </div>
              </section>

              {/* Quick Access */}
              <section className="mt-20">
                <h3 className="text-2xl font-bold text-white mb-10 text-center">
                  Quick Access & Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {/* Hours & Location */}
                  <div className="bg-gray-900 p-8 rounded-xl shadow-xl border border-gray-800 text-center hover:scale-105 hover:shadow-blue-600/20 transition transform">
                    <Clock className="w-12 h-12 text-blue-400 mb-4 mx-auto" />
                    <h4 className="text-lg font-semibold text-white mb-2">
                      Hours & Location
                    </h4>
                    <p className="text-gray-400">Mon-Fri: 9 AM - 7 PM</p>
                    <p className="text-gray-400">Sat: 9 AM - 1 PM</p>
                    <p className="text-gray-400">Sun: Closed</p>
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-400 mt-2">
                      <MapPin className="w-4 h-4 text-blue-400" />
                      BMSCE Main Campus, Bengaluru
                    </div>
                  </div>

                  {/* Rules */}
                  <div
                    onClick={() => setCurrentPage(pages.Help)}
                    className="cursor-pointer bg-gray-900 p-8 rounded-xl shadow-xl border border-gray-800 flex flex-col items-center text-center hover:scale-105 hover:bg-gray-800 hover:shadow-blue-500/20 transition transform"
                  >
                    <ClipboardList className="w-12 h-12 text-blue-400 mb-4" />
                    <h4 className="text-lg font-semibold text-white">
                      Library Rules
                    </h4>
                    <p className="text-gray-400 text-sm mt-2">
                      View the official rules for library usage and conduct.
                    </p>
                  </div>

                  {/* Borrowing Policies */}
                  <div
                    onClick={() => setCurrentPage(pages.Help)}
                    className="cursor-pointer bg-gray-900 p-8 rounded-xl shadow-xl border border-gray-800 flex flex-col items-center text-center hover:scale-105 hover:bg-gray-800 hover:shadow-blue-500/20 transition transform"
                  >
                    <FileText className="w-12 h-12 text-blue-400 mb-4" />
                    <h4 className="text-lg font-semibold text-white">
                      Borrowing Policies
                    </h4>
                    <p className="text-gray-400 text-sm mt-2">
                      Learn about loan periods, fines, and renewal procedures.
                    </p>
                  </div>
                </div>
              </section>
            </main>
          </>
        );
      case pages.About:
        return (
          <main className="max-w-7xl mx-auto py-20 px-6 md:px-10 pt-[100px]">
            <AboutPage />
          </main>
        );
      case pages.Contact:
        return (
          <main className="max-w-7xl mx-auto py-20 px-6 md:px-10 pt-[100px]">
            <ContactPage />
          </main>
        );
      case pages.Help:
        return (
          <main className="max-w-7xl mx-auto py-20 px-6 md:px-10 pt-[100px]">
            <HelpPage />
          </main>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 font-sans">
      {/* Navbar */}
      <header className="fixed w-full z-20 bg-gray-950 shadow-xl border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10 py-4">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <img
              src="/bmsce-logo.png"
              alt="Library Logo"
              className="w-12 h-12 rounded-full bg-white p-1 shadow-md"
            />
            <h1 className="text-xl md:text-2xl font-bold tracking-wide text-white">
              BMSCE Library Portal
            </h1>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex gap-8 font-medium text-sm">
            {Object.values(pages)
              .filter((page) => page !== "Login" && page !== "Signup")
              .map((item) => (
                <a
                  key={item}
                  onClick={() => setCurrentPage(item)}
                  className={`relative group cursor-pointer ${
                    currentPage === item ? "text-white" : "text-gray-400"
                  } hover:text-white transition-colors`}
                >
                  {item}
                  <span
                    className={`absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all ${
                      currentPage === item ? "w-full" : "group-hover:w-full"
                    }`}
                  ></span>
                </a>
              ))}
          </nav>

          {/* Auth Buttons */}
          <div className="flex gap-3">
            <a
              href="/login"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium shadow-md hover:bg-blue-400 transition-colors"
            >
              Login
            </a>
            <a
              href="/signup"
              className="px-4 py-2 bg-gray-700 text-gray-300 rounded-lg font-medium shadow-md hover:bg-gray-600 transition-colors"
            >
              Signup
            </a>
          </div>
        </div>
      </header>

      {/* Render the current page */}
      {renderPage()}

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-400">
          <div>
            <p className="font-semibold text-white">📧 Contact</p>
            <p className="mt-1">library@bmsce.ac.in</p>
            <p>☎ +91 98765 43210</p>
          </div>
          <div className="text-right md:text-left">
            <p className="text-sm">© 2025 BMSCE Library. All Rights Reserved.</p>
            <p className="text-xs mt-1">Crafted with ❤️ using React & Tailwind</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
