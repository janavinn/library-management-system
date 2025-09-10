import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  BookOpen,
  Clock,
  Search as SearchIcon,
  User,
  LogOut,
  Home,
  BookMarked,
  History,
  CreditCard,
  Settings,
  Bell,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from "lucide-react";

const SIDEBAR_TABS = [
  { id: "dashboard", label: "Dashboard", icon: <Home size={20} /> },
  { id: "search", label: "Search Books", icon: <SearchIcon size={20} /> },
  { id: "borrowed", label: "Borrowed Books", icon: <BookMarked size={20} /> },
  { id: "history", label: "Borrowing History", icon: <History size={20} /> },
  { id: "fines", label: "Fines & Payments", icon: <CreditCard size={20} /> },
  { id: "profile", label: "Profile Settings", icon: <Settings size={20} /> },
];

const StudentPortal = () => {
  const [activeSidebar, setActiveSidebar] = useState("dashboard");
  const [dashboard, setDashboard] = useState(null);
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [history, setHistory] = useState([]);
  const [fines, setFines] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Get token
  const token = localStorage.getItem("token");

  // Load dashboard on mount
  useEffect(() => {
    if (!token) {
      setLoading(false);
      alert("Please login first!");
      window.location.href = "/login";
      return;
    }

    axios.get("/api/student/dashboard", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        setDashboard(res.data);
        setBorrowedBooks(res.data.borrowedBooks || []);
        setHistory(res.data.history || []);
        setFines(res.data.fines ? [{ amount: res.data.fines }] : []);
        setLoading(false);
      })
      .catch(err => {
        setLoading(false);
        alert("Failed to load dashboard data. Please login again.");
        window.location.href = "/login";
      });
  }, [token]);

  // Handle sidebar changes: fetch real data for each tab
  useEffect(() => {
    if (activeSidebar === "borrowed") {
      axios.get("/api/student/borrowed", { headers: { Authorization: `Bearer ${token}` } })
        .then(res => setBorrowedBooks(res.data))
        .catch(() => setBorrowedBooks([]));
    }
    if (activeSidebar === "history") {
      axios.get("/api/student/history", { headers: { Authorization: `Bearer ${token}` } })
        .then(res => setHistory(res.data))
        .catch(() => setHistory([]));
    }
    if (activeSidebar === "fines") {
      axios.get("/api/student/fines", { headers: { Authorization: `Bearer ${token}` } })
        .then(res => setFines(res.data))
        .catch(() => setFines([]));
    }
  }, [activeSidebar, token]);

  // Search books from DB
  const handleSearch = (e) => {
    if (e) e.preventDefault();
    setSearchLoading(true);
    const url = searchTerm.trim()
      ? `/api/books?q=${searchTerm}`
      : `/api/books`;
    axios.get(url, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setSearchResults(res.data))
      .catch(() => setSearchResults([]))
      .finally(() => setSearchLoading(false));
  };

  // Borrow a book
  const handleBorrow = (bookId) => {
    axios.post(`/api/books/${bookId}/borrow`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(() => {
        alert("Book borrowed successfully!");
        setActiveSidebar("borrowed");
      })
      .catch(err => {
        alert(err.response?.data?.message || "Failed to borrow book");
      });
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  if (loading) return <div className="flex justify-center items-center h-screen text-2xl">Loading...</div>;
  if (!dashboard) return null;

  const { userData, pendingReturns, totalBorrowed, recommendedBooks, newArrivals } = dashboard;

  // ---- Section Renderers ----
  function renderDashboardSection() {
    return (
      <>
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-xl p-6 mb-6">
          <h1 className="text-2xl font-bold mb-2">Welcome back, {userData.name}!</h1>
          <p className="text-indigo-100">You have {borrowedBooks.length} books currently borrowed.{pendingReturns > 0 && ` ${pendingReturns} book${pendingReturns > 1 ? "s" : ""} due soon.`}</p>
        </div>
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-400 text-sm">Borrowed Books</h3>
                <p className="text-2xl font-bold mt-1">{borrowedBooks.length}</p>
              </div>
              <div className="p-3 bg-indigo-900 rounded-lg">
                <BookOpen className="text-indigo-400" size={20} />
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-3">Currently borrowed</p>
          </div>
          <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-400 text-sm">Pending Returns</h3>
                <p className="text-2xl font-bold mt-1">{pendingReturns}</p>
              </div>
              <div className="p-3 bg-amber-900 rounded-lg">
                <Clock className="text-amber-400" size={20} />
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-3"></p>
          </div>
          <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-400 text-sm">Outstanding Fines</h3>
                <p className="text-2xl font-bold mt-1">₹{Array.isArray(fines) && fines.length > 0 ? fines.reduce((sum, f) => sum + (f.amount || 0), 0) : 0}</p>
              </div>
              <div className="p-3 bg-red-900 rounded-lg">
                <CreditCard className="text-red-400" size={20} />
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-3">Total amount due</p>
          </div>
        </div>

        {/* Borrowed Books List */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-2">Currently Borrowed Books</h2>
          {borrowedBooks.length === 0 && <div className="text-gray-400">No books borrowed.</div>}
          <ul className="list-disc ml-6">
            {borrowedBooks.map((book, i) => (
              <li key={i} className="mb-1">{book.title} - <span className="text-gray-400">{book.author}</span></li>
            ))}
          </ul>
        </div>

        {/* Recommended Books List */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-2">Recommended Books</h2>
          {recommendedBooks && recommendedBooks.length === 0 && <div className="text-gray-400">No recommendations.</div>}
          <ul className="list-disc ml-6">
            {recommendedBooks && recommendedBooks.map((book, i) => (
              <li key={i} className="mb-1">{book.title} - <span className="text-gray-400">{book.author}</span></li>
            ))}
          </ul>
        </div>

        {/* New Arrivals List */}
        <div>
          <h2 className="text-lg font-bold mb-2">New Arrivals</h2>
          {newArrivals && newArrivals.length === 0 && <div className="text-gray-400">No new arrivals.</div>}
          <ul className="list-disc ml-6">
            {newArrivals && newArrivals.map((book, i) => (
              <li key={i} className="mb-1">{book.title} - <span className="text-gray-400">{book.author}</span></li>
            ))}
          </ul>
        </div>
      </>
    );
  }

  function renderSearchSection() {
    return (
      <div>
        <form className="flex mb-6" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search books, authors, or categories..."
            className="w-full pl-3 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />
          <button type="submit" className="ml-2 px-4 py-2 bg-indigo-600 text-white rounded-lg">Search</button>
        </form>
        {/* List all books in DB as list */}
        {searchLoading && <div>Searching...</div>}
        {!searchLoading && searchResults.length === 0 && <div>No books found.</div>}
        <ul className="list-disc ml-6">
          {searchResults.map(book => (
            <li key={book._id} className="mb-3">
              <span>{book.title} - <span className="text-gray-400">{book.author}</span></span>
              <span className={`ml-2 text-xs px-2 py-1 rounded ${book.available ? "bg-green-900 text-green-200" : "bg-red-900 text-red-200"}`}>{book.available ? "Available" : "Borrowed"}</span>
              {book.available && <button className="ml-2 bg-indigo-600 text-white px-3 py-1 rounded" onClick={() => handleBorrow(book._id)}>Borrow</button>}
              <span className="ml-2 text-gray-400 text-xs">Barcode: {book.barcode}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  function renderBorrowedSection() {
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">Your Borrowed Books</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {borrowedBooks.length === 0 && <div className="col-span-3 text-gray-400">No books borrowed.</div>}
          {borrowedBooks.map(record => (
            <div key={record._id} className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-indigo-500 transition">
              <div className="h-40 bg-gradient-to-r from-indigo-900 to-indigo-700 flex items-center justify-center">
                <BookOpen size={48} className="text-indigo-300" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">
                  {record.book ? record.book.title : <span className="text-red-400">Book Not Found</span>}
                </h3>
                <p className="text-gray-400 text-sm mb-3">
                  {record.book ? record.book.author : ""}
                </p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs px-2 py-1 bg-red-900 text-red-200 rounded">
                    Due: {record.dueDate ? new Date(record.dueDate).toLocaleDateString() : "N/A"}
                  </span>
                  <span className="text-xs text-gray-400">
                    Borrowed on: {record.borrowDate ? new Date(record.borrowDate).toLocaleDateString() : "N/A"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function renderHistorySection() {
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">Borrowing History</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-400 border-b border-gray-800">
                <th className="pb-3">Book Title</th>
                <th className="pb-3">Borrow Date</th>
                <th className="pb-3">Return Date</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {history.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-4 text-center text-gray-400">No borrowing history yet.</td>
                </tr>
              )}
              {history.map(record => (
                <tr key={record._id} className="border-b border-gray-800 hover:bg-gray-800">
                  <td className="py-3">{record.book ? record.book.title : <span className="text-red-400">Book Not Found</span>}</td>
                  <td className="py-3">{record.borrowDate ? new Date(record.borrowDate).toLocaleDateString() : "N/A"}</td>
                  <td className="py-3">{record.returnDate ? new Date(record.returnDate).toLocaleDateString() : "N/A"}</td>
                  <td className="py-3">
                    <span className="px-2 py-1 bg-green-900 text-green-200 rounded text-xs">
                      Returned
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  function renderFinesSection() {
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">Fines & Payments</h2>
        {(!Array.isArray(fines) || fines.length === 0) && <div className="text-gray-400">No fines due.</div>}
        {Array.isArray(fines) && fines.map((fine, i) => (
          <div key={i} className="bg-red-900 text-red-200 px-4 py-3 rounded mb-3 flex justify-between">
            <span>Amount: ₹{fine.amount}</span>
            <span>{fine.paid ? "Paid" : "Due"}</span>
            {fine.borrowRecord && (
              <span className="ml-4 text-xs text-gray-300">For Borrow: {fine.borrowRecord}</span>
            )}
            {fine.paidDate && (
              <span className="ml-4 text-xs text-gray-300">Paid On: {new Date(fine.paidDate).toLocaleDateString()}</span>
            )}
          </div>
        ))}
      </div>
    );
  }

  function renderProfileSection() {
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">Profile Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-gray-400 text-sm mb-2">Personal Details</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <User size={18} className="text-gray-400 mr-3" />
                <span>{userData.name}</span>
              </div>
              <div className="flex items-center">
                <Mail size={18} className="text-gray-400 mr-3" />
                <span>{userData.email}</span>
              </div>
              <div className="flex items-center">
                <Phone size={18} className="text-gray-400 mr-3" />
                <span>{userData.phone}</span>
              </div>
              <div className="flex items-center">
                <MapPin size={18} className="text-gray-400 mr-3" />
                <span>BMSCE Main Campus, Bengaluru</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-gray-400 text-sm mb-2">Library Information</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Student ID:</span>
                <span className="font-medium">{userData.id}</span>
              </div>
              <div className="flex justify-between">
                <span>Membership Status:</span>
                <span className="text-green-400">Active</span>
              </div>
              <div className="flex justify-between">
                <span>Total Books Borrowed:</span>
                <span className="font-medium">{totalBorrowed}</span>
              </div>
              <div className="flex justify-between">
                <span>Account Standing:</span>
                <span className="text-amber-400">{Array.isArray(fines) && fines.length > 0 ? "Good (fines due)" : "Good"}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded text-sm transition">
            Edit Profile <ArrowRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  // ---- Main Render ----
  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 flex">
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-indigo-900 via-indigo-800 to-indigo-700 flex flex-col justify-between py-6">
        <div>
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 px-6 pb-6 border-b border-indigo-600">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
              <BookOpen className="text-indigo-700" size={24} />
            </div>
            <h1 className="text-xl font-bold text-white">Student Portal</h1>
          </div>
          {/* Navigation */}
          <nav className="mt-6 px-4 space-y-2">
            {SIDEBAR_TABS.map(tab => (
              <button
                key={tab.id}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  activeSidebar === tab.id
                    ? "bg-indigo-700 text-white"
                    : "text-indigo-200 hover:bg-indigo-700 hover:text-white"
                }`}
                onClick={() => setActiveSidebar(tab.id)}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
        {/* Logout at bottom */}
        <div className="px-4">
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-300 hover:bg-red-600 hover:text-white transition"
            onClick={handleLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-gray-900 border-b border-gray-800 p-4 flex items-center justify-between">
          <div className="relative max-w-md w-full">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            {/* Global search is in the Search tab below */}
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-white">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="relative">
              <button
                className="flex items-center gap-2"
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
              >
                <img src={userData.avatar} alt="User" className="w-8 h-8 rounded-full" />
                <span className="text-sm font-medium">{userData.name}</span>
                <ChevronDown size={16} />
              </button>
              {isProfileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-lg py-1 z-10">
                  <div className="px-4 py-2 border-b border-gray-700">
                    <p className="text-sm font-medium">{userData.name}</p>
                    <p className="text-xs text-gray-400">{userData.email}</p>
                  </div>
                  <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-700" onClick={() => setActiveSidebar("profile")}>Profile</button>
                  <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-700" onClick={() => setActiveSidebar("profile")}>Settings</button>
                  <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-700 text-red-400" onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="p-6">
          {activeSidebar === "dashboard" && renderDashboardSection()}
          {activeSidebar === "search" && renderSearchSection()}
          {activeSidebar === "borrowed" && renderBorrowedSection()}
          {activeSidebar === "history" && renderHistorySection()}
          {activeSidebar === "fines" && renderFinesSection()}
          {activeSidebar === "profile" && renderProfileSection()}
        </main>
      </div>
    </div>
  );
};

export default StudentPortal;