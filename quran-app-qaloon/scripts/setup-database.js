/**
 * سكربت لإعداد قاعدة البيانات
 * سيتم تنفيذه لاحقاً لإعداد قاعدة البيانات المحلية
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, '../data/database.db');

console.log('بدء إعداد قاعدة البيانات...');

// إنشاء مجلد البيانات إن لم يكن موجوداً
const dataDir = path.dirname(DB_PATH);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// إنشاء قاعدة البيانات
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('خطأ في إنشاء قاعدة البيانات:', err);
    return;
  }
  console.log('تم الاتصال بقاعدة البيانات');
});

// إنشاء الجداول
db.serialize(() => {
  // جدول التقدم في القراءة
  db.run(`
    CREATE TABLE IF NOT EXISTS reading_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      surah_number INTEGER NOT NULL,
      ayah_number INTEGER NOT NULL,
      completed INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // جدول التقدم في الحفظ
  db.run(`
    CREATE TABLE IF NOT EXISTS memorization_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      surah_number INTEGER NOT NULL,
      ayah_number INTEGER NOT NULL,
      status TEXT DEFAULT 'not_started',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  console.log('تم إنشاء الجداول بنجاح');
});

db.close((err) => {
  if (err) {
    console.error('خطأ في إغلاق قاعدة البيانات:', err);
    return;
  }
  console.log('تم إغلاق قاعدة البيانات');
});
