// client/src/Pages/AdminPortal.js
import React, { useState, useEffect } from "react";
import {
    BookOpen,
    Users,
    ClipboardList,
    CreditCard,
    Settings,
    Bell,
    LogOut,
    Search,
    Plus,
    AlertTriangle,
    Loader,
    BarChart2,
    BookMarked,
    Home,
    UserPlus,
    Trash2,
} from "lucide-react";

// The base URL for your backend API
const API_URL = "http://localhost:5000/api";

export default function AdminPortal() {
    const [activeSection, setActiveSection] = useState("books");
    const [books, setBooks] = useState([]);
    const [newBook, setNewBook] = useState({ title: "", author: "", version: 1 });
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState(null); // Can be success or error message
    const [messageType, setMessageType] = useState(''); // 'success' or 'error'
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [bookToDelete, setBookToDelete] = useState(null);

    // --- New State for Users ---
    const [users, setUsers] = useState({ students: [], admins: [] });
    const [newUser, setNewUser] = useState({ usn: '', username: '', email: '', password: '' });
    // --- End New State for Users ---

    // Effect to clear the message after 5 seconds
    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => {
                setMessage(null);
                setMessageType('');
            }, 500); // 5000 milliseconds = 5 seconds
            return () => clearTimeout(timer); // Cleanup the timer
        }
    }, [message]);

    useEffect(() => {
        setLoading(true);
        if (activeSection === 'books') {
            fetchBooks();
        } else if (activeSection === 'users') {
            fetchUsers();
        }
    }, [activeSection]);

    // --- New Fetch Users Function ---
    const fetchUsers = async () => {
        setLoading(true);
        setMessage(null);
        setMessageType('');
        try {
            const response = await fetch(`${API_URL}/admin/users`);
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch users.");
            }
            const data = await response.json();
            setUsers(data);
        } catch (err) {
            console.error("Error fetching users:", err);
            setMessage(err.message);
            setMessageType('error');
        } finally {
            setLoading(false);
        }
    };
    // --- End New Fetch Users Function ---

    const fetchBooks = async () => {
        setLoading(true);
        setMessage(null);
        setMessageType('');
        try {
            const response = await fetch(`${API_URL}/admin/books`);
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch books from the server.");
            }
            const data = await response.json();
            setBooks(data);
        } catch (err) {
            console.error("Error fetching data:", err);
            setMessage(err.message);
            setMessageType('error');
        } finally {
            setLoading(false);
        }
    };

    const handleAddBook = async (e) => {
        e.preventDefault();
        setMessage(null);
        setMessageType('');
        if (!newBook.title || !newBook.author) {
            setMessage("Please enter a title and author.");
            setMessageType('error');
            return;
        }

        try {
            const response = await fetch(`${API_URL}/admin/books`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: newBook.title,
                    author: newBook.author,
                    version: newBook.version,
                    isbn: newBook.isbn || Date.now().toString()
                }),
            });

            const result = await response.json();

            if (response.ok) {
                setMessage(result.message || "Book added successfully!");
                setMessageType('success');
                fetchBooks();
                setNewBook({ title: "", author: "", version: 1 });
            } else {
                setMessage(result.message || "Failed to add book.");
                setMessageType('error');
            }
        } catch (err) {
            console.error("Error adding book:", err);
            setMessage("Network error: Failed to add book.");
            setMessageType('error');
        }
    };

    // --- New Handle Add User Function ---
    const handleAddUser = async (e) => {
        e.preventDefault();
        setMessage(null);
        setMessageType('');
        if (!newUser.username || !newUser.email || !newUser.password) {
            setMessage("Please fill in all required fields.");
            setMessageType('error');
            return;
        }

        try {
            const response = await fetch(`${API_URL}/admin/users/add-student`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newUser),
            });
            const result = await response.json();

            if (response.ok) {
                setMessage(result.message || "User added successfully!");
                setMessageType('success');
                fetchUsers(); // Refresh the user list
                setNewUser({ usn: '', username: '', email: '', password: '' }); // Clear form
            } else {
                setMessage(result.message || "Failed to add user.");
                setMessageType('error');
            }
        } catch (err) {
            console.error("Error adding user:", err);
            setMessage("Network error: Failed to add user.");
            setMessageType('error');
        }
    };
    // --- End New Handle Add User Function ---

    const confirmDeleteBook = (bookId) => {
        setBookToDelete(bookId);
        setShowDeleteModal(true);
    };

    const handleDeleteBook = async () => {
        if (!bookToDelete) return;

        try {
            const response = await fetch(`${API_URL}/admin/books/${bookToDelete}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to delete book.");
            }
            
            setMessage("Book deleted successfully!");
            setMessageType('success');
            setBooks(books.filter((book) => book._id !== bookToDelete));
        } catch (err) {
            console.error("Error deleting book:", err);
            setMessage(err.message);
            setMessageType('error');
        } finally {
            setShowDeleteModal(false);
            setBookToDelete(null);
        }
    };

    const filteredBooks = books.filter(
        (book) =>
            book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            book.author.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const stats = {
        totalBooks: books.length,
        borrowedBooks: 0,
        overdueBooks: 0,
        finesCollected: 1230,
    };

    return (
        <div className="min-h-screen bg-gray-950 text-gray-200 flex">
            {/* Sidebar */}
            <aside className="w-72 bg-gradient-to-b from-indigo-900 via-indigo-800 to-indigo-700 flex flex-col py-8 px-4">
                <div className="flex items-center gap-3 mb-8 px-2">
                    <BookOpen className="text-yellow-400" size={32} />
                    <span className="font-bold text-2xl text-white">
                        Admin Portal
                    </span>
                </div>
                <nav className="space-y-2">
                    <button
                        className={`flex items-center gap-3 w-full px-4 py-3 text-lg rounded-lg transition ${activeSection === "dashboard" ? "bg-indigo-700 text-white" : "text-indigo-200 hover:bg-indigo-700 hover:text-white"}`}
                        onClick={() => setActiveSection("dashboard")}
                    >
                        <Home size={20} /> Dashboard
                    </button>
                    <button
                        className={`flex items-center gap-3 w-full px-4 py-3 text-lg rounded-lg transition ${activeSection === "books" ? "bg-indigo-700 text-white" : "text-indigo-200 hover:bg-indigo-700 hover:text-white"}`}
                        onClick={() => setActiveSection("books")}
                    >
                        <BookOpen size={20} /> Manage Books
                    </button>
                    <button
                        className={`flex items-center gap-3 w-full px-4 py-3 text-lg rounded-lg transition ${activeSection === "users" ? "bg-indigo-700 text-white" : "text-indigo-200 hover:bg-indigo-700 hover:text-white"}`}
                        onClick={() => setActiveSection("users")}
                    >
                        <Users size={20} /> Manage Users
                    </button>
                    <button
                        className={`flex items-center gap-3 w-full px-4 py-3 text-lg rounded-lg transition ${activeSection === "issue" ? "bg-indigo-700 text-white" : "text-indigo-200 hover:bg-indigo-700 hover:text-white"}`}
                        onClick={() => setActiveSection("issue")}
                    >
                        <ClipboardList size={20} /> Issue/Return Books
                    </button>
                    <button
                        className={`flex items-center gap-3 w-full px-4 py-3 text-lg rounded-lg transition ${activeSection === "fines" ? "bg-indigo-700 text-white" : "text-indigo-200 hover:bg-indigo-700 hover:text-white"}`}
                        onClick={() => setActiveSection("fines")}
                    >
                        <CreditCard size={20} /> Fines & Payments
                    </button>
                    <button
                        className={`flex items-center gap-3 w-full px-4 py-3 text-lg rounded-lg transition ${activeSection === "reservations" ? "bg-indigo-700 text-white" : "text-indigo-200 hover:bg-indigo-700 hover:text-white"}`}
                        onClick={() => setActiveSection("reservations")}
                    >
                        <BookMarked size={20} /> Reservations
                    </button>
                    <button
                        className={`flex items-center gap-3 w-full px-4 py-3 text-lg rounded-lg transition ${activeSection === "reports" ? "bg-indigo-700 text-white" : "text-indigo-200 hover:bg-indigo-700 hover:text-white"}`}
                        onClick={() => setActiveSection("reports")}
                    >
                        <BarChart2 size={20} /> Reports & Analytics
                    </button>
                    <button
                        className={`flex items-center gap-3 w-full px-4 py-3 text-lg rounded-lg transition ${activeSection === "settings" ? "bg-indigo-700 text-white" : "text-indigo-200 hover:bg-indigo-700 hover:text-white"}`}
                        onClick={() => setActiveSection("settings")}
                    >
                        <Settings size={20} /> System Settings
                    </button>
                </nav>
                <div className="mt-auto px-2 pt-8">
                    <button className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-red-300 hover:bg-red-600 hover:text-white transition">
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-10 overflow-y-auto">
                {message && (
                    <div className={`fixed top-4 right-4 flex items-center p-4 mb-4 text-sm rounded-lg shadow-lg ${messageType === 'success' ? 'text-green-800 bg-green-50' : 'text-red-800 bg-red-50'} dark:bg-gray-800 dark:text-gray-200`} role="alert">
                        <AlertTriangle size={20} className="mr-2" />
                        <span className="font-medium">{message}</span>
                    </div>
                )}
                
                {activeSection === "dashboard" && (
                    <section>
                        <h1 className="text-3xl font-bold text-white mb-8">
                            Library Dashboard
                        </h1>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                            <StatCard title="Total Books" value={books.length} />
                            <StatCard title="Books Borrowed" value={stats.borrowedBooks} />
                            <StatCard title="Overdue Books" value={stats.overdueBooks} />
                            <StatCard title="Fines Collected" value={`₹${stats.finesCollected}`} />
                        </div>
                        <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Bell size={20} className="text-yellow-400" />
                                Recent Activities & Alerts
                            </h2>
                            <ul className="space-y-3 text-gray-300 text-sm">
                                <li>John Student borrowed "Clean Code" (2 mins ago)</li>
                                <li>Jane Admin marked "Python Crash Course" as returned (10 mins ago)</li>
                                <li>
                                    <span className="text-red-400 flex items-center gap-1">
                                        <AlertTriangle size={16} /> Overdue: "Design Patterns" (due 2 days ago)
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </section>
                )}
                
                {activeSection === "books" && (
                    <section>
                        <h1 className="text-2xl font-bold text-white mb-6">Manage Books</h1>
                        <div className="bg-gray-900 rounded-xl border border-gray-800 p-6 mb-6">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Plus size={20} className="text-indigo-400" /> Add New Book
                            </h2>
                            <form onSubmit={handleAddBook} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <input
                                    type="text"
                                    placeholder="Book Title"
                                    value={newBook.title}
                                    onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                                <input
                                    type="text"
                                    placeholder="Author"
                                    value={newBook.author}
                                    onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                                <input
                                    type="number"
                                    placeholder="Version"
                                    value={newBook.version}
                                    onChange={(e) => setNewBook({ ...newBook, version: parseInt(e.target.value) || 1 })}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                                <button
                                    type="submit"
                                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow transition"
                                >
                                    Add Book
                                </button>
                            </form>
                        </div>
                        <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-bold">Book List</h2>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Search books..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full px-4 py-2 pl-10 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    />
                                    <Search size={18} className="text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                                </div>
                            </div>

                            {loading ? (
                                <div className="flex items-center justify-center p-6 text-indigo-400">
                                    <Loader size={24} className="animate-spin mr-2" />
                                    Loading books...
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full table-auto">
                                        <thead>
                                            <tr className="bg-gray-800 text-left text-sm font-semibold text-gray-400">
                                                <th className="p-3 rounded-tl-lg">ID</th>
                                                <th className="p-3">Title</th>
                                                <th className="p-3">Author</th>
                                                <th className="p-3">Version</th>
                                                <th className="p-3 rounded-tr-lg">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredBooks.length > 0 ? (
                                                filteredBooks.map((book) => (
                                                    <tr key={book._id} className="border-b border-gray-800 last:border-b-0 hover:bg-gray-800/50 transition">
                                                        <td className="p-3 text-sm text-gray-400">{book._id}</td>
                                                        <td className="p-3">{book.title}</td>
                                                        <td className="p-3">{book.author}</td>
                                                        <td className="p-3">{book.version}</td>
                                                        <td className="p-3">
                                                            <button
                                                                onClick={() => confirmDeleteBook(book._id)}
                                                                className="text-red-400 hover:text-red-500 transition"
                                                            >
                                                                <Trash2 size={18} />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="5" className="text-center text-gray-500 py-6">No books found.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {/* --- New "Manage Users" Section --- */}
                {activeSection === "users" && (
                    <section>
                        <h1 className="text-2xl font-bold text-white mb-6">Manage Users</h1>
                        <div className="bg-gray-900 rounded-xl border border-gray-800 p-6 mb-6">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <UserPlus size={20} className="text-indigo-400" /> Add New Student
                            </h2>
                            <form onSubmit={handleAddUser} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <input
                                    type="text"
                                    placeholder="USN (e.g., 1MS18CS001)"
                                    value={newUser.usn}
                                    onChange={(e) => setNewUser({ ...newUser, usn: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                                <input
                                    type="text"
                                    placeholder="Username"
                                    value={newUser.username}
                                    onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={newUser.email}
                                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={newUser.password}
                                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                                <div className="md:col-span-4">
                                    <button
                                        type="submit"
                                        className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow transition"
                                    >
                                        Add Student
                                    </button>
                                </div>
                            </form>
                        </div>

                        <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-bold">User List</h2>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Search users..."
                                        className="w-full px-4 py-2 pl-10 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    />
                                    <Search size={18} className="text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                                </div>
                            </div>
                            {loading ? (
                                <div className="flex items-center justify-center p-6 text-indigo-400">
                                    <Loader size={24} className="animate-spin mr-2" />
                                    Loading users...
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full table-auto">
                                        <thead>
                                            <tr className="bg-gray-800 text-left text-sm font-semibold text-gray-400">
                                                <th className="p-3 rounded-tl-lg">ID</th>
                                                <th className="p-3">Username</th>
                                                <th className="p-3">Email</th>
                                                <th className="p-3">Role</th>
                                                <th className="p-3 rounded-tr-lg">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {users.admins.map(user => (
                                                <tr key={user._id} className="border-b border-gray-800 last:border-b-0 hover:bg-gray-800/50 transition">
                                                    <td className="p-3 text-sm text-gray-400">{user._id}</td>
                                                    <td className="p-3">{user.username}</td>
                                                    <td className="p-3">{user.email}</td>
                                                    <td className="p-3"><span className="bg-yellow-800 text-yellow-200 text-xs font-semibold px-2 py-1 rounded-full">Admin</span></td>
                                                    <td className="p-3 text-red-400 opacity-50 cursor-not-allowed">
                                                        <Trash2 size={18} />
                                                    </td>
                                                </tr>
                                            ))}
                                            {users.students.map(user => (
                                                <tr key={user._id} className="border-b border-gray-800 last:border-b-0 hover:bg-gray-800/50 transition">
                                                    <td className="p-3 text-sm text-gray-400">{user._id}</td>
                                                    <td className="p-3">{user.username}</td>
                                                    <td className="p-3">{user.email}</td>
                                                    <td className="p-3"><span className="bg-green-800 text-green-200 text-xs font-semibold px-2 py-1 rounded-full">Student</span></td>
                                                    <td className="p-3">
                                                        <button className="text-red-400 hover:text-red-500 transition">
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                            {users.admins.length === 0 && users.students.length === 0 && (
                                                <tr>
                                                    <td colSpan="5" className="text-center text-gray-500 py-6">No users found.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </section>
                )}
                {/* --- End "Manage Users" Section --- */}

                {activeSection === "issue" && (
                    <section>
                        <h1 className="text-2xl font-bold text-white mb-6">Issue/Return Books</h1>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
                                <h2 className="text-lg font-semibold mb-4">Issue Book</h2>
                                <form className="space-y-4">
                                    <input className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700" placeholder="Student ID" />
                                    <input className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700" placeholder="Book ID" />
                                    <input className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700" type="date" placeholder="Due Date" />
                                    <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition">Issue Book</button>
                                </form>
                            </div>
                            <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
                                <h2 className="text-lg font-semibold mb-4">Return Book</h2>
                                <form className="space-y-4">
                                    <input className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700" placeholder="Borrow Record ID" />
                                    <button className="w-full py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-lg transition">Mark as Returned</button>
                                </form>
                            </div>
                        </div>
                        <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
                            <p className="text-gray-400">Issued/Returned table goes here...</p>
                        </div>
                    </section>
                )}

                {activeSection === "fines" && (
                    <section>
                        <h1 className="text-2xl font-bold text-white mb-6">Fines & Payments</h1>
                        <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
                            <p className="text-gray-400">Fine management table goes here...</p>
                        </div>
                    </section>
                )}

                {activeSection === "reservations" && (
                    <section>
                        <h1 className="text-2xl font-bold text-white mb-6">Reservations</h1>
                        <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
                            <p className="text-gray-400">Reservations table goes here...</p>
                        </div>
                    </section>
                )}

                {activeSection === "reports" && (
                    <section>
                        <h1 className="text-2xl font-bold text-white mb-6">Reports & Analytics</h1>
                        <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
                            <p className="text-gray-400">Reports and charts go here...</p>
                        </div>
                    </section>
                )}

                {activeSection === "settings" && (
                    <section>
                        <h1 className="text-2xl font-bold text-white mb-6">System Settings</h1>
                        <div className="bg-gray-900 rounded-xl border border-gray-800 p-6 max-w-lg">
                            <form className="space-y-6">
                                <div>
                                    <label className="text-gray-400 block mb-2">Borrow Period (days)</label>
                                    <input type="number" className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700" placeholder="e.g. 14" />
                                </div>
                                <div>
                                    <label className="text-gray-400 block mb-2">Fine Rate (per day)</label>
                                    <input type="number" className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700" placeholder="e.g. 5" />
                                </div>
                                <div>
                                    <label className="text-gray-400 block mb-2">User Roles/Permissions</label>
                                    <input className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700" placeholder="Admin, Librarian, Student" />
                                </div>
                                <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition">Save Settings</button>
                            </form>
                        </div>
                    </section>
                )}
            </main>

            {/* Custom Delete Confirmation Modal */}
            {showDeleteModal && (
                <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50">
                    <div className="bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-700 max-w-sm w-full">
                        <h3 className="text-xl font-bold mb-4">Confirm Deletion</h3>
                        <p className="text-gray-300 mb-6">Are you sure you want to delete this book? This action cannot be undone.</p>
                        <div className="flex justify-end gap-4">
                            <button
                                onClick={() => setShowDeleteModal(false)}
                                className="px-4 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-700 transition"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDeleteBook}
                                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function StatCard({ title, value }) {
    return (
        <div className="rounded-xl shadow-lg p-6 border border-gray-800 bg-indigo-900/40 text-indigo-400 flex flex-col justify-center items-center">
            <span className="text-3xl font-bold mb-2">{value}</span>
            <span className="text-md font-medium">{title}</span>
        </div>
    );
}