const mysql = require("mysql2");

// إنشاء الاتصال بقاعدة البيانات
const db = mysql.createConnection({
    host: "localhost",       // عادة localhost مع XAMPP
    user: "root",            // اسم المستخدم الافتراضي في XAMPP
    password: "",            // كلمة المرور الافتراضية غالبًا فارغة
    database: "taskflow_db"  // سننشئها لاحقًا
});

// التحقق من الاتصال
db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to MySQL database!");
});

module.exports = db;