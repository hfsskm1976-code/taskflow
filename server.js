// استدعاء مكتبة Express
const express = require("express");
const db = require("./config/db");  // استدعاء الاتصال بالقاعدة
const userRoutes = require("./routes/userRoutes"); // استدعاء Routes

const app = express();

// Middleware لتحويل البيانات من JSON
app.use(express.json());

// استخدم Routes
app.use("/api/users", userRoutes);

// أول Route
app.get("/", (req, res) => {
    res.send("TaskFlow API is running");
});

// تشغيل السيرفر على المنفذ 3000
app.listen(3000, () => {
    console.log("Server running on port 3000");
});