import mongoose from "mongoose";
import Product from "./models/productModel.js";

const MONGO_URI = "mongodb+srv://farhan:farhan@cluster0.njit2ob.mongodb.net/CoffeeShop?retryWrites=true&w=majority";

const seedData = [
  { name: "Espresso", category: "Hot Drinks", price: 800.5, inStock: true },
  { name: "Cappuccino", category: "Hot Drinks", price: 550.5, inStock: true },
  { name: "Iced Coffee", category: "Cold Drinks", price: 800, inStock: true },
  { name: "Latte", category: "Hot Drinks", price: 900, inStock: true },
  { name: "Croissant", category: "Pastries", price: 700.5, inStock: true },
  { name: "Muffin", category: "Pastries", price: 400, inStock: false },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected for seeding...");

    await Product.deleteMany();
    console.log("🗑️ Existing products removed.");

    await Product.insertMany(seedData);
    console.log("🌱 Products seeded successfully!");

    mongoose.connection.close();
    console.log("🔒 MongoDB connection closed.");
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
  }
};

seedDatabase();
