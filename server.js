const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
const JWT_SECRET = process.env.JWT_SECRET || "change-this-in-production";

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/ecommerceDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* ================= AUTH MIDDLEWARE ================= */

function authenticate(req, res, next) {
  const auth = req.headers["authorization"];
  if (!auth || !auth.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  try {
    const decoded = jwt.verify(auth.slice(7), JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

/* ================= PRODUCTS ================= */

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String
});

const Product = mongoose.model("Product", productSchema);

// Seed products — protected, only callable once manually
app.get("/add-products", authenticate, async (req, res) => {
  try {
    await Product.deleteMany({});
    await Product.insertMany([
      { name: "Shoes",       price: 1200,  image: "/shoes.webp" },
      { name: "Watch",       price: 2500,  image: "/watch.webp" },
      { name: "Headphones",  price: 1800,  image: "/headphone.webp" },
      { name: "Laptop",      price: 55000, image: "/laptop.jpg" },
      { name: "Mobile",      price: 20000, image: "/mobile.webp" },
      { name: "Backpack",    price: 1500,  image: "/backpack.jpg" },
      { name: "Camera",      price: 35000, image: "/camera.webp" },
      { name: "Keyboard",    price: 1200,  image: "/keyboard.jpg" }
    ]);
    res.json({ message: "Products seeded ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Public: get all products
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

/* ================= USERS ================= */

const userSchema = new mongoose.Schema({
  email:    { type: String, unique: true, lowercase: true, trim: true },
  password: String
});

const User = mongoose.model("User", userSchema);

app.post("/signup", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Email and password required" });
  if (password.length < 6) return res.status(400).json({ error: "Password must be at least 6 characters" });

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) return res.status(409).json({ error: "User already exists" });

  const hashed = await bcrypt.hash(password, 10);
  await new User({ email: email.toLowerCase(), password: hashed }).save();

  res.json({ message: "Signup successful" });
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Email and password required" });

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ message: "Login successful", token, email: user.email });
});

/* ================= ORDERS ================= */

const orderSchema = new mongoose.Schema({
  userId:    { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  userEmail: String,
  items:     Array,
  createdAt: { type: Date, default: Date.now }
});

const Order = mongoose.model("Order", orderSchema);

// Protected: place order
app.post("/orders", authenticate, async (req, res) => {
  const { items } = req.body;
  if (!items || items.length === 0) return res.status(400).json({ error: "Cart is empty" });

  const order = new Order({ userId: req.user.id, userEmail: req.user.email, items });
  await order.save();
  res.json({ message: "Order placed successfully ✅" });
});

// Protected: get orders for logged-in user only
app.get("/orders", authenticate, async (req, res) => {
  const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
});

/* ================= SERVER ================= */

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
