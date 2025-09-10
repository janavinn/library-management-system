import React, { useState, useEffect } from "react";
import { Search, BookOpen, X, Globe, User, Hash, Tag, CircleCheck, Info, MapPin } from "lucide-react";

// Initial data for the library catalog with more detailed information.
const initialBooks = [
  {
    id: 1,
    title: "Introduction to Data Science",
    author: "John Doe",
    isbn: "978-0123456789",
    publication: { publisher: "Tech Press", year: 2021 },
    callNumber: "005.7 D674i",
    subjects: ["Data Science", "Analytics", "Programming"],
    status: "Available",
    summary: "A comprehensive guide to the fundamental concepts and techniques of data science, covering data manipulation, visualization, and machine learning.",
    img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500&q=80",
  },
  {
    id: 2,
    title: "Machine Learning Basics",
    author: "Jane Smith",
    isbn: "978-1543210987",
    publication: { publisher: "Innovate Books", year: 2020 },
    callNumber: "006.3 S567m",
    subjects: ["Machine Learning", "Algorithms", "AI"],
    status: "Checked Out",
    summary: "This book provides an accessible introduction to machine learning for beginners, explaining core algorithms and practical applications with clear examples.",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80",
  },
  {
    id: 3,
    title: "Deep Learning with Python",
    author: "Alice Johnson",
    isbn: "978-9876543210",
    publication: { publisher: "Code Academy", year: 2022 },
    callNumber: "006.3 J432d",
    subjects: ["Deep Learning", "Neural Networks", "Python"],
    status: "Available",
    summary: "An advanced textbook focusing on the principles and practices of deep learning, using Python and popular frameworks to build and train neural networks.",
    img: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=500&q=80",
  },
  {
    id: 4,
    title: "The Art of Programming",
    author: "Robert Martin",
    isbn: "978-1234567890",
    publication: { publisher: "Agile Publishing", year: 2018 },
    callNumber: "005.1 M378a",
    subjects: ["Software Engineering", "Clean Code", "Design Patterns"],
    status: "Reference Only",
    summary: "A timeless classic that teaches programmers how to write clean, maintainable, and robust code. Essential reading for all serious developers.",
    img: "https://images.unsplash.com/photo-1509021437156-f9479e000049?q=80&w=2940&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Data Structures and Algorithms",
    author: "Thomas H. Cormen",
    isbn: "978-0262033848",
    publication: { publisher: "MIT Press", year: 2009 },
    callNumber: "005.2 C811d",
    subjects: ["Algorithms", "Data Structures", "Computer Science"],
    status: "Available",
    summary: "A comprehensive and authoritative textbook on algorithms and data structures, serving as the standard reference for students and professionals alike.",
    img: "https://images.unsplash.com/photo-1518170248238-d6e680b1e42a?q=80&w=2940&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    isbn: "978-1250301697",
    publication: { publisher: "Celadon Books", year: 2019 },
    callNumber: "823 M621s",
    subjects: ["Thriller", "Mystery", "Fiction"],
    status: "Available",
    summary: "A gripping psychological thriller that explores the dark side of human nature and the secrets we keep. A must-read for fans of the genre.",
    img: "https://images.unsplash.com/photo-1517743015482-959952a20803?q=80&w=2940&auto=format&fit=crop",
  },
];

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredBooks, setFilteredBooks] = useState(initialBooks);
  const [selectedBook, setSelectedBook] = useState(null);

  // Filter books based on search term
  useEffect(() => {
    const lowercasedTerm = searchTerm.toLowerCase();
    const result = initialBooks.filter(book =>
      book.title.toLowerCase().includes(lowercasedTerm) ||
      book.author.toLowerCase().includes(lowercasedTerm) ||
      book.isbn.includes(lowercasedTerm) ||
      book.subjects.some(subject => subject.toLowerCase().includes(lowercasedTerm))
    );
    setFilteredBooks(result);
  }, [searchTerm]);

  const handleOpenModal = (book) => {
    setSelectedBook(book);
  };

  const handleCloseModal = () => {
    setSelectedBook(null);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 font-sans">
      
      {/* Hero */}
      <section className="relative bg-cover bg-center h-[300px] flex items-center justify-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2940&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Library <span className="text-yellow-400">Catalog</span>
          </h2>
          <p className="mt-3 text-gray-300 max-w-xl mx-auto">
            Browse our extensive collection of books and resources.
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="max-w-4xl mx-auto px-6 py-10">
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800">
          <h3 className="text-xl font-semibold mb-4 text-white">
            <span className="flex items-center gap-2">
              <Search className="w-5 h-5 text-indigo-400" /> Search Catalog
            </span>
          </h3>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Search by title, author, ISBN, or subject..."
              className="flex-1 px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Book Grid */}
      <main className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBooks.map((book) => (
            <div
              key={book.id}
              className="bg-gray-900 rounded-xl shadow-lg border border-gray-800 overflow-hidden hover:shadow-indigo-600/30 transition duration-300 ease-in-out transform hover:-translate-y-1"
            >
              <div className="relative">
                <img
                  src={book.img}
                  alt={book.title}
                  className="w-full h-52 object-cover"
                />
                <div className={`absolute top-2 right-2 px-3 py-1 text-sm font-semibold rounded-full shadow-md
                  ${book.status === "Available" ? "bg-green-600 text-white" : book.status === "Checked Out" ? "bg-red-600 text-white" : "bg-gray-600 text-white"}`}>
                  {book.status}
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-lg font-semibold text-white mb-1">
                  {book.title}
                </h4>
                <p className="text-gray-400 text-sm mb-4">by {book.author}</p>
                <button 
                  onClick={() => handleOpenModal(book)}
                  className="w-full py-2 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transition"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
          {filteredBooks.length === 0 && (
            <div className="col-span-1 sm:col-span-2 lg:col-span-3 text-center py-10">
              <p className="text-gray-400 text-lg">No books found for your search.</p>
            </div>
          )}
        </div>
      </main>

      {/* Book Details Modal */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
          <div className="relative bg-gray-900 rounded-xl max-w-xl mx-4 p-6 shadow-2xl border border-gray-800 transform scale-95 md:scale-100 transition-all duration-300">
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
            >
              <X size={24} />
            </button>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <img
                src={selectedBook.img}
                alt={selectedBook.title}
                className="w-40 h-60 object-cover rounded-lg shadow-lg flex-shrink-0"
              />
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-2">{selectedBook.title}</h3>
                <p className="text-lg text-gray-400 mb-4">by {selectedBook.author}</p>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-300">
                  <p className="flex items-center gap-2"><Globe size={16} className="text-indigo-400" />
                    <span className="font-semibold">Publisher:</span> {selectedBook.publication.publisher}
                  </p>
                  <p className="flex items-center gap-2"><Tag size={16} className="text-indigo-400" />
                    <span className="font-semibold">Year:</span> {selectedBook.publication.year}
                  </p>
                  <p className="flex items-center gap-2"><Hash size={16} className="text-indigo-400" />
                    <span className="font-semibold">ISBN:</span> {selectedBook.isbn}
                  </p>
                  <p className="flex items-center gap-2"><MapPin size={16} className="text-indigo-400" />
                    <span className="font-semibold">Call No.:</span> {selectedBook.callNumber}
                  </p>
                  <p className="col-span-2 flex items-center gap-2"><Info size={16} className="text-indigo-400" />
                    <span className="font-semibold">Subjects:</span> {selectedBook.subjects.join(", ")}
                  </p>
                </div>
                <div className="mt-4">
                  <p className="font-semibold text-white mb-1">Summary</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{selectedBook.summary}</p>
                </div>
              </div>
            </div>
            <div className="mt-6 text-center">
              <span className={`px-4 py-2 text-sm font-bold rounded-full shadow-md
                ${selectedBook.status === "Available" ? "bg-green-600 text-white" : selectedBook.status === "Checked Out" ? "bg-red-600 text-white" : "bg-gray-600 text-white"}`}>
                {selectedBook.status}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 text-center text-gray-400 text-sm">
          © 2025 BMSCE Library. Crafted with ❤️ using React & Tailwind.
        </div>
      </footer>
      <script src="https://cdn.tailwindcss.com"></script>
    </div>
  );
}
