// seedUser.js
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const User = require("./models/User");

mongoose.connect("mongodb://127.0.0.1:27017/universityLogin").then(async () => {
  try {
    const hashedPassword = await bcrypt.hash("123456", 10);
    const user = new User({
      name: "Irfan",
      email: "irfan@example.com",
      username: "admin",
      password: hashedPassword
    });
    await user.save();
    console.log("✅ User created successfully!");
  } catch (err) {
    console.error("⚠️ DB Error:", err);
  } finally {
    mongoose.disconnect();
  }
});
