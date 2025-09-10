const mongoose = require("mongoose");
const Book = require("./models/Book");

const booksData = [
  {
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    year: 2009,
    category: "Computer Science",
    summary: "A comprehensive guide to algorithms.",
    barcode: "BK001",
    status: "available"
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    year: 1960,
    category: "Literature",
    summary: "A classic novel.",
    barcode: "BK002",
    status: "available"
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    year: 1999,
    category: "Programming",
    summary: "Tips and insights for programmers.",
    barcode: "BK003",
    status: "available"
  }
];

async function seedBooks() {
  await mongoose.connect("mongodb://localhost:27017/library", {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });

  // Add books
  for (const book of booksData) {
    const exists = await Book.findOne({ barcode: book.barcode });
    if (!exists) {
      await Book.create(book);
      console.log("Book added:", book.title);
    } else {
      console.log("Book already exists:", book.title);
    }
  }

  mongoose.disconnect();
  console.log("Book seeding done!");
}

seedBooks();