// =========================================================================
// ملف الإعدادات المشترك — الفيروز في العلوم والكيمياء
// الأستاذ يحيى علي الزيادي | 01004999884
// =========================================================================
// تم الربط بنجاح مع مشروع Firebase: fayroz-exams (Cloud Firestore)
// =========================================================================

window.FAYROZ_EXAM_CONFIG = {
  firebaseConfig: {
    apiKey: "AIzaSyDt9cPi2ktJDp0UNfZ5IKCSN3rDOXc1UmU",
    authDomain: "fayroz-exams.firebaseapp.com",
    projectId: "fayroz-exams",
    storageBucket: "fayroz-exams.firebasestorage.app",
    messagingSenderId: "303508008846",
    appId: "1:303508008846:web:7ed457e7d4f804ea577edf",
    measurementId: "G-SVTJCQ0FVX"
  },

  // اسم المجموعة (Collection) في Cloud Firestore لحفظ درجات هذا الامتحان
  collectionName: "fayroz_exam_u2_results",

  // مدة الامتحان بالدقائق
  durationMinutes: 40,

  // كلمة المرور الخاصة بصفحة النتائج للمعلم (exam_results.html)
  teacherPassword: "01004999884",

  // رقم واتساب الأستاذ لإرسال النتيجة الاحتياطية (مع كود الدولة 20 بدون +)
  teacherWhatsapp: "201004999884",

  // بيانات الترويسة
  brandName: "الفيروز في العلوم والكيمياء",
  examTitle: "اختبار المتفوقين التفاعلي — الصف الثالث الإعدادي (الوحدة الثانية: الكهربية والمغناطيسية)",
  teacherName: "الأستاذ يحيى علي الزيادي",
  teacherPhoneDisplay: "01004999884"
};
