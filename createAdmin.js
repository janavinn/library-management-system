const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');

// Replace with your MongoDB Atlas connection string
const MONGO_URI = 'mongodb+srv://janyjanavi244:NHS210jqRMItPaWS@cluster0.1kjhhjf.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

async function createAdmin() {
  await mongoose.connect(MONGO_URI);

  const username = "admin1";
  const password = "yourpassword";
  const email = "admin1@library.com";
  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = new Admin({
    username,
    password: hashedPassword,
    email,
    role: "admin"
  });

  await admin.save();
  console.log("Admin user created successfully!");
  mongoose.disconnect();
}

createAdmin().catch(err => {
  console.error(err);
  mongoose.disconnect();
});