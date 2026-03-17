const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// تسجيل مستخدم جديد
exports.registerUser = (req, res) => {
    const { name, email, password } = req.body;

    // تحقق من وجود كل الحقول
    if (!name || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    // تشفير كلمة المرور
    const hashedPassword = bcrypt.hashSync(password, 10);

    // إدخال المستخدم في قاعدة البيانات
    const query = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(query, [name, email, hashedPassword], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: "Database error" });
        }
        res.status(201).json({ message: "User registered successfully", userId: result.insertId });
    });
};
// تسجيل الدخول
exports.loginUser = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    const query = "SELECT * FROM users WHERE email = ?";
    db.query(query, [email], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: "Database error" });
        }

        if (results.length === 0) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const user = results[0];

        // التحقق من كلمة المرور
        const isPasswordValid = require("bcryptjs").compareSync(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // إنشاء JWT
        const token = require("jsonwebtoken").sign(
            { id: user.id, email: user.email },
            "secretKey123", // لاحقًا سنخزنها في ملف .env
            { expiresIn: "1h" }
        );

        res.json({ message: "Login successful", token });
    });
};