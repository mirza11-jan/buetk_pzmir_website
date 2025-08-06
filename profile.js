const express = require("express");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
    const user = await User.findById(req.userId).select("-password");
    res.json(user);
});

router.put("/", authMiddleware, async (req, res) => {
    const { fullName, email } = req.body;
    await User.findByIdAndUpdate(req.userId, { fullName, email });
    res.json({ message: "Profile updated" });
});

module.exports = router;
