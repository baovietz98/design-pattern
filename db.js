// db.js
const mongoose = require("mongoose");

class Database {
  constructor() {
    if (Database.instance) {
      console.log("🔄 Returning existing Database instance");
      return Database.instance; // Trả về instance đã tồn tại
    }

    console.log("🆕 Creating new Database instance");
    this._connect();
    Database.instance = this; // Lưu instance duy nhất
  }

  _connect() {
    mongoose
      .connect("mongodb://localhost:27017/chat_app")
      .then(() => {
        console.log("✅ Database connected");
      })
      .catch((err) => {
        console.error("❌ Database connection error:", err);
      });
  }
}

module.exports = new Database(); // Export instance Singleton
