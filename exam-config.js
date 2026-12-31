// =========================================================================
// ملف الإعدادات المركزي الموحد + محرك التحديث والحماية الشامل لجميع الامتحانات (V9)
// الفيروز في العلوم والكيمياء — الأستاذ يحيى علي الزيادي | 01004999884
// =========================================================================
// يُرفع هذا الملف مرة واحدة فقط على GitHub، ويخدم جميع الامتحانات (القديمة والجديدة) ولوحة النتائج
// =========================================================================

window.FAYROZ_EXAM_CONFIG = {
  runtimeVersion: "v49",
  firebaseConfig: {
    apiKey: "AIzaSyDt9cPi2ktJDp0UNfZ5IKCSN3rDOXc1UmU",
    authDomain: "fayroz-exams.firebaseapp.com",
    projectId: "fayroz-exams",
    storageBucket: "fayroz-exams.firebasestorage.app",
    messagingSenderId: "303508008846",
    appId: "1:303508008846:web:7ed457e7d4f804ea577edf",
    measurementId: "G-SVTJCQ0FVX"
  },

  // قاعدة بيانات منظومة السنتر (للربط الموحّد بأكواد الطلاب وبوابة ولي الأمر)
  centerFirebaseConfig: {
    apiKey: "AIzaSyCPFOwLEjtPWl89wZTbAqQoNVUmIVTkzEI",
    authDomain: "smart-center-saas-53d3e.firebaseapp.com",
    projectId: "smart-center-saas-53d3e",
    storageBucket: "smart-center-saas-53d3e.firebasestorage.app",
    messagingSenderId: "59706619521",
    appId: "1:59706619521:web:aba7722ddf2073fceebf80"
  },

  // إعدادات الربط المرنة مع السنتر (يمكن تعديلها من لوحة التحكم عاماً ولكل امتحان)
  centerIntegration: {
    enabled: true,
    defaultCenterId: "Y",
    defaultEntryMode: "flexible", // "open" | "flexible" | "center_only"
    portalBaseUrl: "https://yahyaelziady-oss.github.io/Fayroz/"
  },

  collections: {
    settings: "fayroz_exam_settings",
    catalog: "fayroz_exams_catalog",
    submissions: "fayroz_exam_submissions",
    legacy: "fayroz_exam_u2_results"
  },

  // بصمة مشفّرة غير قابلة للعكس لكلمة المرور الافتراضية (تتغير سحابياً من داخل لوحة التحكم في security_v1)
  teacherTokenHash: "ADM1WA5E11",

  // رقم واتساب الأستاذ لإرسال النتيجة الاحتياطية (مع كود الدولة 20 بدون +)
  teacherWhatsapp: "201004999884",

  // سلوك زر واتساب الطالب بعد انتهاء الامتحان: confirm_no_score (تأكيد بدون درجة) | hide (إخفاء) | legacy_with_score (القديم)
  studentWaButtonMode: "confirm_no_score",

  // بيانات الهوية التعليمية
  brandName: "الفيروز في العلوم والكيمياء",
  teacherName: "الأستاذ يحيى علي الزيادي",
  teacherPhoneDisplay: "01004999884",

  // إعدادات مكافحة الغش والحماية الافتراضية لكل الامتحانات (تُعدّل من لوحة التحكم)
  antiCheatDefaults: {
    enabled: true,
    maxWarnings: 3,             // 3 محاولات (إنذاران ثم إغلاق تلقائي فوري)
    lockOnCopy: true,           // احتساب محاولة النسخ والضغط المطوّل تلقائياً ضمن عدّاد الغش والإغلاق
    preventDuplicateCode: true, // منع دخول طالب بكود مستخدم لزميل آخر
    deviceLockEnabled: true,    // قفل الجهاز على طالب واحد في الامتحان (دخول الأخ بإذن الأستاذ أو كود 4 أرقام)
    blockIncognito: true,       // منع الدخول من وضع التصفح الخفي (Incognito / Private Mode)
    graceSeconds: 3,            // تايمر مهلة الخروج وسحب الإشعارات بالثواني (0 = فوري)
    blockSplitScreen: true,     // منع تقسيم الشاشة والنافذة العائمة وإخفاء الأسئلة فوراً
    splitRepeatSeconds: 10,      // مدة تكرار المخالفة عند استمرار تقسيم الشاشة بالثواني (0 = قفل فوري بعد المهلة الأولى)
    forceFullscreen: false,     // إلزام وضع ملء الشاشة طوال الامتحان (اختياري من لوحة التحكم)
    blockEssayPaste: true,      // منع لصق الإجابات الجاهزة داخل أسئلة المقالي
    watermarkEnabled: true,     // علامة مائية باسم الطالب وكوده فوق الأسئلة لمنع تسريب الصور
    watermarkOpacity: "medium"  // وضوح العلامة المائية: light (خفيفة) | medium (متوسطة) | strong (قوية)
  },

  // الإعدادات الافتراضية لرسائل الروابط الذكية المؤقتة (تُعدّل من لوحة التحكم)
  smartLinkDefaults: {
    expiredMsg: "عذراً، انتهت صلاحية هذا الرابط ولم يعد متاحاً — يرجى التواصل مع الأستاذ يحيى علي الزيادي للحصول على رابط الاختبار.",
    revokedMsg: "تم إيقاف هذا الرابط من قِبل المعلم ولم يعد صالحاً للاستخدام.",
    directBlockedMsg: "هذا الاختبار متاح فقط عبر الرابط الذكي الرسمي المرسل على جروب الأستاذ — لا يمكن فتحه بالنسخ المباشر.",
    deviceLimitMsg: "عذراً، تم استخدام هذا الرابط على الحد الأقصى المسموح من الأجهزة ولم يعد صالحاً للدخول من جهاز جديد.",
    btnVisible: true,
    btnLabel: "📲 تواصل مع الأستاذ عبر واتساب",
    btnUrl: ""
  },

  // المراحل والصفوف الدراسية (الابتدائية + الإعدادية + الثانوية)
  stages: [
    {
      id: "primary",
      name: "المرحلة الابتدائية",
      color: "#0284c7",
      light: "#e0f2fe",
      grades: [
        { id: "prim4", name: "الصف الرابع الابتدائي", shortName: "4 ابتدائي" },
        { id: "prim5", name: "الصف الخامس الابتدائي", shortName: "5 ابتدائي" },
        { id: "prim6", name: "الصف السادس الابتدائي", shortName: "6 ابتدائي" }
      ]
    },
    {
      id: "prep",
      name: "المرحلة الإعدادية",
      color: "#0f766e",
      light: "#ccfbf1",
      grades: [
        { id: "prep1", name: "الصف الأول الإعدادي", shortName: "1 إعدادي" },
        { id: "prep2", name: "الصف الثاني الإعدادي", shortName: "2 إعدادي" },
        { id: "prep3", name: "الصف الثالث الإعدادي", shortName: "3 إعدادي" }
      ]
    },
    {
      id: "sec",
      name: "المرحلة الثانوية",
      color: "#7c3aed",
      light: "#ede9fe",
      grades: [
        { id: "sec1", name: "الصف الأول الثانوي", shortName: "1 ثانوي" },
        { id: "sec2", name: "الصف الثاني الثانوي", shortName: "2 ثانوي" },
        { id: "sec3", name: "الصف الثالث الثانوي", shortName: "3 ثانوي" }
      ]
    }
  ],

  // المجموعات الافتراضية الموحّدة (تُستبدل تلقائياً بالمجموعات المحفوظة في السحابة)
  defaultGroups: {
    prim4: ["أولاد", "بنات"],
    prim5: ["أولاد", "بنات"],
    prim6: ["أولاد", "بنات"],
    prep1: ["أولاد", "بنات"],
    prep2: ["أولاد", "بنات"],
    prep3: ["أولاد", "بنات"],
    sec1:  ["أولاد", "بنات"],
    sec2:  ["أولاد", "بنات"],
    sec3:  ["أولاد", "بنات"]
  }
};

// =========================================================================
// محرك التحديث والحماية الشامل لجميع الامتحانات (V9)
// 1) دعم النسخ الحقيقي للامتحان بالرابط (?eid=...) بدون رفع ملفات HTML مكررة
// 2) إلزام قائمة المجموعات السحابية الرسمية ومنع ظهور مجموعات غير موجودة
// 3) الحماية الذكية من تكرار الكود بين طالبين مختلفين قبل فتح الامتحان
// 4) رصد وتسجيل كل محاولات الغش (خروج، تقسيم شاشة/شات عائم، نسخ، ضغط مطوّل، لقطة شاشة) لحظياً في السحابة
// 5) تخصيص الشريط المتحرك (الإعلان) حسب الصف أو الامتحان أو إخفاؤه
// 6) تحسين شهادة التقدير (الاسم المختصر + منع قصّ العنوان + العبارة التشجيعية)
// 7) تعديل/حذف/إضافة الأسئلة + الخلط العشوائي للأسئلة والاختيارات + التحكم في شاشة البداية
// =========================================================================
(function initFayrozUniversalExamRuntime() {
  "use strict";
  var FZ_RUNTIME_VERSION = "v49";
  window.FAYROZ_RUNTIME_VERSION = FZ_RUNTIME_VERSION;

  // التقاط مسار جذر المنصة تلقائياً من مسار exam-config.js لتحميل fayroz-certs.js عند الحاجة من أي مجلد فرعي
  var FZ_ROOT_BASE_URL = (function detectConfigRootBase() {
    try {
      var cur = document.currentScript && document.currentScript.src;
      if (cur) return cur.split("?")[0].split("#")[0].replace(/[^/]*$/, "");
      var scripts = document.getElementsByTagName("script");
      for (var i = scripts.length - 1; i >= 0; i--) {
        var s = String(scripts[i].src || "");
        if (s.indexOf("exam-config.js") !== -1) {
          return s.split("?")[0].split("#")[0].replace(/[^/]*$/, "");
        }
      }
    } catch (e) {}
    return "";
  })();

  function ensureBuiltinCertsScriptLoaded(cb) {
    if (Array.isArray(window.FAYROZ_BUILTIN_CERTS) && window.FAYROZ_BUILTIN_CERTS.length) {
      if (typeof cb === "function") cb(window.FAYROZ_BUILTIN_CERTS);
      return;
    }
    if (window.__fzCertsLoadingCbs) {
      if (typeof cb === "function") window.__fzCertsLoadingCbs.push(cb);
      return;
    }
    window.__fzCertsLoadingCbs = typeof cb === "function" ? [cb] : [];
    var sc = document.createElement("script");
    sc.src = (FZ_ROOT_BASE_URL || "") + "fayroz-certs.js?v=" + FZ_RUNTIME_VERSION;
    sc.async = true;
    function finishLoad() {
      var cbs = window.__fzCertsLoadingCbs || [];
      window.__fzCertsLoadingCbs = null;
      var list = Array.isArray(window.FAYROZ_BUILTIN_CERTS) ? window.FAYROZ_BUILTIN_CERTS : [];
      for (var i = 0; i < cbs.length; i++) {
        try { cbs[i](list); } catch (e) {}
      }
    }
    sc.onload = finishLoad;
    sc.onerror = finishLoad;
    (document.head || document.documentElement).appendChild(sc);
  }

  function escapeSafe(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function normAr(str) {
    var arNums = "٠١٢٣٤٥٦٧٨٩";
    return String(str || "").trim()
      .replace(/[٠-٩]/g, function (d) { return String(arNums.indexOf(d)); })
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/[\u064B-\u065F]/g, "")
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  function normCodeKey(raw) {
    var arNums = "٠١٢٣٤٥٦٧٨٩";
    return String(raw || "").trim()
      .replace(/[٠-٩]/g, function (d) { return String(arNums.indexOf(d)); })
      .replace(/[\s\-_\/\\.#$[\]]+/g, "")
      .toUpperCase();
  }

  function fnvHash36(str) {
    var s = String(str || "");
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36).toUpperCase();
  }

  function hashNormStudentName(name) {
    return "NL_" + fnvHash36(normAr(name || ""));
  }

  function makeTeacherTokenLocal(pass) {
    var clean = String(pass || "").trim();
    if (!clean) return "";
    return "ADM" + fnvHash36("FAYROZ_ADMIN_PREVIEW::" + clean);
  }

  function fzSha256(ascii) {
    function rightRotate(v, amount) { return (v >>> amount) | (v << (32 - amount)); }
    var utf8 = unescape(encodeURIComponent(String(ascii || "")));
    var maxWord = Math.pow(2, 32);
    var i, j, result = "";
    var words = [];
    var bitLength = utf8.length * 8;
    var hash = fzSha256._h = fzSha256._h || [];
    var k = fzSha256._k = fzSha256._k || [];
    var primeCounter = k.length;
    var isComposite = {};
    for (var cand = 2; primeCounter < 64; cand++) {
      if (!isComposite[cand]) {
        for (i = 0; i < 313; i += cand) isComposite[i] = cand;
        hash[primeCounter] = (Math.pow(cand, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(cand, 1 / 3) * maxWord) | 0;
      }
    }
    var h = hash.slice(0, 8);
    utf8 += "\x80";
    while ((utf8.length % 64) - 56) utf8 += "\x00";
    for (i = 0; i < utf8.length; i++) {
      j = utf8.charCodeAt(i);
      words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words.length] = ((bitLength / maxWord) | 0);
    words[words.length] = (bitLength | 0);
    for (j = 0; j < words.length; ) {
      var w = words.slice(j, j += 16);
      var oldH = h.slice(0);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2];
        var a = h[0], e = h[4];
        var temp1 = h[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & h[5]) ^ ((~e) & h[6])) + k[i] +
          (w[i] = (i < 16) ? w[i] : (
            w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
            w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
          ) | 0);
        var temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & h[1]) ^ (a & h[2]) ^ (h[1] & h[2]));
        h = [(temp1 + temp2) | 0].concat(h);
        h[4] = (h[4] + temp1) | 0;
        h.length = 8;
      }
      for (i = 0; i < 8; i++) h[i] = (h[i] + oldH[i]) | 0;
    }
    for (i = 0; i < 8; i++) {
      for (j = 3; j + 1; j--) {
        var b = (h[i] >> (j * 8)) & 255;
        result += ((b < 16) ? "0" : "") + b.toString(16);
      }
    }
    return result;
  }
  window.FAYROZ_SHA256 = fzSha256;
  function hashTeacherSessionV41(rawTok) {
    var clean = String(rawTok || "").trim();
    return clean ? fzSha256("FZ_SESS_V41::" + clean) : "";
  }
  function hashResetTokenV41(rawTok) {
    var clean = String(rawTok || "").trim();
    return clean ? fzSha256("FZ_RST_V41::" + clean) : "";
  }

  // V41: التقاط متزامن لبارامترات الرابط مع إخفاء التوكن فوراً من شريط العنوان — لا يقبل أي توكن ثابت من الكود!
  var EARLY_LAUNCH = (function captureEarlyLaunchSync() {
    var out = {
      eid: "",
      studentSim: false,
      studentSimRequested: false,
      simTry: "",
      teacherTry: "",
      portalC: "",
      portalCode: "",
      slT: "",
      resetFlag: false,
      resetToken: "",
      sibFlag: false
    };
    try {
      var sp0 = new URLSearchParams(window.location.search || "");
      var hashStr = String(window.location.hash || "");
      out.eid = (sp0.get("eid") || "").trim();
      out.teacherTry = (sp0.get("teacher_try") || "").trim();
      out.simTry = (sp0.get("sim_try") || "").trim();
      out.portalC = (sp0.get("portal_c") || "").trim();
      out.portalCode = (sp0.get("portal_code") || "").trim();
      out.slT = (sp0.get("sl_t") || "").trim();
      out.resetFlag = (sp0.get("reset") === "fayroz");
      out.resetToken = (sp0.get("rt") || "").trim();
      out.sibFlag = (sp0.get("fz_sib") === "1");
      if (sp0.get("student_sim") === "1" || sp0.get("fz_sim") === "1" || /fz_sim=1/.test(hashStr)) {
        out.studentSimRequested = true;
      }

      // تنظيف فوري للتوكنات الحساسة من شريط الرابط لمنع تصويرها أو نسخها من المتصفح
      if (out.teacherTry || out.simTry || out.resetToken || (out.resetFlag && !out.sibFlag)) {
        try {
          sp0.delete("teacher_try");
          sp0.delete("sim_try");
          sp0.delete("rt");
          if (!out.sibFlag) sp0.delete("reset");
          var qsClean = sp0.toString();
          window.history.replaceState({}, document.title, window.location.pathname + (qsClean ? ("?" + qsClean) : "") + window.location.hash);
        } catch (exClean) {}
      }

      var ssKeySim = "fz_early_sim_session_v41";
      if (!out.studentSimRequested && !out.teacherTry) {
        try {
          var rawPrev = sessionStorage.getItem(ssKeySim);
          if (rawPrev) {
            var prevObj = JSON.parse(rawPrev);
            if (prevObj && prevObj.simTry && prevObj.path === window.location.pathname && (Date.now() - Number(prevObj.ts || 0)) < 1800000) {
              out.studentSimRequested = true;
              out.simTry = String(prevObj.simTry).trim();
              if (!out.eid && prevObj.eid) out.eid = prevObj.eid;
            }
          }
        } catch (exPrev) {}
      }
    } catch (e) {}
    return out;
  })();

  function namesLikelySameStudent(nameA, nameB) {
    var a = normAr(nameA);
    var b = normAr(nameB);
    if (!a || !b) return true;
    if (a === b || a.indexOf(b) !== -1 || b.indexOf(a) !== -1) return true;
    var tokA = a.split(" ").filter(function (w) { return w.length >= 2; });
    var tokB = b.split(" ").filter(function (w) { return w.length >= 2; });
    if (!tokA.length || !tokB.length) return a === b;
    var common = 0;
    tokA.forEach(function (w) { if (tokB.indexOf(w) !== -1) common++; });
    if (tokA[0] === tokB[0] && (common >= 2 || tokA.length === 1 || tokB.length === 1)) return true;
    if (common >= 2) return true;
    return false;
  }

  // محول أكواد التلوين الآمن: [red]...[/red], [green], [blue], [orange], [purple], [mark], [b]
  function renderColoredMarkup(rawText) {
    var html = escapeSafe(rawText || "");
    var colorMap = {
      red: "#dc2626",
      green: "#16a34a",
      blue: "#2563eb",
      orange: "#ea580c",
      purple: "#7c3aed",
      teal: "#0f766e"
    };
    Object.keys(colorMap).forEach(function (k) {
      var re = new RegExp("\\[" + k + "\\]([\\s\\S]*?)\\[\\/" + k + "\\]", "gi");
      html = html.replace(re, '<span style="color:' + colorMap[k] + ';font-weight:900;">$1</span>');
    });
    html = html.replace(/\[mark\]([\s\S]*?)\[\/mark\]/gi, '<mark style="background:#fef08a;color:#0f172a;padding:1px 6px;border-radius:6px;font-weight:900;">$1</mark>');
    html = html.replace(/\[b\]([\s\S]*?)\[\/b\]/gi, "<strong>$1</strong>");
    html = html.replace(/\n/g, "<br/>");
    return html;
  }

  window.FAYROZ_RENDER_COLORED = renderColoredMarkup;

  function bootOnExamPage() {
    // لا تعمل على صفحة لوحة التحكم (exam_results.html)
    if (document.getElementById("dashboardView") || !document.getElementById("examScreen")) return;

    var cfg = window.FAYROZ_EXAM_CONFIG || {};
    var cols = cfg.collections || {
      settings: "fayroz_exam_settings",
      catalog: "fayroz_exams_catalog",
      submissions: "fayroz_exam_submissions"
    };

    var examMeta = (typeof EXAM_META !== "undefined" && EXAM_META) ? EXAM_META : {};
    var SMART_TICKET_SALT = "FZ_SL_V1_2026";
    function makeSmartTicketSigLocal(code, expB36, eid, lGrp, reqReg) {
      var raw = [
        SMART_TICKET_SALT, "TKT",
        String(code || "").toUpperCase(),
        String(expB36 || "0").toUpperCase(),
        String(eid || ""),
        String(lGrp || ""),
        reqReg ? "1" : "0"
      ].join("::");
      return fnvHash36(raw);
    }
    function decodeBase64UrlUtf8(b64u) {
      var s = String(b64u || "").replace(/-/g, "+").replace(/_/g, "/");
      while (s.length % 4) s += "=";
      return decodeURIComponent(escape(atob(s)));
    }
    function sanitizeSmartHttpUrl(rawUrl) {
      var u = String(rawUrl || "").trim();
      if (!u) return "";
      if (/^javascript:/i.test(u) || /^data:/i.test(u)) return "";
      if (/^https?:\/\//i.test(u)) return u;
      if (/^(www\.|youtu\.be|youtube\.com|wa\.me|t\.me|[a-z0-9-]+\.[a-z]{2,})/i.test(u)) return "https://" + u;
      return "";
    }
    function parseAndConsumeSmartTicket(currentExamId) {
      var rawT = "";
      try {
        var spT = new URLSearchParams(window.location.search);
        rawT = (spT.get("sl_t") || "").trim();
        if (rawT) {
          spT.delete("sl_t");
          var qStr = spT.toString();
          var cleanUrl = window.location.pathname + (qStr ? ("?" + qStr) : "") + window.location.hash;
          try { window.history.replaceState({}, document.title, cleanUrl); } catch (exH) {}
        }
      } catch (e) {}

      var ssKey = "fz_sl_ticket_v1_" + (currentExamId || "default");
      var candidate = rawT;
      if (!candidate) {
        try { candidate = sessionStorage.getItem(ssKey) || ""; } catch (e) {}
      }
      if (!candidate) return null;

      try {
        var obj = JSON.parse(decodeBase64UrlUtf8(candidate));
        if (!obj || !obj.c || !obj.s) return null;
        var expected = makeSmartTicketSigLocal(obj.c, obj.x || "0", obj.e || "", obj.g || "", obj.r === 1);
        if (obj.s !== expected) return null;
        var expMins = (obj.x && obj.x !== "0") ? parseInt(obj.x, 36) : 0;
        var expMs = expMins > 0 ? (expMins * 60000) : 0;
        if (expMs > 0 && Date.now() > expMs) {
          try { sessionStorage.removeItem(ssKey); } catch (e) {}
          return { expired: true, code: String(obj.c).toUpperCase(), examId: String(obj.e || ""), expMs: expMs };
        }
        if (rawT) {
          try { sessionStorage.setItem(ssKey, rawT); } catch (e) {}
        }
        return {
          valid: true,
          code: String(obj.c).toUpperCase(),
          expMs: expMs,
          examId: String(obj.e || ""),
          lockedGroup: String(obj.g || "").trim(),
          requireRegisteredCodeOnly: obj.r === 1
        };
      } catch (e) {
        return null;
      }
    }

    // دعم النسخ الحقيقي للامتحان (?eid=...) + صلاحية المعلم الحرة (جهاز المعلم المعتمد) + تجربة كطالب
    var urlEid = "";
    var isTeacherStudentSim = false;
    var simTokenRaw = "";
    var urlTeacherTryTok = "";
    var simRequestedByUrl = false;
    var teacherMaster = {
      active: false,
      mode: "silent", // "silent" (تجربة بدون حفظ في السحابة) | "recorded" (مسجّلة في اللوحة كتجربة معلم)
      token: "",
      verifiedPass: ""
    };
    try {
      var sp = new URLSearchParams(window.location.search);
      urlEid = (sp.get("eid") || EARLY_LAUNCH.eid || "").trim();
      urlTeacherTryTok = (sp.get("teacher_try") || EARLY_LAUNCH.teacherTry || "").trim();
      if (sp.get("student_sim") === "1" || sp.get("fz_sim") === "1" || EARLY_LAUNCH.studentSimRequested || EARLY_LAUNCH.studentSim) {
        simRequestedByUrl = true;
        simTokenRaw = (sp.get("sim_try") || EARLY_LAUNCH.simTry || "").trim();
      }
      var savedTrustRaw = localStorage.getItem("fayroz_trusted_teacher_v1");
      var savedTrustTok = "";
      if (savedTrustRaw) {
        try {
          var parsedTrust = JSON.parse(savedTrustRaw);
          if (parsedTrust && parsedTrust.token) savedTrustTok = String(parsedTrust.token).trim();
        } catch (exT) {
          savedTrustTok = String(savedTrustRaw).trim();
        }
      }
      var hasPortalLaunch = !!(sp.get("portal_code") || sp.get("portal_c") || EARLY_LAUNCH.portalCode || EARLY_LAUNCH.portalC);
      // V41: لا يُعتمد أي توكن ثابت من الكود مطلقاً! يتم التحقق حصرياً عبر بصمة SHA-256 لجلسة المعلم في security_v1
      teacherMaster.hasPortalLaunch = hasPortalLaunch;
      teacherMaster.pendingToken = urlTeacherTryTok || simTokenRaw || savedTrustTok || "";
    } catch (e) {}
    if (urlEid && examMeta && typeof examMeta === "object") {
      try { examMeta.examId = urlEid; } catch (e) {}
    }

    var examId = String(urlEid || examMeta.examId || "").trim();
    function detectGradeIdSmart(rawGid) {
      var g = String(rawGid || "").trim().toLowerCase();
      if (/^(prim[456]|prep[123]|sec[123])$/.test(g)) return g;
      var hay = (String(window.location.pathname || "") + " " + String(examId || "") + " " + String(examMeta.gradeName || "") + " " + String(document.title || "")).toLowerCase();
      if (/prim4|primary4|grade4|الرابع\s*الابتدائي|4\s*ابتدائي/.test(hay)) return "prim4";
      if (/prim5|primary5|grade5|الخامس\s*الابتدائي|5\s*ابتدائي/.test(hay)) return "prim5";
      if (/prim6|primary6|grade6|السادس\s*الابتدائي|6\s*ابتدائي/.test(hay)) return "prim6";
      if (/prep1|ال[أا]ول\s*ال[إا]عدادي|1\s*[إا]عدادي/.test(hay)) return "prep1";
      if (/prep2|الثاني\s*ال[إا]عدادي|التاني\s*ال[إا]عدادي|2\s*[إا]عدادي/.test(hay)) return "prep2";
      if (/prep3|الثالث\s*ال[إا]عدادي|التالت\s*ال[إا]عدادي|3\s*[إا]عدادي/.test(hay)) return "prep3";
      if (/sec1|sce1|ال[أا]ول\s*الثانوي|1\s*ثانوي/.test(hay)) return "sec1";
      if (/sec2|sce2|الثاني\s*الثانوي|2\s*ثانوي/.test(hay)) return "sec2";
      if (/sec3|sce3|الثالث\s*الثانوي|3\s*ثانوي/.test(hay)) return "sec3";
      return g;
    }
    var gradeId = detectGradeIdSmart(examMeta.gradeId);

    var smartTicket = parseAndConsumeSmartTicket(examId);

    // قراءة بيانات الدخول المباشر من بوابة الطالب (report.html) وتنظيف الرابط
    function parseAndStorePortalContext(curExamId) {
      var ssKey = "fz_portal_ctx_v1_" + (curExamId || "default");
      var pC = "", pCode = "";
      try {
        var spP = new URLSearchParams(window.location.search);
        pC = String(spP.get("portal_c") || EARLY_LAUNCH.portalC || "").trim();
        pCode = normCodeKey(spP.get("portal_code") || EARLY_LAUNCH.portalCode || "");
        if (pC && pCode) {
          spP.delete("portal_c");
          spP.delete("portal_code");
          var qs = spP.toString();
          var cleaned = window.location.pathname + (qs ? ("?" + qs) : "") + window.location.hash;
          try { window.history.replaceState({}, document.title, cleaned); } catch (eH) {}
          var objNew = { centerId: pC, code: pCode, fromPortal: true, ts: Date.now() };
          try { sessionStorage.setItem(ssKey, JSON.stringify(objNew)); } catch (eS) {}
          return objNew;
        }
      } catch (e) {}
      try {
        var saved = sessionStorage.getItem(ssKey);
        if (saved) {
          var parsed = JSON.parse(saved);
          if (parsed && parsed.centerId && parsed.code) return parsed;
        }
      } catch (e) {}
      return null;
    }
    var portalCtx = parseAndStorePortalContext(examId);

    var runtimeState = {
      brandingDoc: null,
      catalogDoc: null,
      groupsDoc: null,
      officialGroups: null,
      allowManualGroup: false,
      preventDuplicateCode: (cfg.antiCheatDefaults && cfg.antiCheatDefaults.preventDuplicateCode !== false),
      deviceLockEnabled: (cfg.antiCheatDefaults && cfg.antiCheatDefaults.deviceLockEnabled !== false),
      blockIncognito: (cfg.antiCheatDefaults && cfg.antiCheatDefaults.blockIncognito !== false),
      isIncognitoDetected: false,
      requireRegisteredCode: false,
      gradeRosterList: [],
      shortCertTitle: "",
      certFooterNote: "",
      bypassDupCheckOnce: false,
      activeStudentKey: "",
      activeStudentName: "",
      tickerDismissedByStudent: false,
      watermarkEnabled: (cfg.antiCheatDefaults && cfg.antiCheatDefaults.watermarkEnabled !== false),
      watermarkOpacity: (cfg.antiCheatDefaults && cfg.antiCheatDefaults.watermarkOpacity) || "medium",
      blockedDevicesDoc: null,
      deviceIsBlocked: false,
      essayResponses: {},
      essayOverridesById: {},
      lastOverridesStats: null,
      catalogReady: false,
      groupsReady: false,
      catalogApplied: false,
      smartTicket: smartTicket,
      lockedGroup: (smartTicket && smartTicket.valid && smartTicket.lockedGroup) ? smartTicket.lockedGroup : "",
      smartLinkBlocked: false,
      portalCtx: portalCtx,
      centerStudent: null,
      centerLookupCache: {},
      centerAuthorizedPortal: false,
      teacherAvatarImg: null,
      allowBackNavigation: false,
      highestQuestionIdxReached: 0,
      livePickedAnswers: {},
      timedOutQIds: {},
      timedOutQSnapshots: {},
      viewedQuestionIds: [],
      viewedQuestionSnapshots: {},
      passedNextQuestionIds: {},
      autoExpiredSubmitTriggered: false,
      currentScreenClickedAnyOpt: false,
      examFinishedFlag: false,
      lastViewedQ: null,
      endedByTimeout: false,
      kickedByTeacher: false,
      kickUnsubscribe: null,
      encouragementMilestonesHit: {},
      encouragedQKeys: {},
      encouragedStepCount: 0,
      lastEncouragedTs: 0,
      examStartedEncouraged: false,
      resultEncouraged: false,
      liveAnswersSyncTimer: null,
      savedCloudResultDoc: null,
      cloudDeviceLock: null,
      lastSavedLocalAnswers: {},
      timerSoundEnabled: (function () { try { return localStorage.getItem("fayroz_timer_sound") !== "0"; } catch (e) { return true; } })()
    };
    if (smartTicket && smartTicket.valid && smartTicket.requireRegisteredCodeOnly) {
      runtimeState.requireRegisteredCode = true;
    }

    var antiCheat = {
      enabled: (cfg.antiCheatDefaults && cfg.antiCheatDefaults.enabled !== false),
      maxWarnings: Math.max(1, Number(cfg.antiCheatDefaults && cfg.antiCheatDefaults.maxWarnings) || 3),
      graceSeconds: Math.max(0, Number(cfg.antiCheatDefaults && cfg.antiCheatDefaults.graceSeconds !== undefined ? cfg.antiCheatDefaults.graceSeconds : 3)),
      lockOnCopy: !(cfg.antiCheatDefaults && cfg.antiCheatDefaults.lockOnCopy === false),
      blockSplitScreen: !(cfg.antiCheatDefaults && cfg.antiCheatDefaults.blockSplitScreen === false),
      splitRepeatSeconds: Math.max(0, Number(cfg.antiCheatDefaults && cfg.antiCheatDefaults.splitRepeatSeconds !== undefined ? cfg.antiCheatDefaults.splitRepeatSeconds : 10)),
      forceFullscreen: !!(cfg.antiCheatDefaults && cfg.antiCheatDefaults.forceFullscreen === true),
      blockEssayPaste: !(cfg.antiCheatDefaults && cfg.antiCheatDefaults.blockEssayPaste === false),
      warningMsg: "",
      lockMsg: "",
      count: 0,           // عدد مخالفات الخروج/تقسيم الشاشة/القفل
      tabSwitches: 0,
      copyAttempts: 0,
      blurAttempts: 0,
      splitAttempts: 0,
      totalAttempts: 0,
      totalAwaySeconds: 0,
      locked: false,
      log: [],
      awayActive: false,
      awayStartTs: 0,
      awayKind: "",
      awayLabel: "",
      awayCounted: false,
      awayTimerId: null,
      splitActive: false,
      splitStartTs: 0,
      splitCounted: false,
      splitTimerId: null,
      splitRepeatTimerId: null,
      splitReason: "",
      fsActiveWarn: false,
      fsTimerId: null,
      baselineW: 0,
      baselineH: 0,
      lastOrientTs: 0,
      lastInputFocusTs: 0,
      lastHideTs: 0,
      lastCopyTs: 0,
      lastBlurTs: 0,
      lastSoftWarnTs: 0
    };

    // حقن أنماط الحماية ونافذة التحذير والشريط المتحرك والتنبيه السريع
    var style = document.createElement("style");
    style.textContent = [
      ".fz-blur-shield { filter: blur(16px) !important; opacity: 0.15 !important; transition: 0.12s; }",
      ".fz-cheat-backdrop { position:fixed; inset:0; background:rgba(15,23,42,0.82); backdrop-filter:blur(6px); z-index:99999; display:flex; align-items:center; justify-content:center; padding:16px; }",
      ".fz-cheat-card { background:#fff; border:3px solid #dc2626; border-radius:22px; max-width:440px; width:100%; padding:24px 20px; text-align:center; box-shadow:0 24px 60px rgba(220,38,38,0.35); animation:fzPop 0.2s ease-out; }",
      ".fz-cheat-card.warn-card { border-color:#d97706; box-shadow:0 24px 60px rgba(217,119,6,0.3); }",
      ".fz-cheat-ico { width:64px; height:64px; border-radius:50%; background:#fee2e2; color:#dc2626; font-size:2rem; display:flex; align-items:center; justify-content:center; margin:0 auto 12px; border:3px solid #fca5a5; }",
      ".fz-cheat-card.warn-card .fz-cheat-ico { background:#fef3c7; color:#b45309; border-color:#fcd34d; }",
      ".fz-cheat-title { color:#b91c1c; font-size:1.15rem; font-weight:900; margin-bottom:8px; }",
      ".fz-cheat-card.warn-card .fz-cheat-title { color:#92400e; }",
      ".fz-cheat-msg { color:#334155; font-size:0.92rem; font-weight:700; line-height:1.75; margin-bottom:16px; }",
      ".fz-cheat-btn { width:100%; padding:12px 18px; border:none; border-radius:14px; background:linear-gradient(135deg,#dc2626,#b91c1c); color:#fff; font-family:inherit; font-size:0.96rem; font-weight:900; cursor:pointer; }",
      ".fz-cheat-card.warn-card .fz-cheat-btn { background:linear-gradient(135deg,#d97706,#b45309); }",
      ".fz-code-error-ring { border-color:#dc2626 !important; box-shadow:0 0 0 4px rgba(220,38,38,0.2) !important; background:#fef2f2 !important; }",
      ".fz-cheat-toast { position:fixed; top:14px; left:50%; transform:translateX(-50%); z-index:99998; background:linear-gradient(135deg,#991b1b,#dc2626); color:#fff; padding:11px 16px; border-radius:14px; font-weight:900; font-size:0.86rem; box-shadow:0 12px 28px rgba(220,38,38,0.4); border:2px solid #fecaca; max-width:92vw; text-align:center; animation:fzPop 0.2s ease-out; }",
      ".fz-custom-ticker { display:flex !important; align-items:center; gap:8px; background:linear-gradient(135deg,#fffbeb,#fefce8); border:2px solid #f59e0b; border-radius:16px; padding:8px 11px; margin:10px auto 12px; max-width:960px; overflow:hidden; box-shadow:0 6px 18px rgba(217,119,6,0.16); position:relative; z-index:40; }",
      ".fz-custom-ticker.hidden { display:none !important; }",
      ".fz-custom-ticker-badge { background:linear-gradient(135deg,#d97706,#b45309); color:#fff; font-weight:900; font-size:0.78rem; padding:4px 11px; border-radius:999px; white-space:nowrap; flex-shrink:0; }",
      ".fz-custom-ticker-track { flex:1; min-width:0; overflow:hidden; position:relative; direction:ltr; }",
      ".fz-custom-ticker-track.is-static { direction:rtl; text-align:right; overflow:visible; }",
      ".fz-custom-ticker-text { display:inline-block; font-weight:900; font-size:0.9rem; color:#78350f; line-height:1.55; direction:rtl; unicode-bidi:plaintext; }",
      ".fz-custom-ticker-text.is-static { display:block; white-space:normal; word-break:break-word; }",
      ".fz-custom-ticker-text.is-scroll { position:relative; white-space:nowrap; animation:fzMarqueeRtl var(--fz-marquee-dur, 28s) linear infinite; animation-delay:var(--fz-marquee-delay, -2s); will-change:transform, left; }",
      ".fz-custom-ticker:hover .fz-custom-ticker-text.is-scroll, .fz-custom-ticker:active .fz-custom-ticker-text.is-scroll { animation-play-state:paused; }",
      "@keyframes fzMarqueeRtl { 0%{left:0%; transform:translateX(-100%);} 100%{left:100%; transform:translateX(0%);} }",
      ".fz-ticker-link-btn { display:inline-flex; align-items:center; gap:4px; background:linear-gradient(135deg,#0f766e,#0d9488); color:#fff !important; text-decoration:none; font-weight:900; font-size:0.75rem; padding:4px 10px; border-radius:999px; white-space:nowrap; flex-shrink:0; box-shadow:0 2px 6px rgba(0,0,0,0.14); }",
      ".fz-ticker-link-btn:hover { filter:brightness(0.92); }",
      ".fz-ticker-close-btn { border:1px solid rgba(15,23,42,0.18); background:rgba(255,255,255,0.82); color:#334155; width:24px; height:24px; border-radius:50%; font-size:0.74rem; font-weight:900; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; line-height:1; padding:0; }",
      ".fz-ticker-close-btn:hover { background:#fee2e2; color:#b91c1c; border-color:#fca5a5; }",
      ".fz-tier-msg-card { border-radius:16px; padding:12px 15px; margin:10px 0 12px; font-weight:900; font-size:0.93rem; line-height:1.65; text-align:center; border:2px solid #99f6e4; background:linear-gradient(135deg,#f0fdfa,#ecfdf5); color:#0f766e; box-shadow:0 6px 16px rgba(15,118,110,0.1); }",
      ".fz-tier-msg-card.tier-high { border-color:#86efac; background:linear-gradient(135deg,#f0fdf4,#ecfdf5); color:#15803d; }",
      ".fz-tier-msg-card.tier-mid  { border-color:#93c5fd; background:linear-gradient(135deg,#eff6ff,#f0f9ff); color:#1d4ed8; }",
      ".fz-tier-msg-card.tier-low  { border-color:#fcd34d; background:linear-gradient(135deg,#fffbeb,#fef3c7); color:#92400e; }",
      ".fz-sim-bar { position:sticky; top:6px; z-index:99990; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:7px; background:linear-gradient(135deg,#312e81,#4338ca); color:#fff; border:2px solid #a5b4fc; border-radius:14px; padding:8px 12px; margin:8px auto 10px; max-width:920px; box-shadow:0 10px 24px rgba(49,46,129,0.28); font-size:0.8rem; font-weight:800; }",
      ".fz-sim-btns { display:flex; flex-wrap:wrap; align-items:center; gap:5px; }",
      ".fz-sim-btn { border:1px solid rgba(255,255,255,0.4); background:rgba(255,255,255,0.16); color:#fff; border-radius:9px; padding:4px 9px; font-family:inherit; font-size:0.76rem; font-weight:900; cursor:pointer; }",
      ".fz-sim-btn:hover { background:rgba(255,255,255,0.28); }",
      ".fz-sim-btn.accent { background:#fde047; color:#0f172a; border-color:#facc15; }",
      ".fz-sim-btn.active-mode { background:#10b981; color:#fff; border-color:#6ee7b7; box-shadow:0 0 0 2px rgba(16,185,129,0.35); }",
      ".fz-sim-btn.danger-sm { background:#dc2626; color:#fff; border-color:#fca5a5; }",
      ".fz-master-fab { position:fixed; bottom:14px; left:14px; z-index:99992; width:46px; height:46px; border-radius:50%; border:2px solid #fde047; background:linear-gradient(135deg,#312e81,#4338ca); color:#fff; font-size:1.25rem; cursor:pointer; box-shadow:0 10px 24px rgba(49,46,129,0.4); display:none; align-items:center; justify-content:center; }",
      ".fz-blocked-dev-overlay { position:fixed; inset:0; z-index:999998; background:rgba(15,23,42,0.95); backdrop-filter:blur(8px); display:flex; align-items:center; justify-content:center; padding:18px; }",
      ".fz-blocked-dev-card { background:#fff; border:3px solid #dc2626; border-radius:24px; max-width:440px; width:100%; padding:28px 22px; text-align:center; box-shadow:0 24px 60px rgba(220,38,38,0.45); }",
      ".fz-pin-backdrop { position:fixed; inset:0; background:rgba(15,23,42,0.88); backdrop-filter:blur(8px); z-index:99995; display:flex; align-items:center; justify-content:center; padding:16px; }",
      ".fz-pin-card { background:#fff; border:3px solid #0f766e; border-radius:24px; max-width:410px; width:100%; padding:26px 20px; text-align:center; box-shadow:0 24px 60px rgba(15,118,110,0.35); animation:fzPop 0.2s ease-out; }",
      ".fz-pin-ico { width:64px; height:64px; border-radius:50%; background:#f0fdfa; color:#0f766e; font-size:2rem; display:flex; align-items:center; justify-content:center; margin:0 auto 12px; border:3px solid #99f6e4; }",
      ".fz-pin-input { width:100%; padding:13px 14px; border:2px solid #cbd5e1; border-radius:14px; font-family:inherit; font-size:1.25rem; font-weight:900; text-align:center; letter-spacing:4px; outline:none; margin:10px 0 8px; direction:ltr; }",
      ".fz-pin-input:focus { border-color:#0f766e; box-shadow:0 0 0 4px rgba(15,118,110,0.16); }",
      ".fz-pin-btn { width:100%; padding:12px 18px; border:none; border-radius:14px; background:linear-gradient(135deg,#0f766e,#0d9488); color:#fff; font-family:inherit; font-size:0.98rem; font-weight:900; cursor:pointer; }",
      "#examScreen { -webkit-user-select:none; user-select:none; }",
      "#examScreen input, #examScreen textarea { -webkit-user-select:text; user-select:text; }",
      ".fz-net-banner { position:fixed; top:0; left:0; right:0; z-index:99997; padding:9px 14px; text-align:center; font-weight:900; font-size:0.84rem; color:#fff; box-shadow:0 6px 18px rgba(0,0,0,0.22); transition:0.2s; }",
      ".fz-net-banner.offline { background:linear-gradient(135deg,#b91c1c,#dc2626); }",
      ".fz-net-banner.online  { background:linear-gradient(135deg,#15803d,#16a34a); }",
      ".fz-comfort-bar { display:flex; flex-wrap:nowrap; align-items:center; justify-content:space-between; gap:6px; background:#f0fdfa; border:1.5px solid #99f6e4; border-radius:11px; padding:4px 7px; margin:0 auto 7px; max-width:900px; font-size:0.73rem; font-weight:800; color:#0f766e; min-height:34px; }",
      ".fz-comfort-btns { display:flex; align-items:center; gap:5px; flex-wrap:nowrap; flex-shrink:0; }",
      ".fz-font-group { display:inline-flex; align-items:center; gap:2px; background:rgba(255,255,255,0.72); border:1px solid #99f6e4; border-radius:8px; padding:1px 3px; }",
      ".fz-font-lbl { font-size:0.7rem; font-weight:900; color:#0f766e; padding:0 4px 0 2px; white-space:nowrap; }",
      ".fz-cbtn { border:1px solid #99f6e4; background:#fff; color:#0f766e; border-radius:7px; padding:2px 7px; font-family:inherit; font-size:0.73rem; font-weight:900; cursor:pointer; line-height:1.35; white-space:nowrap; transition:0.12s; }",
      ".fz-cbtn:hover { background:#ccfbf1; }",
      ".fz-cbtn.active { background:#0f766e; color:#fff; border-color:#0f766e; }",
      ".fz-cbtn-sq { min-width:23px; height:22px; padding:0; display:inline-flex; align-items:center; justify-content:center; border:none; background:transparent; font-size:0.86rem; font-weight:900; }",
      ".fz-cbtn-sq:hover { background:#ccfbf1; border-radius:5px; }",
      ".fz-cbtn-pct { min-width:34px; height:22px; padding:0 3px; border:none; border-right:1px solid #cbd5e1; border-left:1px solid #cbd5e1; border-radius:0; background:transparent; font-size:0.69rem; font-weight:900; direction:ltr; }",
      ".fz-cbtn-dark { height:24px; padding:0 8px; display:inline-flex; align-items:center; gap:3px; border-radius:8px; }",
      "body.fz-dark .fz-font-group { background:#0f172a; border-color:#475569; }",
      "body.fz-dark .fz-font-lbl { color:#99f6e4; }",
      "body.fz-dark .fz-cbtn-pct { border-color:#334155; }",
      "body.fz-dark { background:#0f172a !important; color:#e2e8f0 !important; }",
      "body.fz-dark .card, body.fz-dark .q-card, body.fz-dark .question-card, body.fz-dark .start-card, body.fz-dark .result-card, body.fz-dark #examScreen, body.fz-dark .rules-box { background:#1e293b !important; color:#f1f5f9 !important; border-color:#334155 !important; }",
      "body.fz-dark .opt, body.fz-dark .option, body.fz-dark .option-btn, body.fz-dark label.opt-label { background:#0f172a !important; color:#f1f5f9 !important; border-color:#475569 !important; }",
      "body.fz-dark input, body.fz-dark select, body.fz-dark textarea { background:#0f172a !important; color:#f8fafc !important; border-color:#475569 !important; }",
      "body.fz-dark .fz-comfort-bar { background:#1e293b; border-color:#475569; color:#99f6e4; }",
      "body.fz-dark .fz-cbtn { background:#0f172a; color:#99f6e4; border-color:#475569; }",
      ".fz-remember-bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; background:linear-gradient(135deg,#ecfdf5,#f0fdfa); border:1.5px solid #86efac; border-radius:13px; padding:8px 11px; margin:8px 0 10px; font-size:0.81rem; font-weight:800; color:#166534; }",
      ".fz-switch-btn { border:1px solid #0f766e; background:#fff; color:#0f766e; border-radius:9px; padding:4px 10px; font-family:inherit; font-size:0.76rem; font-weight:900; cursor:pointer; }",
      ".fz-switch-btn:hover { background:#0f766e; color:#fff; }",
      ".fz-custom-cert-card { background:linear-gradient(135deg,#fffbeb,#f0fdfa); border:2px solid #0f766e; border-radius:18px; padding:14px; margin:14px 0; text-align:center; box-shadow:0 10px 26px rgba(15,118,110,0.14); }",
      ".fz-custom-cert-card img { max-width:100%; height:auto; border-radius:12px; border:2px solid #cbd5e1; margin:10px auto; display:block; box-shadow:0 8px 20px rgba(0,0,0,0.16); }",
      ".fz-cert-actions { display:flex; flex-wrap:wrap; gap:8px; justify-content:center; margin-top:8px; }",
      ".fz-cert-btn { border:none; border-radius:12px; padding:10px 16px; font-family:inherit; font-size:0.88rem; font-weight:900; cursor:pointer; color:#fff; }",
      ".fz-cert-btn.dl { background:linear-gradient(135deg,#0f766e,#0d9488); }",
      ".fz-cert-btn.sh { background:linear-gradient(135deg,#15803d,#16a34a); }",
      ".fz-cert-switcher { display:flex; flex-wrap:wrap; justify-content:center; gap:6px; margin:8px 0 6px; }",
      ".fz-cert-sw-pill { border:1.5px solid #cbd5e1; background:#fff; color:#334155; border-radius:999px; padding:5px 11px; font-family:inherit; font-size:0.77rem; font-weight:900; cursor:pointer; transition:0.14s; }",
      ".fz-cert-sw-pill.active { background:#0f766e; color:#fff; border-color:#0f766e; box-shadow:0 3px 8px rgba(15,118,110,0.24); }",
      ".fz-safe-exit-bar { margin:14px auto 6px; padding:12px; background:linear-gradient(135deg,#fffbeb,#fef3c7); border:2px solid #f59e0b; border-radius:16px; text-align:center; max-width:560px; box-shadow:0 6px 18px rgba(217,119,6,0.14); }",
      ".fz-safe-exit-btn { width:100%; border:none; background:linear-gradient(135deg,#d97706,#b45309); color:#ffffff; border-radius:12px; padding:11px 16px; font-family:inherit; font-size:0.88rem; font-weight:900; cursor:pointer; box-shadow:0 4px 12px rgba(180,83,9,0.25); }",
      ".fz-safe-exit-btn:hover { filter:brightness(0.95); }",
      ".fz-autosaved-notice { background:linear-gradient(135deg,#ecfdf5,#f0fdfa); border:1.5px solid #86efac; color:#166534; border-radius:13px; padding:10px 14px; margin:10px auto; text-align:center; font-size:0.86rem; font-weight:900; line-height:1.6; max-width:560px; }",
      ".fz-lock-bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; background:linear-gradient(135deg,#fffbeb,#fef3c7); border:1.5px solid #f59e0b; border-radius:13px; padding:9px 11px; margin:8px 0 10px; font-size:0.81rem; font-weight:800; color:#92400e; }",
      ".fz-lock-bar.approved { background:linear-gradient(135deg,#ecfdf5,#d1fae5); border-color:#16a34a; color:#166534; }",
      ".fz-sib-btn { border:none; background:linear-gradient(135deg,#d97706,#b45309); color:#fff; border-radius:10px; padding:7px 12px; font-family:inherit; font-size:0.79rem; font-weight:900; cursor:pointer; }",
      ".fz-sib-btn:hover { filter:brightness(0.95); }",
      ".fz-sib-modal { background:#fff; border:2.5px solid #0f766e; border-radius:22px; max-width:460px; width:100%; max-height:90vh; overflow-y:auto; padding:20px 18px; text-align:right; box-shadow:0 24px 60px rgba(15,23,42,0.35); animation:fzPop 0.2s ease-out; }",
      ".fz-sib-tabs { display:grid; grid-template-columns:1fr 1fr; gap:5px; background:#e2e8f0; padding:4px; border-radius:12px; margin:10px 0 12px; }",
      ".fz-sib-tab { border:none; background:transparent; border-radius:9px; padding:7px 6px; font-family:inherit; font-size:0.8rem; font-weight:900; color:#475569; cursor:pointer; }",
      ".fz-sib-tab.active { background:#fff; color:#0f766e; box-shadow:0 2px 6px rgba(0,0,0,0.08); }",
      ".fz-sib-inp { width:100%; padding:10px 12px; border:1.5px solid #cbd5e1; border-radius:11px; font-family:inherit; font-size:0.88rem; font-weight:800; outline:none; margin-bottom:8px; background:#fff; color:#0f172a; }",
      ".fz-sib-inp:focus { border-color:#0f766e; box-shadow:0 0 0 3px rgba(15,118,110,0.12); }",
      ".fz-roster-ok-pill { background:#dcfce7; border:1.5px solid #86efac; color:#166534; border-radius:10px; padding:6px 10px; font-size:0.8rem; font-weight:900; margin:6px 0 8px; }",
      ".fz-roster-err-pill { background:#fef2f2; border:1.5px solid #fca5a5; color:#991b1b; border-radius:10px; padding:6px 10px; font-size:0.8rem; font-weight:900; margin:6px 0 8px; }",
      ".fz-locked-field { background:#f0fdf4 !important; border-color:#86efac !important; color:#14532d !important; font-weight:900 !important; }",
      ".fz-soft-toast { position:fixed; top:12px; left:50%; transform:translateX(-50%); z-index:99998; background:linear-gradient(135deg,#fffbeb,#fef3c7); color:#92400e; padding:10px 15px; border-radius:14px; font-weight:900; font-size:0.84rem; box-shadow:0 10px 26px rgba(217,119,6,0.28); border:2px solid #f59e0b; max-width:92vw; text-align:center; animation:fzPop 0.18s ease-out; pointer-events:none; }",
      ".fz-prestart-note { background:linear-gradient(135deg,#fffbeb,#fefce8); border:1.5px solid #fcd34d; color:#92400e; border-radius:12px; padding:7px 11px; margin:8px 0; font-size:0.79rem; font-weight:800; text-align:center; line-height:1.55; }",
      ".fz-shield-pill { display:inline-flex; align-items:center; gap:4px; padding:2px 8px; border-radius:999px; font-size:0.71rem; font-weight:900; background:#dcfce7; color:#166534; border:1px solid #86efac; white-space:nowrap; cursor:pointer; flex-shrink:0; line-height:1.4; }",
      ".fz-shield-pill.warn { background:#fef3c7; color:#92400e; border-color:#f59e0b; }",
      ".fz-shield-pill.danger { background:#fee2e2; color:#b91c1c; border-color:#f87171; }",
      "body.fz-exam-running, body.fz-exam-running html { overscroll-behavior-y: contain !important; }",
      ".fz-watermark-layer { position:fixed; inset:0; z-index:9990; pointer-events:none; user-select:none; -webkit-user-select:none; background-repeat:repeat; background-position:center; opacity:0.072; }",
      "body.fz-dark .fz-watermark-layer { opacity:0.105; }",
      ".fz-split-shield { position:fixed; inset:0; z-index:999994; background:rgba(15,23,42,0.97); backdrop-filter:blur(10px); display:flex; align-items:center; justify-content:center; padding:16px; }",
      ".fz-split-card { background:#fff; border:3px solid #dc2626; border-radius:22px; max-width:440px; width:100%; padding:22px 18px; text-align:center; box-shadow:0 24px 60px rgba(220,38,38,0.45); animation:fzPop 0.18s ease-out; }",
      ".fz-split-badge { display:inline-block; background:#fee2e2; color:#b91c1c; border:1.5px solid #fca5a5; border-radius:999px; padding:4px 12px; font-size:0.8rem; font-weight:900; margin-bottom:10px; }",
      ".fz-split-btn { width:100%; padding:11px 16px; border:none; border-radius:13px; background:linear-gradient(135deg,#0f766e,#0d9488); color:#fff; font-family:inherit; font-size:0.92rem; font-weight:900; cursor:pointer; margin-top:8px; }",
      ".fz-privacy-curtain { position:fixed; inset:0; z-index:999999; background:#020617; color:#fef08a; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:24px; font-weight:900; font-size:1.15rem; line-height:1.8; }",
      "@media print { #examScreen, .q-card, .question-card, .options, .opt, header, .hero { display:none !important; visibility:hidden !important; } body::before { content:'🚫 ممنوع طباعة أو حفظ أسئلة الاختبار — الفيروز في العلوم والكيمياء'; display:block; padding:60px 20px; text-align:center; font-size:22px; font-weight:900; color:#dc2626; } }",
      ".fz-sl-block-overlay { position:fixed; inset:0; z-index:999997; background:linear-gradient(155deg,#0f766e,#115e59); display:flex; align-items:center; justify-content:center; padding:18px; }",
      ".fz-sl-block-card { background:#fff; border:3px solid #99f6e4; border-radius:24px; max-width:440px; width:100%; padding:28px 22px; text-align:center; box-shadow:0 24px 60px rgba(0,0,0,0.34); }",
      ".fz-cert-btn.ph { background:linear-gradient(135deg,#7c3aed,#6d28d9); }",
      ".fz-cert-btn.pr { background:linear-gradient(135deg,#0284c7,#2563eb); }",
      ".fz-ph-swatches { display:flex; align-items:center; gap:6px; flex-wrap:wrap; }",
      ".fz-ph-sw { width:24px; height:24px; border-radius:50%; border:2px solid #cbd5e1; cursor:pointer; padding:0; }",
      ".fz-ph-sw.active { box-shadow:0 0 0 3px rgba(124,58,237,0.35); border-color:#7c3aed; }",
      ".fz-ph-backdrop { position:fixed; inset:0; z-index:999996; background:rgba(15,23,42,0.88); backdrop-filter:blur(7px); display:flex; align-items:center; justify-content:center; padding:12px; }",
      ".fz-ph-modal { background:#fff; border-radius:22px; width:100%; max-width:560px; max-height:92vh; overflow-y:auto; padding:16px; text-align:right; box-shadow:0 24px 60px rgba(0,0,0,0.4); }",
      ".fz-ph-stage { position:relative; width:100%; min-height:200px; background:#f1f5f9; border:1.5px solid #cbd5e1; border-radius:14px; overflow:hidden; touch-action:none; user-select:none; -webkit-user-select:none; margin:9px 0; text-align:center; display:flex; align-items:center; justify-content:center; }",
      ".fz-ph-loading { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; background:rgba(241,245,249,0.92); color:#0f766e; font-size:0.88rem; font-weight:900; z-index:4; }",
      ".fz-timebar-wrap { display:flex; flex-direction:column; gap:3px; margin-top:5px; width:100%; }",
      ".fz-timebar-head { display:flex; align-items:center; justify-content:space-between; gap:6px; font-size:0.71rem; font-weight:900; color:#0f766e; line-height:1.25; }",
      ".fz-timebar-head.warn { color:#b45309; }",
      ".fz-timebar-head.danger { color:#dc2626; }",
      ".fz-timebar-track { width:100%; height:7px; border-radius:999px; background:#e2e8f0; overflow:hidden; position:relative; box-shadow:inset 0 1px 2px rgba(15,23,42,0.1); }",
      ".fz-timebar-fill { height:100%; width:100%; border-radius:999px; background:linear-gradient(90deg,#0f766e,#10b981); transition:width 0.82s linear, background 0.3s ease; }",
      ".fz-timebar-fill.warn { background:linear-gradient(90deg,#d97706,#f59e0b); }",
      ".fz-timebar-fill.danger { background:linear-gradient(90deg,#b91c1c,#ef4444); animation:fzTimePulse 0.85s ease-in-out infinite; }",
      "body.fz-dark .fz-timebar-track { background:#334155; }",
      "body.fz-dark .fz-timebar-head { color:#5eead4; }",
      "body.fz-dark .fz-timebar-head.warn { color:#fbbf24; }",
      "body.fz-dark .fz-timebar-head.danger { color:#f87171; }",
      "@keyframes fzTimePulse { 0%,100%{opacity:1;} 50%{opacity:0.48;} }",
      ".fz-time-sound-btn { border:1px solid #99f6e4; background:#ffffff; color:#0f766e; border-radius:999px; padding:1px 7px; font-family:inherit; font-size:0.68rem; font-weight:900; cursor:pointer; line-height:1.35; display:inline-flex; align-items:center; gap:3px; }",
      ".fz-time-sound-btn.muted { background:#f1f5f9; color:#64748b; border-color:#cbd5e1; }",
      "body.fz-dark .fz-time-sound-btn { background:#0f172a; color:#5eead4; border-color:#475569; }",
      "body.fz-single-timebar #qTimerWrap, body.fz-single-timebar #qTimerBar, body.fz-single-timebar #qTimerTrack, body.fz-single-timebar #questionTimerWrap, body.fz-single-timebar #questionTimerBar, body.fz-single-timebar .q-timer-wrap, body.fz-single-timebar .q-timer-bar, body.fz-single-timebar .q-timer-track, body.fz-single-timebar .timer-bar, body.fz-single-timebar .timer-track, body.fz-single-timebar .timer-progress, body.fz-single-timebar .q-time-bar, body.fz-single-timebar .time-bar { display:none !important; }",
      "body.fz-perq-single-bar .exam-topbar .progress-track, body.fz-perq-single-bar .exam-topbar .progress-bar, body.fz-perq-single-bar .exam-header .progress-track, body.fz-perq-single-bar .exam-header .progress-bar, body.fz-perq-single-bar .top-meta .progress-track, body.fz-perq-single-bar .top-meta .progress-bar, body.fz-perq-single-bar #progressBarWrap, body.fz-perq-single-bar #progressTrack { display:none !important; }",
      ".fz-cloud-res-card { background:#ffffff; border:2px solid #0f766e; border-radius:20px; padding:18px 15px; margin:10px auto 14px; text-align:center; box-shadow:0 14px 34px rgba(15,118,110,0.14); max-width:680px; }",
      "body.fz-dark .fz-cloud-res-card { background:#1e293b !important; border-color:#0d9488 !important; color:#f1f5f9 !important; }",
      ".fz-cloud-res-badge { display:inline-block; background:#dcfce7; color:#166534; border:1.5px solid #86efac; border-radius:999px; padding:4px 14px; font-size:0.8rem; font-weight:900; margin-bottom:10px; }",
      ".fz-cloud-res-score { display:inline-flex; align-items:baseline; justify-content:center; gap:10px; background:linear-gradient(135deg,#0f766e,#0d9488); color:#ffffff; border-radius:18px; padding:12px 24px; margin:10px auto; box-shadow:0 8px 22px rgba(15,118,110,0.25); }",
      ".fz-cloud-res-rev { text-align:right; margin-top:14px; display:flex; flex-direction:column; gap:8px; max-height:420px; overflow-y:auto; }",
      ".fz-cloud-res-rev-item { border-radius:12px; padding:10px 12px; border:1.5px solid #e2e8f0; background:#f8fafc; font-size:0.84rem; font-weight:700; line-height:1.6; }",
      ".fz-cloud-res-rev-item.ok { background:#f0fdf4; border-color:#86efac; }",
      ".fz-cloud-res-rev-item.bad { background:#fef2f2; border-color:#fca5a5; }",
      ".fz-cloud-res-rev-item.timeout { background:#eff6ff; border-color:#60a5fa; }",
      ".fz-encourage-toast { position:fixed; top:14px; left:50%; transform:translateX(-50%); z-index:99996; pointer-events:none; background:linear-gradient(135deg,#0f766e,#0d9488); color:#ffffff; padding:10px 18px; border-radius:999px; font-weight:900; font-size:0.88rem; box-shadow:0 12px 30px rgba(15,118,110,0.34); border:2px solid #99f6e4; max-width:92vw; text-align:center; line-height:1.5; animation:fzEncIn 0.24s cubic-bezier(.22,1,.36,1); transition:opacity 0.28s ease, transform 0.28s ease; }",
      ".fz-encourage-toast.tone-gold { background:linear-gradient(135deg,#b45309,#d97706); border-color:#fde68a; box-shadow:0 12px 30px rgba(217,119,6,0.35); }",
      ".fz-encourage-toast.tone-violet { background:linear-gradient(135deg,#6d28d9,#7c3aed); border-color:#ddd6fe; box-shadow:0 12px 30px rgba(124,58,237,0.35); }",
      ".fz-encourage-toast.tone-green { background:linear-gradient(135deg,#15803d,#16a34a); border-color:#86efac; box-shadow:0 12px 30px rgba(22,163,74,0.35); }",
      ".fz-encourage-toast.fade-out { opacity:0; transform:translateX(-50%) translateY(-10px) scale(0.95); }",
      "@keyframes fzEncIn { from{opacity:0;transform:translateX(-50%) translateY(-16px) scale(0.94);} to{opacity:1;transform:translateX(-50%) translateY(0) scale(1);} }",
      ".fz-kicked-overlay { position:fixed; inset:0; z-index:999999; background:rgba(15,23,42,0.96); backdrop-filter:blur(8px); display:flex; align-items:center; justify-content:center; padding:18px; }",
      ".fz-kicked-card { background:#ffffff; border:3px solid #dc2626; border-radius:24px; max-width:440px; width:100%; padding:28px 22px; text-align:center; box-shadow:0 24px 60px rgba(220,38,38,0.45); animation:fzPop 0.2s ease-out; }",
      ".fz-kicked-ico { width:72px; height:72px; border-radius:50%; background:#fee2e2; color:#dc2626; font-size:2.2rem; font-weight:900; display:flex; align-items:center; justify-content:center; margin:0 auto 12px; border:3px solid #f87171; }",
      ".fz-ph-stage canvas { display:block; width:100%; height:auto; touch-action:none; cursor:grab; }",
      ".fz-ph-stage canvas:active { cursor:grabbing; }",
      ".fz-ph-seg { display:grid; grid-template-columns:1fr 1fr; gap:5px; background:#e2e8f0; padding:4px; border-radius:11px; margin:7px 0; }",
      ".fz-ph-seg button { border:none; background:transparent; border-radius:8px; padding:7px 6px; font-family:inherit; font-size:0.79rem; font-weight:900; color:#475569; cursor:pointer; }",
      ".fz-ph-seg button.active { background:#fff; color:#0f766e; box-shadow:0 2px 6px rgba(0,0,0,0.1); }",
      ".fz-ph-row { display:flex; align-items:center; gap:8px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:10px; padding:6px 10px; margin-bottom:6px; font-size:0.79rem; font-weight:800; color:#334155; }",
      ".fz-ph-row input[type=range] { flex:1; accent-color:#7c3aed; }",
      "@media (min-width: 1080px) { .container, main, .exam-wrap { max-width: 980px !important; } }",
      "@media (min-width: 680px) and (max-width: 1079px) { .container, main, .exam-wrap { max-width: 820px !important; } }",
      "@media (max-width: 679px) { .fz-comfort-bar { font-size: 0.71rem; padding: 3px 6px; } .fz-sim-bar { font-size: 0.75rem; padding: 7px 9px; } }",
      "@media (max-width: 350px) { .fz-font-lbl { display: none; } }",
      "/* ===== V25 COMPACT EXAM SPACING + AUTO-SCROLL TO QUESTION (الهيدر بحجمه الطبيعي الكامل + التركيز التلقائي على السؤال والاختيارات) ===== */",
      "body.fz-exam-running { padding-bottom: 24px !important; }",
      "body.fz-exam-running #examScreen { min-height: 100vh; min-height: 100dvh; }",
      "body.fz-exam-running .fz-comfort-bar { padding: 3px 7px !important; margin: 0 auto 6px !important; border-radius: 10px !important; min-height: 32px !important; gap: 5px !important; }",
      "body.fz-exam-running .fz-comfort-bar .fz-cbtn-dark { height: 23px !important; padding: 0 7px !important; font-size: 0.71rem !important; }",
      "body.fz-exam-running .exam-topbar, body.fz-exam-running .exam-header, body.fz-exam-running .top-meta { padding: 7px 10px !important; margin-bottom: 7px !important; border-radius: 13px !important; gap: 5px !important; }",
      "body.fz-exam-running .et-row { gap: 6px !important; }",
      "body.fz-exam-running .q-counter, body.fz-exam-running #qCounter { font-size: 0.84rem !important; }",
      "body.fz-exam-running .timer-pill, body.fz-exam-running #timerDisplay { padding: 3px 10px !important; font-size: 0.82rem !important; }",
      "body.fz-exam-running .q-map-toggle, body.fz-exam-running #toggleQMapBtn { padding: 3px 8px !important; font-size: 0.75rem !important; }",
      "body.fz-exam-running .progress-track, body.fz-exam-running .progress-bar { height: 5px !important; }",
      "body.fz-exam-running .q-card, body.fz-exam-running .question-card { padding: 11px 12px !important; margin-bottom: 8px !important; border-radius: 16px !important; }",
      "body.fz-exam-running .q-badges-row { margin-bottom: 6px !important; gap: 5px !important; }",
      "body.fz-exam-running .lesson-tag, body.fz-exam-running .lv-chip, body.fz-exam-running .q-badge { padding: 2px 8px !important; font-size: 0.72rem !important; }",
      "body.fz-exam-running .question-text, body.fz-exam-running #questionText, body.fz-exam-running .q-text { font-size: calc(clamp(0.9rem, 3.7vw, 1.04rem) * var(--fz-scale, 1)) !important; line-height: 1.5 !important; margin-bottom: 9px !important; }",
      "body.fz-exam-running .question-text svg, body.fz-exam-running .q-card svg, body.fz-exam-running .q-card img { max-height: 170px !important; width: auto !important; max-width: 100% !important; margin: 5px auto !important; }",
      "body.fz-exam-running .options-grid, body.fz-exam-running .options, body.fz-exam-running #optionsContainer, body.fz-exam-running #optionsList { gap: 6px !important; }",
      "body.fz-exam-running .opt-btn, body.fz-exam-running .option-btn, body.fz-exam-running .option, body.fz-exam-running .opt, body.fz-exam-running label.opt-label { padding: 8px 11px !important; min-height: 38px !important; gap: 9px !important; border-radius: 12px !important; font-size: calc(clamp(0.85rem, 3.4vw, 0.95rem) * var(--fz-scale, 1)) !important; line-height: 1.42 !important; margin: 0 !important; }",
      "body.fz-exam-running .opt-letter { min-width: 26px !important; width: 26px !important; height: 26px !important; border-radius: 8px !important; font-size: 0.8rem !important; }",
      "body.fz-exam-running .nav-bar, body.fz-exam-running .nav-btns, body.fz-exam-running .exam-nav { gap: 8px !important; margin-top: 2px !important; }",
      "body.fz-exam-running .nav-bar .btn, body.fz-exam-running .nav-btns .btn, body.fz-exam-running #nextBtn, body.fz-exam-running #prevBtn, body.fz-exam-running #submitBtn { padding: 9px 13px !important; font-size: 0.89rem !important; border-radius: 12px !important; }",
      "body.fz-no-back-nav #prevBtn, body.fz-no-back-nav .prev-btn, body.fz-no-back-nav button[id*='prev' i] { display: none !important; }",
      "body.fz-no-back-nav #qMapGrid button.fz-locked-back-dot, body.fz-no-back-nav .q-dot.fz-locked-back-dot { opacity: 0.42 !important; cursor: not-allowed !important; }",
      "@keyframes fzPop { from{opacity:0;transform:scale(0.92);} to{opacity:1;transform:scale(1);} }",
      ".fz-cache-update-bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; background:linear-gradient(135deg,#fef3c7,#fffbeb); border:2px solid #f59e0b; border-radius:14px; padding:9px 12px; margin:8px auto 10px; max-width:920px; font-size:0.82rem; font-weight:900; color:#92400e; box-shadow:0 6px 18px rgba(217,119,6,0.18); }",
      ".fz-cache-update-btn { border:none; background:linear-gradient(135deg,#d97706,#b45309); color:#fff; border-radius:10px; padding:6px 13px; font-family:inherit; font-size:0.8rem; font-weight:900; cursor:pointer; white-space:nowrap; }"
    ].join("\n");
    document.head.appendChild(style);

    // محرك الصوت الموحّد (يفك قفل الصوت على أندرويد وآيفون من أول لمسة + اهتزاز احتياطي)
    var fzSharedAudioCtx = null;
    function getUnlockedAudioCtx() {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!fzSharedAudioCtx || fzSharedAudioCtx.state === "closed") {
          fzSharedAudioCtx = new AC();
        }
        if (fzSharedAudioCtx.state === "suspended" && typeof fzSharedAudioCtx.resume === "function") {
          try { fzSharedAudioCtx.resume().catch(function () {}); } catch (eR) {}
        }
        return fzSharedAudioCtx;
      } catch (e) {
        return null;
      }
    }
    (function armAudioAutoUnlock() {
      function unlockNow() {
        var ctx = getUnlockedAudioCtx();
        if (!ctx) return;
        try {
          if (ctx.state === "suspended") ctx.resume().catch(function () {});
          var buf = ctx.createBuffer(1, 1, 22050);
          var src = ctx.createBufferSource();
          src.buffer = buf;
          src.connect(ctx.destination);
          if (typeof src.start === "function") src.start(0);
        } catch (e) {}
      }
      ["pointerdown", "touchstart", "click", "keydown"].forEach(function (ev) {
        document.addEventListener(ev, unlockNow, { passive: true, capture: true });
      });
    })();

    function triggerHapticPulse(pattern) {
      try {
        if (navigator && typeof navigator.vibrate === "function") navigator.vibrate(pattern);
      } catch (e) {}
    }

    function playWarningBeep() {
      triggerHapticPulse([180, 75, 180]);
      try {
        var ctx = getUnlockedAudioCtx();
        if (!ctx) return;
        function emitAlarm() {
          try {
            var now = ctx.currentTime;
            [0, 0.24].forEach(function (off) {
              var osc = ctx.createOscillator();
              var gain = ctx.createGain();
              osc.type = "sawtooth";
              osc.frequency.setValueAtTime(860, now + off);
              osc.frequency.exponentialRampToValueAtTime(520, now + off + 0.19);
              gain.gain.setValueAtTime(0.001, now + off);
              gain.gain.linearRampToValueAtTime(0.42, now + off + 0.018);
              gain.gain.exponentialRampToValueAtTime(0.001, now + off + 0.21);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start(now + off);
              osc.stop(now + off + 0.22);
            });
          } catch (e1) {}
        }
        if (ctx.state === "suspended" && typeof ctx.resume === "function") {
          ctx.resume().then(emitAlarm).catch(emitAlarm);
        } else {
          emitAlarm();
        }
      } catch (e) {}
    }

    function showQuickRedToast(msg) {
      var old = document.getElementById("fzCheatToast");
      if (old && old.parentNode) old.parentNode.removeChild(old);
      var el = document.createElement("div");
      el.id = "fzCheatToast";
      el.className = "fz-cheat-toast";
      el.textContent = msg;
      document.body.appendChild(el);
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 3600);
    }

    function showSoftWarningToast(msg, durationMs) {
      var old = document.getElementById("fzSoftToast");
      if (old && old.parentNode) old.parentNode.removeChild(old);
      var el = document.createElement("div");
      el.id = "fzSoftToast";
      el.className = "fz-soft-toast";
      el.textContent = msg;
      document.body.appendChild(el);
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, durationMs || 3200);
    }

    function playSoftTapBeep() {
      triggerHapticPulse(75);
      try {
        var ctx = getUnlockedAudioCtx();
        if (!ctx) return;
        function emitSoft() {
          try {
            var now = ctx.currentTime;
            var osc = ctx.createOscillator();
            var gain = ctx.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(740, now);
            osc.frequency.exponentialRampToValueAtTime(580, now + 0.16);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.24, now + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.19);
          } catch (e1) {}
        }
        if (ctx.state === "suspended" && typeof ctx.resume === "function") {
          ctx.resume().then(emitSoft).catch(emitSoft);
        } else {
          emitSoft();
        }
      } catch (e) {}
    }

    function isCurrentExamComprehensive() {
      var c = runtimeState.catalogDoc || {};
      var uid = String(c.unitId || examMeta.unitId || "").trim().toUpperCase();
      if (uid === "SH1" || uid === "SH2" || /^SH\d*/.test(uid)) return true;
      var raw = String((c.filePath || "") + " " + (c.fileName || "") + " " + (c.examTitle || examMeta.examTitle || "") + " " + examId + " " + window.location.pathname).toLowerCase();
      var ar = normAr(raw);
      if (/(^|[\/_\-\s])(sh[12]?|she)([\/_\-\.\s]|$)/.test(raw)) return true;
      if (/(?:شامل|المنهج كامل|مراجعه عامه|نهايه العام)/.test(ar)) return true;
      return false;
    }

    function showAlertModal(title, msgHtml, btnText, isWarnStyle, onClose) {
      var old = document.getElementById("fzCheatModal");
      if (old && old.parentNode) old.parentNode.removeChild(old);
      var wrap = document.createElement("div");
      wrap.id = "fzCheatModal";
      wrap.className = "fz-cheat-backdrop";
      wrap.innerHTML =
        '<div class="fz-cheat-card' + (isWarnStyle ? " warn-card" : "") + '">' +
          '<div class="fz-cheat-ico">' + (isWarnStyle ? "🔐" : "🚨") + "</div>" +
          '<div class="fz-cheat-title">' + escapeSafe(title) + "</div>" +
          '<div class="fz-cheat-msg">' + msgHtml + "</div>" +
          '<button type="button" id="fzCheatOkBtn" class="fz-cheat-btn">' + escapeSafe(btnText || "حسناً") + "</button>" +
        "</div>";
      document.body.appendChild(wrap);
      document.getElementById("fzCheatOkBtn").addEventListener("click", function () {
        if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
        if (typeof onClose === "function") onClose();
      });
    }

    function showCheatWarningModal(title, msgHtml, isLockedOut) {
      showAlertModal(
        title,
        msgHtml,
        isLockedOut ? "حسناً — عرض النتيجة المسجّلة" : "فهمت — العودة للامتحان الآن",
        false
      );
    }

    // =========================================================================
    // 1) تحسين شهادة التقدير تلقائياً (منع قص اسم الامتحان + العبارة التشجيعية)
    // =========================================================================
    (function patchCertificateCanvasText() {
      if (typeof CanvasRenderingContext2D === "undefined") return;
      if (CanvasRenderingContext2D.prototype.__fzCertPatched) return;
      var origFillText = CanvasRenderingContext2D.prototype.fillText;
      CanvasRenderingContext2D.prototype.fillText = function (text, x, y, maxWidth) {
        try {
          var s = String(text || "");
          var cw = (this.canvas && this.canvas.width) ? this.canvas.width : 0;

          if (cw >= 800 && s.indexOf("لإتمامه:") !== -1) {
            var displayStr = s;
            if (runtimeState.shortCertTitle && runtimeState.shortCertTitle.trim()) {
              displayStr = "لإتمامه: " + runtimeState.shortCertTitle.trim();
            }
            var availW = cw - 150;
            var curFont = this.font || "bold 24px Cairo, Tahoma, Arial";
            var measured = this.measureText(displayStr).width;
            if (measured > availW) {
              var mSize = curFont.match(/(\d+(?:\.\d+)?)px/);
              var origPx = mSize ? parseFloat(mSize[1]) : 24;
              var scaledPx = Math.max(16, Math.floor(origPx * (availW / measured)));
              this.save();
              this.font = curFont.replace(/(\d+(?:\.\d+)?)px/, scaledPx + "px");
              origFillText.call(this, displayStr, x, y, availW);
              this.restore();
              return;
            }
            return origFillText.call(this, displayStr, x, y, maxWidth);
          }

          if (cw >= 800 && s.indexOf("مع أطيب التمنيات بدوام التفوق والنجاح") !== -1) {
            var resolvedNoteStr = (runtimeState.certFooterNote && runtimeState.certFooterNote.trim()) ? runtimeState.certFooterNote.trim() : "";
            if (!resolvedNoteStr && typeof getTierEncouragementForCurrentStudent === "function") {
              resolvedNoteStr = getTierEncouragementForCurrentStudent() || "";
            }
            if (resolvedNoteStr) {
              var noteStr = resolvedNoteStr;
              var maxNoteW = Math.min(cw * 0.56, 620);
              var cFont = this.font || "700 18px Cairo, Tahoma, Arial";
              var wNote = this.measureText(noteStr).width;
              if (wNote > maxNoteW) {
                var m2 = cFont.match(/(\d+(?:\.\d+)?)px/);
                var px2 = m2 ? parseFloat(m2[1]) : 18;
                var sc2 = Math.max(13, Math.floor(px2 * (maxNoteW / wNote)));
                this.save();
                this.font = cFont.replace(/(\d+(?:\.\d+)?)px/, sc2 + "px");
                origFillText.call(this, noteStr, x, y, maxNoteW);
                this.restore();
                return;
              }
              return origFillText.call(this, noteStr, x, y, maxWidth);
            }
          }
        } catch (e) {}
        return origFillText.call(this, text, x, y, maxWidth);
      };
      CanvasRenderingContext2D.prototype.__fzCertPatched = true;
    })();

    // =========================================================================
    // 2) إلزام المجموعات الرسمية السحابية (منع ظهور "المجموعة الأولى" أو غيرها)
    // =========================================================================
    function findGroupSelectEl() {
      return document.getElementById("studentGroup") ||
             document.getElementById("groupSelect") ||
             document.querySelector('select[id*="group" i]');
    }

    function enforceOfficialGroupsOnSelect() {
      var sel = findGroupSelectEl();
      if (!sel || !Array.isArray(runtimeState.officialGroups) || !runtimeState.officialGroups.length) return;

      var official = runtimeState.officialGroups.slice();
      var prevVal = sel.value;

      var currentVals = [];
      for (var i = 0; i < sel.options.length; i++) {
        var v = sel.options[i].value;
        if (v && v !== "__other__") currentVals.push(v);
      }
      var hasOtherOpt = Array.prototype.some.call(sel.options, function (o) { return o.value === "__other__"; });
      var exactMatch = currentVals.length === official.length &&
        currentVals.every(function (v, idx) { return v === official[idx]; }) &&
        (hasOtherOpt === !!runtimeState.allowManualGroup);

      if (!exactMatch) {
        sel.innerHTML = "";
        var ph = document.createElement("option");
        ph.value = "";
        ph.textContent = "— اختر مجموعتك —";
        sel.appendChild(ph);

        official.forEach(function (gName) {
          var opt = document.createElement("option");
          opt.value = gName;
          opt.textContent = gName;
          sel.appendChild(opt);
        });

        if (runtimeState.allowManualGroup) {
          var otherOpt = document.createElement("option");
          otherOpt.value = "__other__";
          otherOpt.textContent = "➕ مجموعة أخرى (كتابة يدوية)";
          sel.appendChild(otherOpt);
        }

        if (prevVal) {
          var stripAl = function (s) { return normAr(s).replace(/^ال/, ""); };
          var matched = official.find(function (g) {
            return g === prevVal || normAr(g) === normAr(prevVal) || stripAl(g) === stripAl(prevVal);
          });
          if (matched) sel.value = matched;
        }
      }

      // قفل المجموعة تلقائياً عند الدخول عبر رابط ذكي مخصّص (مثل أولاد فقط أو بنات فقط)
      if (runtimeState.lockedGroup) {
        var lg = String(runtimeState.lockedGroup).trim();
        var lgNorm = normAr(lg).replace(/^ال/, "");
        var lgMatch = official.find(function (g) {
          return g === lg || normAr(g) === normAr(lg) || normAr(g).replace(/^ال/, "") === lgNorm;
        }) || lg;
        var hasLgOpt = Array.prototype.some.call(sel.options, function (o) { return o.value === lgMatch; });
        if (!hasLgOpt) {
          var oNew = document.createElement("option");
          oNew.value = lgMatch;
          oNew.textContent = lgMatch;
          sel.appendChild(oNew);
        }
        sel.value = lgMatch;
        sel.disabled = true;
        sel.classList.add("fz-locked-field");
        if (sel.parentNode && !document.getElementById("fzSmartGroupLockBadge")) {
          var gBadge = document.createElement("div");
          gBadge.id = "fzSmartGroupLockBadge";
          gBadge.className = "fz-roster-ok-pill";
          gBadge.style.cssText = "background:#eff6ff;border-color:#93c5fd;color:#1d4ed8;margin-top:5px;";
          gBadge.textContent = "🔒 هذا الرابط مخصّص لمجموعة: " + lgMatch + " فقط";
          sel.parentNode.appendChild(gBadge);
        }
      }

      if (!runtimeState.allowManualGroup || runtimeState.lockedGroup) {
        ["manualGroupWrap", "otherGroupWrap", "customGroupWrap", "manualGroupInput", "otherGroupInput"].forEach(function (id) {
          var el = document.getElementById(id);
          if (el) {
            if (el.tagName === "INPUT") el.value = "";
            el.classList.add("hidden");
            el.style.display = "none";
          }
        });
      }
    }

    var groupSelInitial = findGroupSelectEl();
    if (groupSelInitial && typeof MutationObserver !== "undefined") {
      var grpObs = new MutationObserver(function () {
        if (runtimeState.officialGroups && runtimeState.officialGroups.length) {
          enforceOfficialGroupsOnSelect();
        }
      });
      grpObs.observe(groupSelInitial, { childList: true });
    }

    // =========================================================================
    // 3) الحماية الذكية من تكرار الكود + التقاط هوية الطالب لتسجيل محاولات الغش
    // =========================================================================
    function findStudentInputs() {
      var nameEl = document.getElementById("studentName") || document.querySelector('input[id*="name" i]');
      var codeEl = document.getElementById("studentPhone") || document.getElementById("studentCode") || document.querySelector('input[id*="phone" i], input[id*="code" i]');
      return { nameEl: nameEl, codeEl: codeEl };
    }

    function captureActiveStudentIdentity() {
      var inputs = findStudentInputs();
      if (inputs.codeEl && inputs.codeEl.value) {
        runtimeState.activeStudentKey = normCodeKey(inputs.codeEl.value);
      }
      if (inputs.nameEl && inputs.nameEl.value) {
        runtimeState.activeStudentName = inputs.nameEl.value.trim();
      }
    }

    function getDeviceLockKey() {
      return "fayroz_device_lock_v1_" + (examId || "default");
    }

    function getDeviceLockForThisExam() {
      if (!examId || isTeacherStudentSim || teacherMaster.active) return null;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return null; } catch (e) {}
      try {
        var raw = localStorage.getItem(getDeviceLockKey());
        if (raw) {
          var obj = JSON.parse(raw);
          if (obj && (obj.studentKey || obj.studentName)) return obj;
        }
      } catch (e) {}
      if (runtimeState.cloudDeviceLock && runtimeState.cloudDeviceLock.unlocked !== true &&
          (runtimeState.cloudDeviceLock.studentKey || runtimeState.cloudDeviceLock.studentName)) {
        return runtimeState.cloudDeviceLock;
      }
      return null;
    }

    function logSiblingAttemptOnOriginalStudent(fdb, targetStuKey, attemptObj) {
      if (!fdb || !examId || !targetStuKey || !attemptObj) return;
      try {
        var cleanKey = normCodeKey(targetStuKey);
        if (!cleanKey) return;
        var tStr = attemptObj.timeStr || new Date().toLocaleString("ar-EG", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });
        var entry = {
          siblingName: String(attemptObj.siblingName || "").trim(),
          siblingCode: String(attemptObj.siblingCode || "").trim(),
          siblingGroup: String(attemptObj.siblingGroup || "").trim(),
          status: String(attemptObj.status || "pending"),
          kind: String(attemptObj.kind || "request_sent"),
          deviceModel: String(attemptObj.deviceModel || "").trim(),
          deviceId: String(attemptObj.deviceId || "").trim(),
          deviceFingerprint: String(attemptObj.deviceFingerprint || "").trim(),
          smartLinkCode: String(attemptObj.smartLinkCode || (runtimeState.smartTicket && runtimeState.smartTicket.code) || ""),
          reqId: String(attemptObj.reqId || ""),
          timeStr: tStr,
          ts: Date.now()
        };
        fdb.collection(cols.submissions).doc(examId + "__" + cleanKey).set({
          __fzInternalSync: true,
          siblingAttemptLog: firebase.firestore.FieldValue.arrayUnion(entry),
          lastSiblingAttemptAtMs: Date.now(),
          lastSiblingAttemptName: entry.siblingName,
          lastSiblingAttemptStatus: entry.status
        }, { merge: true }).catch(function () {});
      } catch (eLogSib) {}
    }

    function saveDeviceLockForThisExam(studentName, studentKey, studentGroup) {
      if (!examId || isTeacherStudentSim || teacherMaster.active) return;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return; } catch (e) {}
      if (!studentKey && !studentName) return;
      try {
        var existing = getDeviceLockForThisExam();
        // لا نستبدل القفل الأصلي إلا إذا لم يكن موجوداً (أو بقي مقفولاً على آخر طالب دخل)
        var dev = getOrCreateDeviceInfo();
        localStorage.setItem(getDeviceLockKey(), JSON.stringify({
          studentName: String(studentName || (existing && existing.studentName) || "").trim(),
          studentKey: normCodeKey(studentKey || (existing && existing.studentKey) || ""),
          studentGroup: String(studentGroup || (existing && existing.studentGroup) || "").trim(),
          deviceId: dev.deviceId,
          lockedAtMs: Date.now()
        }));
      } catch (e) {}
    }

    function getApprovedSiblingPassKey() {
      return "fayroz_sib_pass_v1_" + (examId || "default");
    }

    function getApprovedSiblingPass() {
      if (!examId) return null;
      try {
        var raw = sessionStorage.getItem(getApprovedSiblingPassKey());
        if (!raw) return null;
        var p = JSON.parse(raw);
        if (p && p.examId === examId && (!p.expiresAtMs || Date.now() < p.expiresAtMs)) return p;
      } catch (e) {}
      return null;
    }

    function setApprovedSiblingPass(passObj) {
      if (!examId) return;
      try {
        sessionStorage.setItem(getApprovedSiblingPassKey(), JSON.stringify(passObj));
      } catch (e) {}
    }

    function clearApprovedSiblingPass() {
      if (!examId) return;
      try { sessionStorage.removeItem(getApprovedSiblingPassKey()); } catch (e) {}
    }

    function parseRosterLineSimple(rawLine, groupName) {
      var s = String(rawLine || "").trim();
      if (!s) return null;
      var arNums = "٠١٢٣٤٥٦٧٨٩";
      var parts = s.split(/\s*[-–—|,\t:]\s*/).map(function (p) { return p.trim(); }).filter(Boolean);
      var code = "", phone = "", nameParts = [];
      parts.forEach(function (p) {
        var d = p.replace(/[٠-٩]/g, function (ch) { return String(arNums.indexOf(ch)); }).replace(/\D+/g, "");
        var isEg = /^01[0125]\d{8}$/.test(d);
        var isCode = d.length >= 2 && (p.replace(/[\s\-_]/g, "").length - d.length <= 3);
        if (isEg) {
          if (!phone) phone = d;
          else if (!code) code = p;
        } else if (isCode && !code) {
          code = p;
        } else {
          nameParts.push(p);
        }
      });
      if (!code && phone) code = phone;
      var name = nameParts.join(" ").trim() || s;
      return {
        code: code,
        codeKey: normCodeKey(code),
        phone: phone,
        phoneKey: normCodeKey(phone),
        name: name,
        group: groupName || ""
      };
    }

    function lookupStudentInRoster(rawCode) {
      var list = runtimeState.gradeRosterList || [];
      if (!list.length) return null;
      var key = normCodeKey(rawCode);
      var digits = key.replace(/\D+/g, "");
      if (!key) return null;
      for (var i = 0; i < list.length; i++) {
        var it = list[i];
        if (it.codeKey && it.codeKey === key) return it;
        if (it.phoneKey && it.phoneKey === key) return it;
        if (digits.length >= 8 && it.phone && (it.phone === digits || it.phone.indexOf(digits) !== -1)) return it;
      }
      return null;
    }

    function setupRegisteredCodeAutoFill() {
      if (isTeacherStudentSim) return;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return; } catch (e) {}
      if (!runtimeState.requireRegisteredCode || !runtimeState.gradeRosterList.length) return;

      var inputs = findStudentInputs();
      var gSel = findGroupSelectEl();
      if (!inputs.codeEl || !inputs.nameEl) return;

      var badge = document.getElementById("fzRosterLookupBadge");
      if (!badge && inputs.codeEl.parentNode) {
        badge = document.createElement("div");
        badge.id = "fzRosterLookupBadge";
        badge.style.display = "none";
        inputs.codeEl.parentNode.appendChild(badge);
      }

      function applyRosterMatch() {
        var val = (inputs.codeEl.value || "").trim();
        if (!val) {
          if (badge) badge.style.display = "none";
          inputs.nameEl.readOnly = true;
          inputs.nameEl.placeholder = "أدخل كودك أولاً ليظهر اسمك تلقائياً...";
          inputs.nameEl.classList.remove("fz-locked-field");
          return null;
        }
        var m = lookupStudentInRoster(val);
        if (m) {
          inputs.nameEl.value = m.name;
          inputs.nameEl.readOnly = true;
          inputs.nameEl.classList.add("fz-locked-field");
          inputs.codeEl.classList.remove("fz-code-error-ring");
          if (gSel && m.group) {
            for (var i = 0; i < gSel.options.length; i++) {
              if (gSel.options[i].value === m.group || normAr(gSel.options[i].value) === normAr(m.group)) {
                gSel.value = gSel.options[i].value;
                break;
              }
            }
          }
          if (badge) {
            badge.className = "fz-roster-ok-pill";
            badge.textContent = "✅ تم التعرف على الطالب: " + m.name + (m.group ? (" (" + m.group + ")") : "");
            badge.style.display = "block";
          }
          return m;
        } else {
          inputs.nameEl.value = "";
          inputs.nameEl.readOnly = true;
          inputs.nameEl.classList.remove("fz-locked-field");
          if (badge) {
            badge.className = "fz-roster-err-pill";
            badge.textContent = "🔐 هذا الكود غير مسجّل في كشف الأستاذ لهذا الصف!";
            badge.style.display = "block";
          }
          return null;
        }
      }

      if (!inputs.codeEl.__fzRosterWired) {
        inputs.codeEl.__fzRosterWired = true;
        inputs.codeEl.addEventListener("input", applyRosterMatch);
        inputs.codeEl.addEventListener("blur", applyRosterMatch);
      }
      applyRosterMatch();
    }

    function applyApprovedSiblingPassToForm() {
      var pass = getApprovedSiblingPass();
      if (!pass) return false;
      try {
        localStorage.removeItem(getCompletedSnapKey());
        if (examId) localStorage.removeItem("fayroz_exam_state_" + examId);
      } catch (eClrSib0) {}
      var inputs = findStudentInputs();
      var gSel = findGroupSelectEl();
      if (inputs.nameEl && pass.studentName) {
        inputs.nameEl.value = pass.studentName;
        if (pass.lockName) {
          inputs.nameEl.readOnly = true;
          inputs.nameEl.classList.add("fz-locked-field");
        }
      }
      if (inputs.codeEl && pass.studentCode) {
        inputs.codeEl.value = pass.studentCode;
        if (pass.lockCode) {
          inputs.codeEl.readOnly = true;
          inputs.codeEl.classList.add("fz-locked-field");
        }
      }
      if (gSel && pass.studentGroup) {
        setTimeout(function () {
          for (var i = 0; i < gSel.options.length; i++) {
            if (gSel.options[i].value === pass.studentGroup || normAr(gSel.options[i].value) === normAr(pass.studentGroup)) {
              gSel.value = gSel.options[i].value;
              break;
            }
          }
        }, 500);
      }
      if (inputs.nameEl && inputs.nameEl.parentNode) {
        var oldBar = document.getElementById("fzDeviceLockBanner");
        if (oldBar && oldBar.parentNode) oldBar.parentNode.removeChild(oldBar);
        var b = document.createElement("div");
        b.id = "fzDeviceLockBanner";
        b.className = "fz-lock-bar approved";
        b.innerHTML = '<span>✅ <strong>تمت موافقة الأستاذ على دخول:</strong> ' + escapeSafe(pass.studentName || "الأخ المعتمد") + ' (مرة واحدة) — اضغط «بدء الامتحان» الآن!</span>';
        inputs.nameEl.parentNode.insertBefore(b, inputs.nameEl.parentNode.firstChild);
      }
      return true;
    }

    function openSiblingPermissionModal(prefillName, prefillCode) {
      var old = document.getElementById("fzSiblingModalBackdrop");
      if (old && old.parentNode) old.parentNode.removeChild(old);

      var lock = getDeviceLockForThisExam();
      var firstStuName = (lock && lock.studentName) || runtimeState.activeStudentName || "طالب سابق على هذا الجهاز";
      var firstStuKey = (lock && lock.studentKey) || runtimeState.activeStudentKey || "";
      var examTitleNow = (runtimeState.catalogDoc && runtimeState.catalogDoc.examTitle) || examMeta.examTitle || document.title || "الاختبار";
      var gradeNameNow = (runtimeState.catalogDoc && runtimeState.catalogDoc.gradeName) || examMeta.gradeName || gradeId || "";
      var groupsList = (Array.isArray(runtimeState.officialGroups) && runtimeState.officialGroups.length)
        ? runtimeState.officialGroups
        : ["أولاد", "بنات"];
      var groupOptsHtml = groupsList.map(function (g) {
        return '<option value="' + escapeSafe(g) + '">' + escapeSafe(g) + '</option>';
      }).join("");

      var wrap = document.createElement("div");
      wrap.id = "fzSiblingModalBackdrop";
      wrap.className = "fz-cheat-backdrop";
      wrap.innerHTML =
        '<div class="fz-sib-modal">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;padding-bottom:8px;border-bottom:1.5px solid #e2e8f0;">' +
            '<h3 style="color:#0f766e;font-size:1rem;font-weight:900;margin:0;">👨‍👩‍👧‍👦 دخول أخ على نفس الجهاز (بإذن الأستاذ)</h3>' +
            '<button type="button" id="fzSibCloseBtn" style="border:1px solid #cbd5e1;background:#f8fafc;border-radius:9px;padding:4px 10px;font-family:inherit;font-weight:900;cursor:pointer;">✕</button>' +
          '</div>' +
          '<div style="background:#fffbeb;border:1.5px solid #fcd34d;border-radius:11px;padding:8px 10px;font-size:0.8rem;font-weight:800;color:#92400e;line-height:1.6;">' +
            '🔒 هذا الجهاز مسجّل في هذا الاختبار باسم: <strong>' + escapeSafe(firstStuName) + '</strong>.<br/>' +
            'لدخول أخ آخر في نفس الصف، أرسل طلباً للأستاذ للموافقة الفورية أو أدخل كود السماح المؤقت (4 أرقام).' +
          '</div>' +
          '<div class="fz-sib-tabs">' +
            '<button type="button" id="fzSibTabReq" class="fz-sib-tab active">📩 طلب إذن من الأستاذ</button>' +
            '<button type="button" id="fzSibTabOtp" class="fz-sib-tab">🔑 لديّ كود سماح (4 أرقام)</button>' +
          '</div>' +
          '<div id="fzSibPaneReq">' +
            '<input type="text" id="fzSibNameInp" class="fz-sib-inp" placeholder="اسم الأخ الجديد (ثلاثياً) *" value="' + escapeSafe(prefillName || "") + '" />' +
            '<input type="text" id="fzSibCodeInp" class="fz-sib-inp" placeholder="كود أو رقم موبايل الأخ *" dir="ltr" style="text-align:right;" value="' + escapeSafe(prefillCode || "") + '" />' +
            '<select id="fzSibGroupSel" class="fz-sib-inp">' + groupOptsHtml + '</select>' +
            '<div id="fzSibReqErr" style="color:#dc2626;font-size:0.81rem;font-weight:800;margin-bottom:7px;display:none;"></div>' +
            '<button type="button" id="fzSibSendReqBtn" class="fz-pin-btn">📩 إرسال طلب الدخول للأستاذ الآن</button>' +
            '<div id="fzSibWaitBox" style="display:none;margin-top:10px;background:#f0fdfa;border:1.5px solid #99f6e4;border-radius:12px;padding:11px;text-align:center;"></div>' +
          '</div>' +
          '<div id="fzSibPaneOtp" style="display:none;">' +
            '<input type="text" id="fzOtpCodeInp" class="fz-pin-input" placeholder="كود السماح (4 أرقام)" maxlength="8" autocomplete="off" />' +
            '<input type="text" id="fzOtpNameInp" class="fz-sib-inp" placeholder="اسم الأخ الجديد (ثلاثياً) *" value="' + escapeSafe(prefillName || "") + '" />' +
            '<input type="text" id="fzOtpStuCodeInp" class="fz-sib-inp" placeholder="كود أو موبايل الأخ *" dir="ltr" style="text-align:right;" value="' + escapeSafe(prefillCode || "") + '" />' +
            '<select id="fzOtpGroupSel" class="fz-sib-inp">' + groupOptsHtml + '</select>' +
            '<div id="fzSibOtpErr" style="color:#dc2626;font-size:0.81rem;font-weight:800;margin-bottom:7px;display:none;"></div>' +
            '<button type="button" id="fzSibVerifyOtpBtn" class="fz-pin-btn" style="background:linear-gradient(135deg,#d97706,#b45309);">🔓 تفعيل كود السماح وفتح الامتحان</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(wrap);

      var unsubReq = null;
      function closeModal() {
        if (typeof unsubReq === "function") { try { unsubReq(); } catch (e) {} }
        if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
      }
      document.getElementById("fzSibCloseBtn").addEventListener("click", closeModal);

      var tabReq = document.getElementById("fzSibTabReq");
      var tabOtp = document.getElementById("fzSibTabOtp");
      var paneReq = document.getElementById("fzSibPaneReq");
      var paneOtp = document.getElementById("fzSibPaneOtp");
      tabReq.addEventListener("click", function () {
        tabReq.classList.add("active"); tabOtp.classList.remove("active");
        paneReq.style.display = "block"; paneOtp.style.display = "none";
      });
      tabOtp.addEventListener("click", function () {
        tabOtp.classList.add("active"); tabReq.classList.remove("active");
        paneOtp.style.display = "block"; paneReq.style.display = "none";
      });

      function unlockAndReloadForApprovedSibling(passObj) {
        setApprovedSiblingPass(passObj);
        try {
          localStorage.removeItem(getCompletedSnapKey());
          if (examId) localStorage.removeItem("fayroz_exam_state_" + examId);
        } catch (eClrSib) {}
        try { playSoftTapBeep(); } catch (eSnd) {}
        try {
          var u = new URL(window.location.href);
          u.searchParams.set("reset", "fayroz");
          u.searchParams.set("fz_sib", "1");
          window.location.href = u.toString();
        } catch (e) {
          window.location.reload();
        }
      }

      // 1) إرسال طلب إذن مباشر للأستاذ وانتظار الموافقة الحية
      document.getElementById("fzSibSendReqBtn").addEventListener("click", function () {
        var sName = (document.getElementById("fzSibNameInp").value || "").trim();
        var sCode = (document.getElementById("fzSibCodeInp").value || "").trim();
        var sGrp = (document.getElementById("fzSibGroupSel").value || "").trim();
        var errEl = document.getElementById("fzSibReqErr");
        if (sName.length < 4) { errEl.textContent = "⚠️ من فضلك اكتب اسم الأخ ثلاثياً بشكل صحيح."; errEl.style.display = "block"; return; }
        if (normCodeKey(sCode).length < 2) { errEl.textContent = "⚠️ من فضلك اكتب كود أو رقم موبايل الأخ."; errEl.style.display = "block"; return; }
        if (namesLikelySameStudent(sName, firstStuName) || (firstStuKey && normCodeKey(sCode) === firstStuKey)) {
          if (firstStuKey && typeof firebase !== "undefined" && firebase.apps.length) {
            var devSelf = getOrCreateDeviceInfo();
            logSiblingAttemptOnOriginalStudent(firebase.firestore(), firstStuKey, {
              siblingName: sName,
              siblingCode: sCode,
              siblingGroup: sGrp,
              status: "blocked_same_student",
              kind: "self_sibling_attempt",
              deviceModel: devSelf.deviceModel,
              deviceId: devSelf.deviceId,
              deviceFingerprint: devSelf.deviceFingerprint
            });
          }
          errEl.textContent = "⚠️ هذا نفس اسم أو كود الطالب السابق! لإعادة المحاولة لنفس الطالب اطلب من الأستاذ «تنشيط محاولة» وليس دخول أخ.";
          errEl.style.display = "block"; return;
        }
        if (typeof firebase === "undefined" || !firebase.apps.length) {
          errEl.textContent = "⚠️ لا يوجد اتصال بقاعدة البيانات حالياً."; errEl.style.display = "block"; return;
        }
        errEl.style.display = "none";
        var btn = document.getElementById("fzSibSendReqBtn");
        btn.disabled = true; btn.textContent = "⏳ جاري إرسال الطلب للأستاذ...";

        var dev = getOrCreateDeviceInfo();
        var reqId = "sibling_req_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
        var fdb = firebase.firestore();
        fdb.collection(cols.settings).doc(reqId).set({
          type: "sibling_request",
          id: reqId,
          status: "pending",
          examId: examId,
          examTitle: examTitleNow,
          gradeId: gradeId,
          gradeName: gradeNameNow,
          firstStudentName: firstStuName,
          firstStudentKey: firstStuKey,
          firstStudentGroup: (lock && lock.studentGroup) || "",
          siblingName: sName,
          siblingCode: sCode,
          siblingKey: normCodeKey(sCode),
          siblingGroup: sGrp,
          deviceId: dev.deviceId,
          deviceModel: dev.deviceModel,
          deviceLabel: dev.deviceLabel,
          deviceFingerprint: dev.deviceFingerprint || "",
          smartLinkCode: (runtimeState.smartTicket && runtimeState.smartTicket.code) || "",
          createdAtMs: Date.now(),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }).then(function () {
          if (firstStuKey) {
            logSiblingAttemptOnOriginalStudent(fdb, firstStuKey, {
              siblingName: sName,
              siblingCode: sCode,
              siblingGroup: sGrp,
              status: "pending",
              kind: "request_sent",
              reqId: reqId,
              deviceModel: dev.deviceModel,
              deviceId: dev.deviceId,
              deviceFingerprint: dev.deviceFingerprint || ""
            });
          }
          btn.style.display = "none";
          var waitBox = document.getElementById("fzSibWaitBox");
          var waPhone = (cfg.teacherWhatsapp || "201004999884").replace(/\D+/g, "");
          var waText = "السلام عليكم يا أستاذ، أنا الطالب (" + sName + ") أخو (" + firstStuName + ") وأرسلت طلب إذن من اللوحة لفتح اختبار (" + examTitleNow + ") على نفس الموبايل.";
          var waHref = "https://wa.me/" + waPhone + "?text=" + encodeURIComponent(waText);
          waitBox.style.display = "block";
          waitBox.innerHTML =
            '<div style="font-weight:900;color:#0f766e;font-size:0.92rem;margin-bottom:5px;">⏳ تم إرسال طلبك للأستاذ بنجاح!</div>' +
            '<div style="font-size:0.8rem;font-weight:700;color:#334155;margin-bottom:9px;line-height:1.6;">اترك هذه الصفحة مفتوحة؛ فور ضغط الأستاذ على <strong>«موافقة»</strong> سيفتح الامتحان تلقائياً باسم <strong>' + escapeSafe(sName) + '</strong>.</div>' +
            '<a href="' + waHref + '" target="_blank" style="display:inline-block;background:#16a34a;color:#fff;text-decoration:none;padding:8px 14px;border-radius:10px;font-weight:900;font-size:0.82rem;">📲 تنبيه الأستاذ عبر واتساب</a>';

          unsubReq = fdb.collection(cols.settings).doc(reqId).onSnapshot(function (doc) {
            if (!doc.exists) return;
            var d = doc.data() || {};
            if (d.status === "approved") {
              waitBox.innerHTML = '<div style="font-weight:900;color:#15803d;font-size:0.95rem;">✅ وافق الأستاذ على دخولك! جاري فتح الامتحان الآن...</div>';
              setTimeout(function () {
                unlockAndReloadForApprovedSibling({
                  reqId: reqId,
                  examId: examId,
                  studentName: d.siblingName || sName,
                  studentCode: d.siblingCode || sCode,
                  studentGroup: d.siblingGroup || sGrp,
                  lockName: true,
                  lockCode: true,
                  expiresAtMs: Date.now() + 30 * 60 * 1000
                });
              }, 700);
            } else if (d.status === "rejected") {
              playWarningBeep();
              waitBox.style.background = "#fef2f2";
              waitBox.style.borderColor = "#fca5a5";
              waitBox.innerHTML = '<div style="font-weight:900;color:#b91c1c;font-size:0.92rem;">❌ تم رفض طلب الدخول من قِبل الأستاذ.</div>';
            }
          });
        }).catch(function () {
          btn.disabled = false; btn.textContent = "📩 إرسال طلب الدخول للأستاذ الآن";
          errEl.textContent = "⚠️ تعذر إرسال الطلب، تأكد من الاتصال بالإنترنت."; errEl.style.display = "block";
        });
      });

      // 2) تفعيل كود السماح لمرة واحدة (OTP — 4 أرقام)
      document.getElementById("fzSibVerifyOtpBtn").addEventListener("click", function () {
        var rawOtp = normCodeKey(document.getElementById("fzOtpCodeInp").value);
        var sName = (document.getElementById("fzOtpNameInp").value || "").trim();
        var sCode = (document.getElementById("fzOtpStuCodeInp").value || "").trim();
        var sGrp = (document.getElementById("fzOtpGroupSel").value || "").trim();
        var errEl = document.getElementById("fzSibOtpErr");

        if (rawOtp.length < 4) { errEl.textContent = "⚠️ أدخل كود السماح المكوّن من 4 أرقام من الأستاذ."; errEl.style.display = "block"; return; }
        if (typeof firebase === "undefined" || !firebase.apps.length) { errEl.textContent = "⚠️ لا يوجد اتصال بالإنترنت."; errEl.style.display = "block"; return; }
        errEl.style.display = "none";

        var btn = document.getElementById("fzSibVerifyOtpBtn");
        btn.disabled = true; btn.textContent = "⏳ جاري التحقق من الكود...";

        var fdb = firebase.firestore();
        var otpDocId = "sibling_otp_" + rawOtp;
        fdb.collection(cols.settings).doc(otpDocId).get().then(function (doc) {
          if (!doc.exists) {
            playWarningBeep();
            errEl.textContent = "❌ كود السماح غير صحيح! تأكد من الكود الذي أرسله الأستاذ.";
            errEl.style.display = "block";
            btn.disabled = false; btn.textContent = "🔓 تفعيل كود السماح وفتح الامتحان";
            return;
          }
          var d = doc.data() || {};
          if (d.used === true) {
            playWarningBeep();
            errEl.textContent = "❌ هذا الكود استُخدم من قبل وانتهت صلاحيته (يعمل مرة واحدة فقط).";
            errEl.style.display = "block";
            btn.disabled = false; btn.textContent = "🔓 تفعيل كود السماح وفتح الامتحان";
            return;
          }
          if (d.expiresAtMs && Date.now() > Number(d.expiresAtMs)) {
            playWarningBeep();
            errEl.textContent = "❌ انتهت مدة صلاحية هذا الكود، اطلب كوداً جديداً من الأستاذ.";
            errEl.style.display = "block";
            btn.disabled = false; btn.textContent = "🔓 تفعيل كود السماح وفتح الامتحان";
            return;
          }
          var scopeType = d.scopeType || (d.examId && d.examId !== "any" ? "single" : "any");
          if (scopeType === "single") {
            if (d.examId && d.examId !== "any" && d.examId !== examId) {
              playWarningBeep();
              errEl.textContent = "❌ هذا الكود مخصّص لامتحان آخر (" + (d.examTitle || d.examId) + ") وليس لهذا الاختبار.";
              errEl.style.display = "block";
              btn.disabled = false; btn.textContent = "🔓 تفعيل كود السماح وفتح الامتحان";
              return;
            }
          } else if (scopeType === "comprehensive") {
            if (!isCurrentExamComprehensive()) {
              playWarningBeep();
              errEl.textContent = "❌ هذا الكود مخصّص للامتحانات الشاملة فقط وليس لامتحانات الوحدات.";
              errEl.style.display = "block";
              btn.disabled = false; btn.textContent = "🔓 تفعيل كود السماح وفتح الامتحان";
              return;
            }
            if (d.gradeId && d.gradeId !== "all" && gradeId && d.gradeId !== gradeId) {
              playWarningBeep();
              errEl.textContent = "❌ هذا الكود مخصّص للامتحانات الشاملة لصف دراسي آخر.";
              errEl.style.display = "block";
              btn.disabled = false; btn.textContent = "🔓 تفعيل كود السماح وفتح الامتحان";
              return;
            }
          } else if (scopeType === "grade") {
            if (d.gradeId && d.gradeId !== "all" && gradeId && d.gradeId !== gradeId) {
              playWarningBeep();
              errEl.textContent = "❌ هذا الكود مخصّص لصف دراسي آخر وليس لهذا الصف.";
              errEl.style.display = "block";
              btn.disabled = false; btn.textContent = "🔓 تفعيل كود السماح وفتح الامتحان";
              return;
            }
          } else if (scopeType === "unit") {
            var curUid = String((runtimeState.catalogDoc && runtimeState.catalogDoc.unitId) || examMeta.unitId || "").trim().toUpperCase();
            var reqUid = String(d.unitId || "").trim().toUpperCase();
            if ((d.gradeId && d.gradeId !== "all" && gradeId && d.gradeId !== gradeId) || (reqUid && curUid && reqUid !== curUid)) {
              playWarningBeep();
              errEl.textContent = "❌ هذا الكود مخصّص لوحدة دراسية أخرى (" + (reqUid || "") + ") وليس لهذه الوحدة.";
              errEl.style.display = "block";
              btn.disabled = false; btn.textContent = "🔓 تفعيل كود السماح وفتح الامتحان";
              return;
            }
          }

          var finalName = (d.lockedStudentName && String(d.lockedStudentName).trim()) || sName;
          if (finalName.length < 4) {
            errEl.textContent = "⚠️ من فضلك اكتب اسم الأخ ثلاثياً أولاً.";
            errEl.style.display = "block";
            btn.disabled = false; btn.textContent = "🔓 تفعيل كود السماح وفتح الامتحان";
            return;
          }
          if (normCodeKey(sCode).length < 2) {
            errEl.textContent = "⚠️ من فضلك اكتب كود أو موبايل الأخ.";
            errEl.style.display = "block";
            btn.disabled = false; btn.textContent = "🔓 تفعيل كود السماح وفتح الامتحان";
            return;
          }

          // إتلاف الكود فوراً (استخدام لمرة واحدة فقط)
          fdb.collection(cols.settings).doc(otpDocId).set({
            used: true,
            usedByName: finalName,
            usedByCode: sCode,
            usedOnExamId: examId,
            usedAtMs: Date.now(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          }, { merge: true }).then(function () {
            unlockAndReloadForApprovedSibling({
              otpCode: rawOtp,
              examId: examId,
              studentName: finalName,
              studentCode: sCode,
              studentGroup: sGrp,
              lockName: true,
              lockCode: true,
              expiresAtMs: Date.now() + 30 * 60 * 1000
            });
          });
        }).catch(function () {
          errEl.textContent = "⚠️ تعذر التحقق من الكود، حاول مرة أخرى.";
          errEl.style.display = "block";
          btn.disabled = false; btn.textContent = "🔓 تفعيل كود السماح وفتح الامتحان";
        });
      });
    }

    // =========================================================================
    // 3.0) جسر الربط الذكي والمرن مع قاعدة بيانات السنتر (smart-center-saas)
    //      يدعم 3 أوضاع: مفتوح (open) | مرن (flexible) | أكواد السنتر فقط (center_only)
    //      + الدخول المباشر بضغطة واحدة من بوابة الطالب (report.html) + دعم تغيير الكود
    // =========================================================================
    function getCenterFirestore() {
      try {
        if (typeof firebase === "undefined" || !cfg.centerFirebaseConfig || !cfg.centerFirebaseConfig.apiKey) return null;
        var appName = "fayroz_center_bridge_app";
        var existing = firebase.apps.find(function (a) { return a.name === appName; });
        var cApp = existing || firebase.initializeApp(cfg.centerFirebaseConfig, appName);
        return cApp.firestore();
      } catch (e) {
        return null;
      }
    }

    function resolveEffectiveCenterId() {
      if (runtimeState.portalCtx && runtimeState.portalCtx.centerId) return String(runtimeState.portalCtx.centerId).trim();
      var c = runtimeState.catalogDoc || {};
      if (c.portalCenterId && String(c.portalCenterId).trim()) return String(c.portalCenterId).trim();
      var b = runtimeState.brandingDoc || {};
      if (b.centerId && String(b.centerId).trim()) return String(b.centerId).trim();
      return (cfg.centerIntegration && cfg.centerIntegration.defaultCenterId) || "Y";
    }

    function resolveEffectiveCenterEntryMode() {
      var c = runtimeState.catalogDoc || {};
      var b = runtimeState.brandingDoc || {};
      var exMode = String(c.centerEntryMode || "inherit").trim();
      if (exMode === "open" || exMode === "flexible" || exMode === "center_only") return exMode;
      if (b.centerIntegrationEnabled === false) return "open";
      var gMode = String(b.centerEntryMode || (cfg.centerIntegration && cfg.centerIntegration.defaultEntryMode) || "flexible").trim();
      if (gMode === "open" || gMode === "flexible" || gMode === "center_only") return gMode;
      return "flexible";
    }

    function resolveCenterPortalBaseUrl() {
      var b = runtimeState.brandingDoc || {};
      var u = String(b.centerPortalBaseUrl || (cfg.centerIntegration && cfg.centerIntegration.portalBaseUrl) || "https://yahyaelziady-oss.github.io/Fayroz/").trim();
      if (u && u.charAt(u.length - 1) !== "/") u += "/";
      return u;
    }

    function lookupStudentInCenterDb(rawCode, explicitCenterId) {
      var codeKey = normCodeKey(rawCode);
      var cId = String(explicitCenterId || resolveEffectiveCenterId() || "").trim();
      if (!codeKey || codeKey.length < 3 || !cId) return Promise.resolve(null);
      var cacheKey = cId + "::" + codeKey;
      if (Object.prototype.hasOwnProperty.call(runtimeState.centerLookupCache, cacheKey)) {
        return Promise.resolve(runtimeState.centerLookupCache[cacheKey]);
      }
      var cdb = getCenterFirestore();
      if (!cdb) return Promise.resolve(null);

      function packStudent(docId, data, resolvedViaOldCode) {
        var bc = normCodeKey((data && data.barcode) || docId);
        var prevs = Array.isArray(data && data.previousCodes) ? data.previousCodes.map(normCodeKey).filter(Boolean) : [];
        if (resolvedViaOldCode && prevs.indexOf(resolvedViaOldCode) === -1 && resolvedViaOldCode !== bc) prevs.push(resolvedViaOldCode);
        var res = {
          found: true,
          centerId: cId,
          barcode: bc,
          studentName: String((data && data.student_name) || "").trim(),
          gender: String((data && data.gender) || "").trim(),
          groupId: String((data && data.group_id) || "").trim(),
          groupName: String((data && data.group_name) || "").trim(),
          centerUid: String((data && data.centerUid) || ("UID_" + cId + "_" + bc)),
          previousCodes: prevs,
          isSuspended: !!(data && data.is_suspended),
          resolvedFromOldCode: resolvedViaOldCode || ""
        };
        runtimeState.centerLookupCache[cacheKey] = res;
        runtimeState.centerLookupCache[cId + "::" + bc] = res;
        return res;
      }

      return cdb.collection("centers").doc(cId).collection("students").doc(codeKey).get().then(function (snap) {
        if (snap.exists) return packStudent(snap.id, snap.data() || {}, "");
        // محاولة البحث في تحويلات الأكواد القديمة (بعد تغيير الكود من students.html)
        return cdb.collection("centers").doc(cId).collection("code_redirects").doc(codeKey).get().then(function (rSnap) {
          if (!rSnap.exists) {
            runtimeState.centerLookupCache[cacheKey] = null;
            return null;
          }
          var rd = rSnap.data() || {};
          var nextCode = normCodeKey(rd.newCode || "");
          if (!nextCode) {
            runtimeState.centerLookupCache[cacheKey] = null;
            return null;
          }
          return cdb.collection("centers").doc(cId).collection("students").doc(nextCode).get().then(function (snap2) {
            if (snap2.exists) return packStudent(snap2.id, snap2.data() || {}, codeKey);
            runtimeState.centerLookupCache[cacheKey] = null;
            return null;
          });
        });
      }).catch(function () {
        return null;
      });
    }

    function autoSelectExamGroupFromCenterStudent(cs) {
      if (!cs) return;
      var gSel = findGroupSelectEl();
      if (!gSel || !gSel.options || gSel.options.length < 2) return;
      if (runtimeState.lockedGroup) return;

      var gNameNorm = normAr(cs.groupName || "");
      var isFemale = cs.gender === "أنثى" || /بنات|انثي|انثى/.test(gNameNorm);
      var isMale = cs.gender === "ذكر" || /اولاد|بنين|ذكر/.test(gNameNorm);

      // 1) مطابقة بالاسم المباشر لو متطابق مع مجموعة في الامتحان
      for (var i = 0; i < gSel.options.length; i++) {
        var ov = gSel.options[i].value;
        if (!ov || ov === "__other__") continue;
        if (normAr(ov) === gNameNorm && gNameNorm) {
          gSel.value = ov;
          gSel.dispatchEvent(new Event("change", { bubbles: true }));
          return;
        }
      }
      // 2) مطابقة ذكية (بنات / أولاد)
      for (var j = 0; j < gSel.options.length; j++) {
        var ov2 = gSel.options[j].value;
        if (!ov2 || ov2 === "__other__") continue;
        var n2 = normAr(ov2);
        if (isFemale && /بنات/.test(n2)) { gSel.value = ov2; gSel.dispatchEvent(new Event("change", { bubbles: true })); return; }
        if (isMale && /اولاد|بنين/.test(n2)) { gSel.value = ov2; gSel.dispatchEvent(new Event("change", { bubbles: true })); return; }
      }
    }

    function applyCenterStudentToForm(cs, lockFields) {
      if (!cs || !cs.found) return;
      runtimeState.centerStudent = cs;
      var inputs = findStudentInputs();
      if (inputs.nameEl && cs.studentName) {
        inputs.nameEl.value = cs.studentName;
        if (lockFields) {
          inputs.nameEl.readOnly = true;
          inputs.nameEl.classList.add("fz-locked-field");
        }
        inputs.nameEl.dispatchEvent(new Event("input", { bubbles: true }));
      }
      if (inputs.codeEl && cs.barcode) {
        inputs.codeEl.value = cs.barcode;
        inputs.codeEl.classList.remove("fz-code-error-ring");
        if (lockFields) {
          inputs.codeEl.readOnly = true;
          inputs.codeEl.classList.add("fz-locked-field");
        }
        inputs.codeEl.dispatchEvent(new Event("input", { bubbles: true }));
      }
      runtimeState.activeStudentKey = cs.barcode;
      runtimeState.activeStudentName = cs.studentName;
      autoSelectExamGroupFromCenterStudent(cs);
      setTimeout(function () { autoSelectExamGroupFromCenterStudent(cs); }, 650);
      setTimeout(function () { autoSelectExamGroupFromCenterStudent(cs); }, 1400);
    }

    function renderCenterLookupPill(type, htmlText) {
      var inputs = findStudentInputs();
      var anchor = (inputs.codeEl && inputs.codeEl.parentNode) || (inputs.nameEl && inputs.nameEl.parentNode);
      if (!anchor) return;
      var el = document.getElementById("fzCenterLookupPill");
      if (!htmlText) {
        if (el && el.parentNode) el.parentNode.removeChild(el);
        return;
      }
      if (!el) {
        el = document.createElement("div");
        el.id = "fzCenterLookupPill";
        anchor.appendChild(el);
      }
      el.className = type === "err" ? "fz-roster-err-pill" : "fz-roster-ok-pill";
      if (type === "info") {
        el.style.cssText = "background:#eff6ff;border-color:#93c5fd;color:#1e3a8a;";
      } else {
        el.style.cssText = "";
      }
      el.innerHTML = htmlText;
    }

    function pushCenterMetaToSubmission() {
      var cs = runtimeState.centerStudent;
      if (!cs || !cs.found || !examId) return;
      if (isTeacherStudentSim || (teacherMaster.active && teacherMaster.mode === "silent")) return;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return; } catch (e) {}
      var resScr = document.getElementById("resultScreen");
      var resVisible = !!(resScr && !resScr.classList.contains("hidden"));
      if (!isExamActiveNow() && !resVisible) return;
      if (typeof firebase === "undefined" || !firebase.apps.length) return;

      captureActiveStudentIdentity();
      var sKey = runtimeState.activeStudentKey || cs.barcode;
      if (!sKey) return;
      var fdb = firebase.firestore();
      var docId = examId + "__" + sKey;
      fdb.collection(cols.submissions).doc(docId).set({
        centerId: cs.centerId,
        centerUid: cs.centerUid,
        centerStudentCode: cs.barcode,
        centerPreviousCodes: cs.previousCodes || [],
        centerGroupId: cs.groupId || "",
        centerGroupName: cs.groupName || ""
      }, { merge: true }).catch(function () {});
    }

    function mountBackToPortalButtonOnResult() {
      var resScr = document.getElementById("resultScreen");
      if (!resScr || resScr.classList.contains("hidden")) return;
      var cs = runtimeState.centerStudent;
      if (!cs || !cs.found) return;
      if (document.getElementById("fzBackToPortalWrap")) return;
      var base = resolveCenterPortalBaseUrl();
      var backHref = base + "report.html?code=" + encodeURIComponent(cs.barcode) + "&c=" + encodeURIComponent(cs.centerId);
      var wrap = document.createElement("div");
      wrap.id = "fzBackToPortalWrap";
      wrap.style.cssText = "margin:12px auto 6px;text-align:center;";
      wrap.innerHTML = '<a href="' + escapeSafe(backHref) + '" style="display:inline-flex;align-items:center;gap:7px;background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;text-decoration:none;padding:10px 18px;border-radius:13px;font-weight:900;font-size:0.88rem;box-shadow:0 6px 16px rgba(37,99,235,0.28);">🏠 العودة إلى بوابة الطالب وولي الأمر</a>';
      var anchor = document.getElementById("fzSafeExitBar");
      if (anchor && anchor.parentNode === resScr) resScr.insertBefore(wrap, anchor);
      else resScr.appendChild(wrap);
    }

    function setupCenterCodeBridgeUI() {
      if (isTeacherStudentSim || teacherMaster.active) return;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return; } catch (e) {}

      var mode = resolveEffectiveCenterEntryMode();
      var inputs = findStudentInputs();
      if (!inputs.codeEl || !inputs.nameEl) return;

      // 1) الدخول المباشر من بوابة الطالب (report.html)
      if (runtimeState.portalCtx && runtimeState.portalCtx.code && !runtimeState.__fzPortalHydrated) {
        runtimeState.__fzPortalHydrated = true;
        renderCenterLookupPill("info", "⏳ جاري التحقق من بيانات الطالب من بوابة السنتر...");
        lookupStudentInCenterDb(runtimeState.portalCtx.code, runtimeState.portalCtx.centerId).then(function (cs) {
          if (!cs || !cs.found) {
            renderCenterLookupPill("err", "⚠️ تعذّر قراءة بيانات الكود من السنتر — يمكنك كتابة بياناتك يدوياً.");
            return;
          }
          if (cs.isSuspended) {
            renderCenterLookupPill("err", "❄️ حساب الطالب مجمّد حالياً بالسنتر — يرجى التواصل مع الأستاذ.");
            return;
          }
          runtimeState.centerAuthorizedPortal = true;
          applyCenterStudentToForm(cs, true);
          var base = resolveCenterPortalBaseUrl();
          var backHref = base + "report.html?code=" + encodeURIComponent(cs.barcode) + "&c=" + encodeURIComponent(cs.centerId);
          var oldNote = cs.resolvedFromOldCode ? (' <span style="opacity:0.85;">(تم تحديث الكود القديم تلقائياً)</span>') : "";
          renderCenterLookupPill("ok",
            '🎓 <strong>دخول مباشر من بوابة السنتر:</strong> ' + escapeSafe(cs.studentName) +
            (cs.groupName ? (' — ' + escapeSafe(cs.groupName)) : '') + oldNote +
            ' &nbsp;<a href="' + escapeSafe(backHref) + '" style="color:#0369a1;text-decoration:underline;">↩️ رجوع للبوابة</a>'
          );
          // إزالة حظر الرابط الذكي إن كان قد ظهر قبل اكتمال التحقق من البوابة
          var slBlk = document.getElementById("fzSmartLinkBlockOverlay");
          if (slBlk && slBlk.parentNode && runtimeState.catalogDoc && runtimeState.catalogDoc.portalVisibility && runtimeState.catalogDoc.portalVisibility !== "hidden") {
            slBlk.parentNode.removeChild(slBlk);
            runtimeState.smartLinkBlocked = false;
          }
        });
        return;
      }

      // 2) الدخول اليدوي على رابط الامتحان (بحسب الوضع المرن: open / flexible / center_only)
      if (mode === "open") {
        if (!runtimeState.requireRegisteredCode && inputs.nameEl && inputs.nameEl.classList.contains("fz-locked-field") && !getApprovedSiblingPass()) {
          inputs.nameEl.readOnly = false;
          inputs.nameEl.classList.remove("fz-locked-field");
        }
        renderCenterLookupPill("", "");
        return;
      }

      if (mode === "center_only" && !inputs.nameEl.value.trim()) {
        inputs.nameEl.readOnly = true;
        inputs.nameEl.placeholder = "اكتب كودك في السنتر أولاً ليظهر اسمك تلقائياً...";
      }

      var debounceId = null;
      function triggerCenterLookupNow() {
        var curMode = resolveEffectiveCenterEntryMode();
        if (curMode === "open") return;
        var raw = (inputs.codeEl.value || "").trim();
        var clean = normCodeKey(raw);
        if (clean.length < 4) {
          runtimeState.centerStudent = null;
          if (curMode === "center_only") {
            inputs.nameEl.readOnly = true;
            inputs.nameEl.classList.remove("fz-locked-field");
            renderCenterLookupPill("info", "🔐 أدخل كودك المسجّل في السنتر (4 أو 6 خانات) ليظهر اسمك تلقائياً.");
          } else {
            inputs.nameEl.readOnly = false;
            inputs.nameEl.classList.remove("fz-locked-field");
            renderCenterLookupPill("", "");
          }
          return;
        }
        lookupStudentInCenterDb(clean).then(function (cs) {
          if (normCodeKey(inputs.codeEl.value) !== clean) return;
          if (cs && cs.found) {
            if (cs.isSuspended) {
              runtimeState.centerStudent = cs;
              renderCenterLookupPill("err", "❄️ حساب الطالب (" + escapeSafe(cs.studentName) + ") مجمّد حالياً بالسنتر.");
              return;
            }
            applyCenterStudentToForm(cs, curMode === "center_only");
            var upMsg = cs.resolvedFromOldCode ? (" (كودك المحدّث: " + escapeSafe(cs.barcode) + ")") : "";
            renderCenterLookupPill("ok", "✅ تم التعرف على طالب السنتر: <strong>" + escapeSafe(cs.studentName) + "</strong>" + (cs.groupName ? (" (" + escapeSafe(cs.groupName) + ")") : "") + upMsg + " — ستُربط درجتك بصفحتك تلقائياً.");
          } else {
            runtimeState.centerStudent = null;
            if (curMode === "center_only") {
              inputs.nameEl.value = "";
              inputs.nameEl.readOnly = true;
              inputs.nameEl.classList.remove("fz-locked-field");
              renderCenterLookupPill("err", "🔐 هذا الكود غير مسجّل في منظومة السنتر! أدخل كودك الصحيح من الكارنيه.");
            } else {
              // الوضع المرن: لا يمنع الطالب الخارجي!
              inputs.nameEl.readOnly = false;
              inputs.nameEl.classList.remove("fz-locked-field");
              renderCenterLookupPill("", "");
            }
          }
        });
      }

      if (!inputs.codeEl.__fzCenterBridgeWired) {
        inputs.codeEl.__fzCenterBridgeWired = true;
        inputs.codeEl.addEventListener("input", function () {
          clearTimeout(debounceId);
          debounceId = setTimeout(triggerCenterLookupNow, 420);
        });
        inputs.codeEl.addEventListener("blur", triggerCenterLookupNow);
      }
      if ((inputs.codeEl.value || "").trim().length >= 4) {
        triggerCenterLookupNow();
      } else if (mode === "center_only") {
        renderCenterLookupPill("info", "🔐 هذا الاختبار مخصّص لطلاب السنتر — اكتب كودك من الكارنيه ليظهر اسمك تلقائياً.");
      }
    }

    // =========================================================================
    // 3.1) حفظ آخر إجابة مختارة عند انتهاء الوقت + عرض النتيجة المحفوظة لمن أنهى محاولاته
    //      (وعند تنشيط الأستاذ لطالب جديد يمسح الكاش المحلي تلقائياً ليدخل من البداية بنظافة)
    // =========================================================================
    function getCompletedSnapKey() {
      return "fz_completed_snap_v1_" + (examId || "default");
    }

    function stripHtmlAndPunctForMatchCfg(raw) {
      var subMapM = { "₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","₆":"6","⁷":"7","⁸":"8","⁹":"9","⁺":"+","⁻":"-" };
      return String(raw || "")
        .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
        .replace(/<\/?(?:sub|sup|b|strong|i|em|u|span|mark|small)[^>]*>/gi, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, function (ch) { return subMapM[ch] || ch; })
        .replace(/&nbsp;|&amp;|&lt;|&gt;|&quot;|&#39;/gi, " ")
        .replace(/[«»""''،؛:؟?!.\-–—()\[\]{}]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }

    function readCleanDomQuestionTextCfg() {
      var qTxtEl = document.querySelector("#examScreen #questionText, #examScreen #qText, #examScreen .question-text, #examScreen .q-text");
      if (!qTxtEl) return "";
      try {
        var clone = qTxtEl.cloneNode(true);
        var svgs = clone.querySelectorAll && clone.querySelectorAll("svg, script, style");
        if (svgs && svgs.length) {
          for (var i = 0; i < svgs.length; i++) {
            if (svgs[i].parentNode) svgs[i].parentNode.removeChild(svgs[i]);
          }
        }
        return String(clone.textContent || "").trim();
      } catch (e) {
        return String(qTxtEl.textContent || "").trim();
      }
    }

    function stripQuestionNumPrefixCfg(raw) {
      return String(raw || "").trim()
        .replace(/^(?:سؤال|س)\s*[٠-٩0-9]+\s*[:\-\.\)\u060C]*\s*/i, "")
        .replace(/^[٠-٩0-9]+\s*[\)\-\.:،]+\s*/, "")
        .trim();
    }

    function stripOptionPrefixCfg(raw) {
      return String(raw || "").trim()
        .replace(/^(?:[أإآابجدهـ]|جـ|[A-Da-d]|[1-4])\s*[\)\-\.:،ـ]+\s*/i, "")
        .replace(/^(?:[أإآابجدهـ]|جـ|[A-Da-d])\s+(?=\S)/i, "")
        .trim();
    }

    // V48: استخراج آمن 100% لنص الاختيار أو الإجابة (يمنع ظهور [object Object] في جميع قوالب الامتحانات)
    function isCorruptedObjTextCfg(val) {
      return /^\s*\[object\s+object\]\s*$/i.test(String(val || "").trim());
    }

    function getOptionTextCfg(opt) {
      if (opt === null || opt === undefined) return "";
      if (typeof opt === "string" || typeof opt === "number" || typeof opt === "boolean") {
        var s = String(opt);
        return isCorruptedObjTextCfg(s) ? "" : s;
      }
      if (typeof opt === "object") {
        var cand = opt.text !== undefined ? opt.text
          : (opt.label !== undefined ? opt.label
          : (opt.value !== undefined ? opt.value
          : (opt.title !== undefined ? opt.title
          : (opt.optText !== undefined ? opt.optText
          : (opt.answer !== undefined ? opt.answer : "")))));
        if (cand !== null && cand !== undefined && typeof cand !== "object") {
          var cs = String(cand);
          return isCorruptedObjTextCfg(cs) ? "" : cs;
        }
      }
      return "";
    }

    function extractSafeAnswerTextCfg(val) {
      if (val === null || val === undefined) return "";
      if (typeof val === "string" || typeof val === "number" || typeof val === "boolean") {
        var s = String(val).trim();
        return isCorruptedObjTextCfg(s) ? "" : s;
      }
      if (typeof val === "object") {
        var cand = val.userAnswer !== undefined ? val.userAnswer
          : (val.essayText !== undefined ? val.essayText
          : (val.studentAnswer !== undefined ? val.studentAnswer
          : (val.optText !== undefined ? val.optText
          : (val.text !== undefined ? val.text
          : (val.answer !== undefined ? val.answer
          : (val.value !== undefined ? val.value : ""))))));
        if (cand !== null && cand !== undefined && typeof cand !== "object") {
          var cs = String(cand).trim();
          return isCorruptedObjTextCfg(cs) ? "" : cs;
        }
      }
      return "";
    }

    function findInNativeStateAnswersCfg(qId) {
      try {
        if (typeof state === "undefined" || !state || !state.answers || typeof state.answers !== "object") return null;
        var sid = String(qId);
        if (Array.isArray(state.answers)) {
          for (var i = 0; i < state.answers.length; i++) {
            var el = state.answers[i];
            if (el && typeof el === "object" && el.id !== undefined && String(el.id) === sid) return el;
          }
          return null;
        }
        var sv = state.answers[qId];
        if (sv === undefined) sv = state.answers[sid];
        return (sv !== undefined && sv !== null && sv !== "") ? sv : null;
      } catch (e) {
        return null;
      }
    }

    function extractCleanOptionTextFromEl(el) {
      if (!el) return "";
      try {
        var txtSpan = el.querySelector && el.querySelector(".opt-text, .option-text, .choice-text, .opt-label-text");
        if (txtSpan && String(txtSpan.textContent || "").trim()) {
          return stripOptionPrefixCfg(txtSpan.textContent);
        }
        var clone = el.cloneNode(true);
        var letters = clone.querySelectorAll && clone.querySelectorAll(".opt-letter, .option-letter, .letter, .opt-badge, .choice-letter, input");
        if (letters && letters.length) {
          for (var li = 0; li < letters.length; li++) {
            if (letters[li].parentNode) letters[li].parentNode.removeChild(letters[li]);
          }
        }
        var cleaned = stripOptionPrefixCfg(clone.textContent || "");
        if (cleaned) return cleaned;
      } catch (e) {}
      return stripOptionPrefixCfg(el.textContent || "");
    }

    function recordViewedQuestionSnapshot(qObj, qIdx) {
      if (!qObj || qObj.id === undefined || qObj.id === null) return;
      var sid = String(qObj.id);
      if (runtimeState.viewedQuestionIds.indexOf(sid) === -1) {
        runtimeState.viewedQuestionIds.push(sid);
      }
      if (!runtimeState.viewedQuestionSnapshots[sid]) {
        runtimeState.viewedQuestionSnapshots[sid] = {
          id: qObj.id,
          qNum: (typeof qIdx === "number" && qIdx >= 0) ? (qIdx + 1) : (detectCurrentQuestionNum() || runtimeState.viewedQuestionIds.length),
          type: qObj.type || "mcq",
          lessonName: qObj.lessonName || "",
          text: getQText(qObj),
          correctAnswer: getCorrectAnswerTextFromQ(qObj),
          maxScore: Number(qObj.maxScore) || 1
        };
      }
    }

    function getCurrentQuestionObjectAndIdx() {
      var arrays = getAllQuestionArraysOnPage();
      var primaryArr = arrays.length ? arrays[0].arr : [];
      var catKeyArr = (runtimeState.catalogDoc && Array.isArray(runtimeState.catalogDoc.answerKey)) ? runtimeState.catalogDoc.answerKey : [];
      if (!primaryArr.length && catKeyArr.length) primaryArr = catKeyArr;
      if (!primaryArr.length) return { q: null, idx: -1, arr: primaryArr };

      var matchedQ = null;
      var matchedIdx = -1;
      var matchedArr = primaryArr;

      // 1) الأولوية القصوى: مطابقة نص السؤال الظاهر فعلياً على الشاشة بعد تنظيف HTML و SVG وعلامات الترقيم
      var rawDomQ = readCleanDomQuestionTextCfg();
      var curNorm = rawDomQ ? normAr(stripHtmlAndPunctForMatchCfg(stripQuestionNumPrefixCfg(rawDomQ))) : "";
      if (curNorm && curNorm.length >= 4) {
        var searchPools = arrays.map(function (a) { return a.arr; });
        if (catKeyArr.length) searchPools.push(catKeyArr);
        for (var p = 0; p < searchPools.length && !matchedQ; p++) {
          var pool = searchPools[p];
          for (var i = 0; i < pool.length; i++) {
            var qn = normAr(stripHtmlAndPunctForMatchCfg(stripQuestionNumPrefixCfg(getQText(pool[i]))));
            var curNoSp = curNorm.replace(/\s+/g, "");
            var qnNoSp = qn.replace(/\s+/g, "");
            if (qn && (
              curNorm === qn ||
              (curNoSp.length >= 6 && curNoSp === qnNoSp) ||
              (qn.length >= 8 && curNorm.indexOf(qn) !== -1) ||
              (curNorm.length >= 8 && qn.indexOf(curNorm) !== -1) ||
              (qnNoSp.length >= 10 && curNoSp.indexOf(qnNoSp) !== -1) ||
              (curNoSp.length >= 10 && qnNoSp.indexOf(curNoSp) !== -1)
            )) {
              matchedQ = pool[i];
              matchedIdx = i;
              matchedArr = pool;
              break;
            }
          }
        }
      }

      // 2) احتياطي إذا لم يتطابق النص: فهرس الحالة النشطة ثم رقم السؤال الظاهر
      if (!matchedQ) {
        var idx = -1;
        try {
          if (typeof state !== "undefined" && state) {
            var stIdx = (typeof state.currentIdx === "number") ? state.currentIdx : ((typeof state.currentIndex === "number") ? state.currentIndex : -1);
            if (stIdx >= 0 && stIdx < primaryArr.length) idx = stIdx;
          }
        } catch (e) {}
        if (idx === -1) {
          try {
            if (typeof currentIdx === "number" && currentIdx >= 0 && currentIdx < primaryArr.length) idx = currentIdx;
          } catch (e2) {}
        }
        if (idx === -1) {
          var num = detectCurrentQuestionNum();
          if (num >= 1 && num <= primaryArr.length) idx = num - 1;
        }
        if (idx >= 0 && primaryArr[idx]) {
          matchedQ = primaryArr[idx];
          matchedIdx = idx;
          matchedArr = primaryArr;
        }
      }

      if (matchedQ && isExamActiveNow()) {
        recordViewedQuestionSnapshot(matchedQ, matchedIdx);
      }
      return { q: matchedQ, idx: matchedIdx, arr: matchedArr };
    }

    function matchClickedOptionAgainstQ(q, rawIdx, cleanDomTxt) {
      var optsArr = (q && (q.options || q.opts || q.choices)) || [];
      var domNorm = normAr(cleanDomTxt);
      if (optsArr.length && domNorm) {
        for (var k = 0; k < optsArr.length; k++) {
          var rawOptStr = getOptionTextCfg(optsArr[k]);
          var on = normAr(stripOptionPrefixCfg(rawOptStr));
          if (on && (on === domNorm || (on.length >= 4 && domNorm.indexOf(on) !== -1))) {
            return { optIndex: k, optText: rawOptStr };
          }
        }
      }
      var fallbackOptStr = (rawIdx >= 0 && optsArr[rawIdx] !== undefined) ? getOptionTextCfg(optsArr[rawIdx]) : "";
      var finalTxt = (!isCorruptedObjTextCfg(cleanDomTxt) && cleanDomTxt) ? cleanDomTxt : fallbackOptStr;
      return { optIndex: rawIdx, optText: finalTxt };
    }

    function detectSelectedOptionInDom(q) {
      var es = document.getElementById("examScreen");
      if (!es || es.classList.contains("hidden")) return null;
      var ta = es.querySelector("#fzUniversalEssayInput, textarea, input[type='text']:not(#studentName):not(#studentPhone):not(#studentCode)");
      if (ta && (q && q.type === "essay")) {
        var tv = String(ta.value || "").trim();
        return tv ? { isEssay: true, essayText: tv } : null;
      }
      var optEls = es.querySelectorAll(".option-item, .opt-btn, .option-btn, .option, .opt, .opt-card, label.opt-label, #optionsContainer button, #optionsList button, #optionsContainer > div, #optionsList > div");
      var list = Array.prototype.slice.call(optEls || []).filter(function (el) {
        if (!el || el.offsetParent === null) return false;
        if (el.closest && (el.closest(".nav-bar") || el.closest(".nav-btns") || el.closest(".fz-comfort-bar") || el.closest(".exam-topbar"))) return false;
        return true;
      });
      var selIdx = -1;
      var selText = "";
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        var cls = String(el.className || "");
        var isSel = /\b(selected|active|checked|is-selected|chosen)\b/i.test(cls) ||
          el.getAttribute("aria-pressed") === "true" ||
          el.getAttribute("aria-checked") === "true";
        if (!isSel) {
          var rad = el.querySelector && el.querySelector("input[type='radio']:checked");
          if (rad) isSel = true;
        }
        if (isSel) {
          var attrIdx = el.getAttribute("data-idx") || el.getAttribute("data-index") || el.getAttribute("data-option") || el.getAttribute("data-opt");
          selIdx = (attrIdx !== null && attrIdx !== "" && !isNaN(parseInt(attrIdx, 10))) ? parseInt(attrIdx, 10) : i;
          selText = extractCleanOptionTextFromEl(el);
          break;
        }
      }
      if (selIdx === -1) {
        var checkedRad = es.querySelector("input[type='radio']:checked");
        if (checkedRad) {
          var rv = parseInt(checkedRad.value, 10);
          if (!isNaN(rv)) selIdx = rv;
        }
      }
      if (selIdx >= 0) {
        var matched = matchClickedOptionAgainstQ(q, selIdx, selText);
        return { isEssay: false, optIndex: matched.optIndex, optText: matched.optText };
      }
      if (ta && String(ta.value || "").trim()) {
        return { isEssay: true, essayText: String(ta.value || "").trim() };
      }
      return null;
    }

    function commitChoiceForQuestion(q, optIndex, optText, essayText, curIdx) {
      if (!q || q.id === undefined || q.id === null) return;
      var sid = String(q.id);
      if (runtimeState.timedOutQIds && runtimeState.timedOutQIds[sid]) delete runtimeState.timedOutQIds[sid];
      if (runtimeState.timedOutQSnapshots && runtimeState.timedOutQSnapshots[sid]) delete runtimeState.timedOutQSnapshots[sid];
      if (essayText !== undefined && essayText !== null) {
        var cleanEss = extractSafeAnswerTextCfg(essayText);
        if (!cleanEss) return;
        runtimeState.essayResponses[sid] = cleanEss;
        runtimeState.livePickedAnswers[sid] = { isEssay: true, essayText: cleanEss, qId: q.id, qIdx: curIdx, ts: Date.now() };
        try {
          if (typeof state !== "undefined" && state && typeof state === "object" && !Array.isArray(state.answers)) {
            if (!state.answers || typeof state.answers !== "object") state.answers = {};
            state.answers[q.id] = cleanEss;
          }
        } catch (e) {}
      } else if (typeof optIndex === "number" && optIndex >= 0) {
        var optsArr = (q && (q.options || q.opts || q.choices)) || [];
        var optFromQ = (optsArr[optIndex] !== undefined) ? getOptionTextCfg(optsArr[optIndex]) : "";
        var safeOptTxt = extractSafeAnswerTextCfg(optText);
        var finalTxt = optFromQ || safeOptTxt;
        runtimeState.livePickedAnswers[sid] = { isEssay: false, optIndex: optIndex, optText: finalTxt, qId: q.id, qIdx: curIdx, ts: Date.now() };
        try {
          // V48: حظر تام للكتابة بالمفتاح state.answers[q.id] إذا كان state.answers مصفوفة (Array) حتى لا يمسح إجابات الأسئلة الأولى!
          if (typeof state !== "undefined" && state && typeof state === "object" && !Array.isArray(state.answers)) {
            if (!state.answers || typeof state.answers !== "object") state.answers = {};
            state.answers[q.id] = optIndex;
          }
        } catch (e2) {}
      }
      try { if (typeof saveLocalState === "function") saveLocalState(); } catch (eS) {}
      syncLiveAnswersSnapshotToCloud(false);
    }

    // =========================================================================
    // V39: عبارات التشجيع المتحركة (تظهر 1.8 ثانية وتختفي تلقائياً بدون تعطيل الحل)
    // =========================================================================
    var fzEncourageHideTimer = null;
    function showEncouragementBanner(msg, tone, durationMs) {
      if (!msg) return;
      try {
        var old = document.getElementById("fzEncourageToast");
        if (old && old.parentNode) old.parentNode.removeChild(old);
        if (fzEncourageHideTimer) { clearTimeout(fzEncourageHideTimer); fzEncourageHideTimer = null; }
        var el = document.createElement("div");
        el.id = "fzEncourageToast";
        el.className = "fz-encourage-toast" + (tone ? (" tone-" + tone) : "");
        el.setAttribute("role", "status");
        el.textContent = msg;
        document.body.appendChild(el);
        var dur = Math.max(1200, Number(durationMs) || 1900);
        fzEncourageHideTimer = setTimeout(function () {
          el.classList.add("fade-out");
          setTimeout(function () {
            if (el.parentNode) el.parentNode.removeChild(el);
          }, 300);
        }, dur);
      } catch (e) {}
    }

    function getTotalQuestionsCountNow() {
      var arrs = getAllQuestionArraysOnPage();
      if (arrs.length && arrs[0].arr && arrs[0].arr.length) return arrs[0].arr.length;
      try {
        var el = document.querySelector("#qCounter, #questionCounter, .q-counter");
        if (el && el.textContent) {
          var norm = el.textContent.replace(/[٠-٩]/g, function (d) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(d)); });
          var m = norm.match(/(\d+)\s*(?:\/|من)\s*(\d+)/);
          if (m && parseInt(m[2], 10) > 0) return parseInt(m[2], 10);
        }
      } catch (e) {}
      return 0;
    }

    function checkAndShowProgressEncouragement() {
      if (!isExamActiveNow()) return;
      // V44: عبارات تشجيعية متجددة بدون أي عدّاد أسئلة متبقية — تعتمد فقط على التقدم الفعلي على الشاشة
      var domQText = readCleanDomQuestionTextCfg();
      var dispNum = detectCurrentQuestionNum();
      var qKey = (dispNum > 0 ? ("N" + dispNum + "::") : "") + (domQText ? domQText.slice(0, 48) : "");
      if (!qKey) return;

      // أول سؤال يظهر على الشاشة يحتفظ برسالة "بسم الله توكلنا على الله" فقط ولا يقفز لعبارة متأخرة
      if (!runtimeState.encouragedQKeys.__firstInitialized) {
        runtimeState.encouragedQKeys.__firstInitialized = true;
        runtimeState.encouragedQKeys[qKey] = true;
        return;
      }
      if (runtimeState.encouragedQKeys[qKey]) return;
      runtimeState.encouragedQKeys[qKey] = true;
      runtimeState.encouragedStepCount = (runtimeState.encouragedStepCount || 0) + 1;

      var nowTs = Date.now();
      if (runtimeState.lastEncouragedTs && (nowTs - runtimeState.lastEncouragedTs) < 2200) return;
      runtimeState.lastEncouragedTs = nowTs;

      var phrases = [
        { tone: "green",  msg: "🔥 بداية جميلة يا بطل! اقرأ السؤال بهدوء وتركيز" },
        { tone: "",       msg: "💪 عاش يا نجم! خطواتك واثقة وممتازة" },
        { tone: "gold",   msg: "✨ ممتاز! تركيزك عالي، استمر بنفس الحماس" },
        { tone: "violet", msg: "🌟 برافو عليك! تقدمك رائع ومُشرّف" },
        { tone: "green",  msg: "⚡ شغل عالي يا بطل! خليك مركز في كل تفصيلة" },
        { tone: "",       msg: "🧠 تفكير منظم ورائع — كمّل بنفس القوة!" },
        { tone: "gold",   msg: "👏 أحسنت يا بطل! إجاباتك ماشية بثبات" },
        { tone: "violet", msg: "🚀 ما شاء الله عليك! مكمل بثقة وهدوء" },
        { tone: "green",  msg: "💎 تركيز الأبطال! كل سؤال فرصة لدرجة جديدة" },
        { tone: "",       msg: "🔥 يا سلام عليك! استمر بنفس المستوى الجميل" },
        { tone: "gold",   msg: "🌟 خطوة ورا خطوة نحو الدرجة النهائية!" },
        { tone: "violet", msg: "💪 ثقتك في نفسك سر تفوقك — كمّل يا بطل!" },
        { tone: "green",  msg: "🎯 عينك على التفاصيل.. أداء ممتاز جداً!" },
        { tone: "",       msg: "🏆 بطل الفيروز! مكمل بتركيز وثبات" },
        { tone: "gold",   msg: "✨ ممتاز يا مبدع! خطوة جميلة للأمام" },
        { tone: "violet", msg: "⚡ نشاط وتركيز رائع — الله ينوّر عليك!" },
        { tone: "green",  msg: "🌈 استمر يا بطل! شغلك ممتاز النهارده" },
        { tone: "",       msg: "👏 عاش يا عبقري! تفكيرك هادي ومرتّب" },
        { tone: "gold",   msg: "🔥 همّة عالية! خليك هادي واختار بدقة" },
        { tone: "violet", msg: "🌟 أداء الأبطال! واصل بنفس التركيز القوي" }
      ];
      var pick = phrases[(runtimeState.encouragedStepCount - 1) % phrases.length];
      showEncouragementBanner(pick.msg, pick.tone, 1850);
    }

    function showResultCompletionEncouragement() {
      if (runtimeState.resultEncouraged) return;
      runtimeState.resultEncouraged = true;
      setTimeout(function () {
        var info = extractStudentResultSummaryFromDom();
        if (!info || info.pct === null || isNaN(info.pct)) {
          showEncouragementBanner("✅ تم تسليم الامتحان بنجاح — بالتوفيق دائماً يا بطل!", "green", 2200);
          return;
        }
        var p = Math.round(info.pct);
        if (p >= 90) {
          showEncouragementBanner("🏆 عالمي يا بطل! حققت " + p + "% — مستوى مشرّف جداً، استمر على القمة!", "gold", 2300);
        } else if (p >= 75) {
          showEncouragementBanner("🌟 ممتاز يا بطل! نتيجتك " + p + "% — خطوة صغيرة وتقفل الدرجة النهائية!", "green", 2200);
        } else if (p >= 50) {
          showEncouragementBanner("💪 أحسنت (" + p + "%)! راجع أخطاءك وهتعلى أكتر في الامتحان الجاي!", "", 2200);
        } else {
          showEncouragementBanner("🤍 ولا يهمك (" + p + "%)! كل بطل بيبدأ بالتجربة — راجع الدرس وهتبدع المرة الجاية!", "violet", 2300);
        }
      }, 320);
    }

    // =========================================================================
    // V39: مزامنة الإجابات الحية والأسئلة المنتهي وقتها للسحابة + تصحيح answeredCount
    // =========================================================================
    function normChemAnswerCfg(str) {
      var subMap = { "₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁺":"+","⁻":"-" };
      var s = String(str || "")
        .replace(/<\/?(?:sub|sup|b|strong|i|em|u|span|mark|small)[^>]*>/gi, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/&nbsp;|&amp;|&lt;|&gt;|&quot;|&#39;/gi, " ")
        .replace(/[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, function (ch) { return subMap[ch] || ch; })
        .replace(/[✔️✓✔✅❌✘✖×✗☑️🔘⭕🔴🟢🟡🔵⬜⬛•·▪▫►◄]/g, " ")
        .replace(/[()\[\]{}«»"':؛،,.!؟\-–—]/g, " ");
      return normAr(stripOptionPrefixCfg(s));
    }

    function answersMatchChemCfg(chosenTxt, corrTxt) {
      var a = normChemAnswerCfg(chosenTxt);
      var b = normChemAnswerCfg(corrTxt);
      if (!a || !b) return false;
      if (a === b) return true;
      var aNoSp = a.replace(/\s+/g, "");
      var bNoSp = b.replace(/\s+/g, "");
      if (aNoSp && bNoSp && aNoSp === bNoSp) return true;
      return false;
    }

    function snapshotLocalExamStateAnswersCfg() {
      try {
        if (!examId) return;
        var rawLocal = localStorage.getItem("fayroz_exam_state_" + examId) || localStorage.getItem("fayroz_active_" + examId);
        if (!rawLocal) return;
        var parsedLocal = JSON.parse(rawLocal);
        if (parsedLocal && parsedLocal.answers && typeof parsedLocal.answers === "object") {
          if (Array.isArray(parsedLocal.answers)) {
            if (parsedLocal.answers.length > 0) runtimeState.lastSavedLocalAnswers = parsedLocal.answers.slice();
          } else {
            var keys = Object.keys(parsedLocal.answers);
            if (keys.length > 0) {
              var copyAns = {};
              keys.forEach(function (k) { copyAns[k] = parsedLocal.answers[k]; });
              runtimeState.lastSavedLocalAnswers = copyAns;
            }
          }
        }
      } catch (eSnap) {}
    }

    function mergeNativeStateAnswersIntoLiveMapCfg() {
      try {
        snapshotLocalExamStateAnswersCfg();
        var arrays = getAllQuestionArraysOnPage();
        var primaryArr = arrays.length ? arrays[0].arr : [];
        var qMap = {};
        primaryArr.forEach(function (q, qi) { if (q && q.id !== undefined) qMap[String(q.id)] = { q: q, qi: qi }; });
        var lp = runtimeState.livePickedAnswers || {};

        function ingestMap(ansObj, isAuthoritative) {
          if (!ansObj || typeof ansObj !== "object") return;
          var isArr = Array.isArray(ansObj);
          var keys = isArr ? ansObj.map(function (_, idx) { return String(idx); }) : Object.keys(ansObj);
          keys.forEach(function (rawK) {
            var v = ansObj[rawK];
            if (v === undefined || v === null || v === "") return;
            // V48: دعم كامل لمصفوفة كائنات الإجابات (مثل exam10.html حيث كل عنصر هو { id, type, userAnswer, isCorrect, ... })
            if (typeof v === "object" && v.id !== undefined) {
              var objSid = String(v.id);
              var objEntry = qMap[objSid];
              var objQ = objEntry ? objEntry.q : null;
              var objQi = objEntry ? objEntry.qi : -1;
              if (!isAuthoritative && lp[objSid]) return;
              var safeTxtObj = extractSafeAnswerTextCfg(v);
              if (v.type === "essay" || (objQ && objQ.type === "essay")) {
                if (safeTxtObj && !isEmptyStudentAnswerCfg(safeTxtObj)) {
                  lp[objSid] = { isEssay: true, essayText: safeTxtObj, qId: v.id, qIdx: objQi, ts: Date.now() };
                }
              } else if (safeTxtObj && !isEmptyStudentAnswerCfg(safeTxtObj)) {
                var matchedIdxObj = -1;
                var objOpts = (objQ && (objQ.options || objQ.opts || objQ.choices)) || [];
                var safeNormObj = normAr(stripOptionPrefixCfg(safeTxtObj));
                for (var oi0 = 0; oi0 < objOpts.length; oi0++) {
                  if (normAr(stripOptionPrefixCfg(getOptionTextCfg(objOpts[oi0]))) === safeNormObj) {
                    matchedIdxObj = oi0;
                    break;
                  }
                }
                lp[objSid] = { isEssay: false, optIndex: matchedIdxObj, optText: safeTxtObj, qId: v.id, qIdx: objQi, ts: Date.now() };
              }
              return;
            }
            var sid = String(rawK);
            var entry = qMap[sid];
            // دعم المصفوفات أو المفاتيح الفهرسية (0..N-1) إذا لم يطابق id مباشرةً
            if (!entry && /^\d+$/.test(sid)) {
              var numIdx = parseInt(sid, 10);
              if (primaryArr[numIdx] && primaryArr[numIdx].id !== undefined) {
                entry = { q: primaryArr[numIdx], qi: numIdx };
                sid = String(primaryArr[numIdx].id);
              }
            }
            if (!isAuthoritative && lp[sid]) return;
            var q = entry ? entry.q : null;
            var qi = entry ? entry.qi : -1;
            if (q && q.type === "essay") {
              var esStr = extractSafeAnswerTextCfg(v);
              if (esStr) lp[sid] = { isEssay: true, essayText: esStr, qId: q.id, qIdx: qi, ts: Date.now() };
            } else if (typeof v === "object") {
              if (v.isEssay && extractSafeAnswerTextCfg(v.essayText)) {
                lp[sid] = { isEssay: true, essayText: extractSafeAnswerTextCfg(v.essayText), qId: q ? q.id : rawK, qIdx: qi, ts: Date.now() };
              } else if (typeof v.optIndex === "number" && v.optIndex >= 0) {
                var optsO = (q && (q.options || q.opts || q.choices)) || [];
                var txtO = extractSafeAnswerTextCfg(v.optText) || (optsO[v.optIndex] !== undefined ? getOptionTextCfg(optsO[v.optIndex]) : "");
                lp[sid] = { isEssay: false, optIndex: v.optIndex, optText: txtO, qId: q ? q.id : rawK, qIdx: qi, ts: Date.now() };
              } else {
                var anyTxtO = extractSafeAnswerTextCfg(v);
                if (anyTxtO) lp[sid] = { isEssay: false, optIndex: -1, optText: anyTxtO, qId: q ? q.id : rawK, qIdx: qi, ts: Date.now() };
              }
            } else if (typeof v === "number" && v >= 0) {
              var opts = (q && (q.options || q.opts || q.choices)) || [];
              lp[sid] = { isEssay: false, optIndex: v, optText: opts[v] !== undefined ? getOptionTextCfg(opts[v]) : "", qId: q ? q.id : rawK, qIdx: qi, ts: Date.now() };
            } else if (typeof v === "string" && extractSafeAnswerTextCfg(v)) {
              lp[sid] = { isEssay: false, optIndex: -1, optText: extractSafeAnswerTextCfg(v), qId: q ? q.id : rawK, qIdx: qi, ts: Date.now() };
            }
          });
        }

        // V48: قراءة إجابات ملف الامتحان الرسمية أولاً كمصدر موثوق (يدعم كل من state.answers ككائن أو كمصفوفة كائنات!)
        try { if (runtimeState.lastSavedLocalAnswers && (Array.isArray(runtimeState.lastSavedLocalAnswers) ? runtimeState.lastSavedLocalAnswers.length : Object.keys(runtimeState.lastSavedLocalAnswers).length)) ingestMap(runtimeState.lastSavedLocalAnswers, true); } catch (e0) {}
        try { if (typeof state !== "undefined" && state && state.answers) ingestMap(state.answers, true); } catch (e1) {}
        try { if (typeof answers !== "undefined" && answers && typeof answers === "object") ingestMap(answers, true); } catch (e2) {}
        try { if (window.answers && typeof window.answers === "object") ingestMap(window.answers, true); } catch (e3) {}
        try {
          if (examId) {
            var rawLocal2 = localStorage.getItem("fayroz_exam_state_" + examId) || localStorage.getItem("fayroz_active_" + examId);
            if (rawLocal2) {
              var parsedLocal2 = JSON.parse(rawLocal2);
              if (parsedLocal2 && parsedLocal2.answers) ingestMap(parsedLocal2.answers, true);
            }
          }
        } catch (e4) {}

        runtimeState.livePickedAnswers = lp;
      } catch (eMrg) {}
    }

    function getUnansweredReasonLabelCfg(sid) {
      var passedMap = runtimeState.passedNextQuestionIds || {};
      if (passedMap[sid]) return "⏱️ تخطّى السؤال (ضغط التالي بدون اختيار)";
      var viewedArr = runtimeState.viewedQuestionIds || [];
      if (viewedArr.indexOf(sid) !== -1) return "⏱️ انتهى الوقت على هذا السؤال بدون اختيار";
      return "⏱️ انتهى الوقت قبل الوصول للسؤال";
    }

    function buildLiveReviewSnapshotCfg(isRealTimeout) {
      var markTimedOutNow = (isRealTimeout === true);
      mergeNativeStateAnswersIntoLiveMapCfg();
      var arrays = getAllQuestionArraysOnPage();
      var primaryArr = arrays.length ? arrays[0].arr : [];
      var lp = runtimeState.livePickedAnswers || {};
      var passedMap = runtimeState.passedNextQuestionIds || {};
      var viewedArr = (runtimeState.viewedQuestionIds || []).slice();

      var compactMap = {};
      var validIdSet = {};
      primaryArr.forEach(function (q) { if (q && q.id !== undefined) validIdSet[String(q.id)] = true; });
      var totalQ = primaryArr.length || 0;
      var validAnswered = 0;

      Object.keys(lp).forEach(function (sid) {
        var rec = lp[sid];
        if (!rec) return;
        if (!totalQ || validIdSet[sid]) validAnswered++;
        compactMap[sid] = rec.isEssay
          ? { isEssay: true, essayText: String(rec.essayText || "").slice(0, 600) }
          : { isEssay: false, optIndex: rec.optIndex, optText: String(rec.optText || "").slice(0, 260) };
      });

      var liveReviewItems = [];
      var wrongIds = [];
      var unansweredIds = [];
      var earnedScore = 0;
      var totalMaxScore = 0;

      primaryArr.forEach(function (q, qi) {
        if (!q || q.id === undefined) return;
        var sid = String(q.id);
        var rec = lp[sid];
        var corrTxt = getCorrectAnswerTextFromQ(q);
        var maxS = Number(q.maxScore) || 1;
        totalMaxScore += maxS;
        if (!rec) {
          var skippedNext = !!passedMap[sid];
          var wasViewed = viewedArr.indexOf(sid) !== -1;
          var unansLbl = markTimedOutNow ? getUnansweredReasonLabelCfg(sid) : "لم يُجب بعد";
          liveReviewItems.push({
            id: q.id,
            qNum: qi + 1,
            type: q.type === "essay" ? "essay" : "mcq",
            lessonName: q.lessonName || "",
            text: getQText(q),
            userAnswer: unansLbl,
            correctAnswer: corrTxt,
            isCorrect: false,
            timedOut: markTimedOutNow,
            pending: !markTimedOutNow,
            unanswered: true,
            skippedNext: skippedNext,
            reachedByStudent: wasViewed || skippedNext,
            maxScore: maxS
          });
          if (markTimedOutNow) {
            wrongIds.push(q.id);
            unansweredIds.push(q.id);
          }
        } else if (rec.isEssay && rec.essayText) {
          var gr = gradeFlexibleEssay(rec.essayText, q);
          earnedScore += gr.score;
          if (!gr.isCorrect) wrongIds.push(q.id);
          liveReviewItems.push({
            id: q.id,
            qNum: qi + 1,
            type: "essay",
            lessonName: q.lessonName || "",
            text: getQText(q),
            userAnswer: rec.essayText,
            correctAnswer: corrTxt,
            score: gr.score,
            maxScore: gr.maxScore,
            isCorrect: gr.isCorrect,
            timedOut: false,
            unanswered: false,
            skippedNext: false,
            reachedByStudent: true
          });
        } else {
          var opts = (q.options || q.opts || q.choices) || [];
          var chosenTxt = extractSafeAnswerTextCfg(rec.optText) || ((typeof rec.optIndex === "number" && opts[rec.optIndex] !== undefined) ? getOptionTextCfg(opts[rec.optIndex]) : "");
          var cIdx = Number(q.correct !== undefined ? q.correct : (q.ans !== undefined ? q.ans : -1));
          var isOk = corrTxt
            ? answersMatchChemCfg(chosenTxt, corrTxt)
            : (cIdx >= 0 && rec.optIndex === cIdx);
          if (isOk) earnedScore += maxS;
          else wrongIds.push(q.id);
          liveReviewItems.push({
            id: q.id,
            qNum: qi + 1,
            type: "mcq",
            lessonName: q.lessonName || "",
            text: getQText(q),
            userAnswer: chosenTxt || "إجابة مسجلة",
            correctAnswer: corrTxt,
            isCorrect: isOk,
            timedOut: false,
            unanswered: false,
            skippedNext: false,
            reachedByStudent: true,
            maxScore: maxS
          });
        }
      });

      earnedScore = Math.round(earnedScore * 2) / 2;
      totalMaxScore = Math.round(totalMaxScore * 2) / 2;
      var pct = totalMaxScore > 0 ? Math.round((earnedScore / totalMaxScore) * 100) : 0;
      var passedNextIds = Object.keys(passedMap).filter(function (k) { return passedMap[k]; });
      var shownQuestionIds = primaryArr.map(function (q) { return q && q.id !== undefined ? q.id : null; }).filter(function (x) { return x !== null; });

      return {
        primaryArr: primaryArr,
        compactMap: compactMap,
        liveReviewItems: liveReviewItems,
        wrongIds: wrongIds,
        unansweredIds: unansweredIds,
        earnedScore: earnedScore,
        totalMaxScore: totalMaxScore,
        pct: pct,
        answeredCount: totalQ > 0 ? Math.min(validAnswered, totalQ) : validAnswered,
        totalQ: totalQ,
        shownQuestionIds: shownQuestionIds,
        visitedQuestionIds: viewedArr,
        passedNextQuestionIds: passedNextIds
      };
    }

    function syncLiveAnswersSnapshotToCloud(forceImmediate) {
      if (teacherMaster.active && teacherMaster.mode === "silent") return;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview && !isTeacherStudentSim) return; } catch (e) {}
      if (!examId || typeof firebase === "undefined" || !firebase.apps.length) return;
      captureActiveStudentIdentity();
      var sKey = runtimeState.activeStudentKey;
      if (!sKey) return;

      function doWrite() {
        runtimeState.liveAnswersSyncTimer = null;
        if (runtimeState.examFinishedFlag || !isExamActiveNow()) return;
        try {
          var snap = buildLiveReviewSnapshotCfg();
          var toArr = Object.keys(runtimeState.timedOutQIds || {}).filter(function (k) { return runtimeState.timedOutQIds[k]; });
          var patch = {
            liveAnswersMap: snap.compactMap,
            timedOutQIds: toArr,
            visitedQuestionIds: snap.visitedQuestionIds,
            passedNextQuestionIds: snap.passedNextQuestionIds,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          };
          if (snap.totalQ > 0) {
            patch.answeredCount = snap.answeredCount;
            patch.shownQuestionIds = snap.shownQuestionIds;
            patch.total = snap.totalMaxScore;
            patch.partialScore = snap.earnedScore;
            patch.partialPercentage = snap.pct;
          }
          if (snap.liveReviewItems.length > 0) {
            patch.liveReviewItems = snap.liveReviewItems;
            patch.wrongQuestionIds = snap.wrongIds;
          }
          if (toArr.length > 0 || runtimeState.endedByTimeout) {
            patch.endedByTimeout = true;
          }
          patch.__fzInternalSync = true;
          firebase.firestore().collection(cols.submissions).doc(examId + "__" + sKey).set(patch, { merge: true }).catch(function () {});
        } catch (eW) {}
      }

      if (forceImmediate) {
        if (runtimeState.liveAnswersSyncTimer) { clearTimeout(runtimeState.liveAnswersSyncTimer); runtimeState.liveAnswersSyncTimer = null; }
        doWrite();
      } else {
        if (runtimeState.liveAnswersSyncTimer) clearTimeout(runtimeState.liveAnswersSyncTimer);
        runtimeState.liveAnswersSyncTimer = setTimeout(doWrite, 800);
      }
    }

    function hasStudentAnsweredQuestion(qObj) {
      if (!qObj || qObj.id === undefined || qObj.id === null) return false;
      var sid = String(qObj.id);
      if (runtimeState.livePickedAnswers && runtimeState.livePickedAnswers[sid]) return true;
      if (findInNativeStateAnswersCfg(qObj.id) !== null) return true;
      return false;
    }

    function recordSpecificUnansweredTimedOutQ(qObj, qIdx) {
      if (!qObj || qObj.id === undefined || qObj.id === null) return false;
      var sid = String(qObj.id);
      if (hasStudentAnsweredQuestion(qObj)) {
        if (runtimeState.timedOutQIds[sid]) delete runtimeState.timedOutQIds[sid];
        if (runtimeState.timedOutQSnapshots[sid]) delete runtimeState.timedOutQSnapshots[sid];
        return false;
      }
      runtimeState.timedOutQIds[sid] = true;
      runtimeState.timedOutQSnapshots[sid] = {
        id: qObj.id,
        qNum: (typeof qIdx === "number" && qIdx >= 0) ? (qIdx + 1) : (detectCurrentQuestionNum() || 0),
        type: qObj.type || "mcq",
        lessonName: qObj.lessonName || "",
        text: getQText(qObj),
        correctAnswer: getCorrectAnswerTextFromQ(qObj),
        maxScore: Number(qObj.maxScore) || 1
      };
      runtimeState.endedByTimeout = true;
      syncLiveAnswersSnapshotToCloud(true);
      return true;
    }

    function markCurrentQuestionTimedOutIfUnanswered() {
      var cur = getCurrentQuestionObjectAndIdx();
      if (!cur || !cur.q || cur.q.id === undefined) return;
      flushCurrentDomChoiceBeforeExpiry();
      recordSpecificUnansweredTimedOutQ(cur.q, cur.idx);
    }

    function forceFinalizeExpiredAttemptToCloudV45() {
      if (runtimeState.autoExpiredSubmitTriggered) return;
      if (teacherMaster.active && teacherMaster.mode === "silent") return;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview && !isTeacherStudentSim) return; } catch (e) {}
      if (!examId || typeof firebase === "undefined" || !firebase.apps.length) return;
      captureActiveStudentIdentity();
      var sKey = runtimeState.activeStudentKey;
      if (!sKey) return;
      runtimeState.autoExpiredSubmitTriggered = true;

      try {
        var snap = buildLiveReviewSnapshotCfg(true);
        if (!snap.liveReviewItems.length) return;
        var fdb = firebase.firestore();
        var docRef = fdb.collection(cols.submissions).doc(examId + "__" + sKey);
        docRef.get().then(function (doc) {
          var d = doc.exists ? (doc.data() || {}) : {};
          if (d.status === "completed" && Array.isArray(d.reviewItems) && d.reviewItems.length > 0) return;
          var hist = Array.isArray(d.attemptsHistory) ? d.attemptsHistory.slice() : [];
          var nowDateStr = new Date().toLocaleString("ar-EG", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
          var gradeLbl = snap.pct >= 90 ? "ممتاز" : (snap.pct >= 80 ? "جيد جداً" : (snap.pct >= 65 ? "جيد" : (snap.pct >= 50 ? "مقبول" : "يحتاج مراجعة")));
          var reasonTxt = snap.unansweredIds.length > 0 ? "انتهاء الوقت قبل إكمال جميع الأسئلة" : "انتهاء الوقت (تسليم تلقائي)";
          hist.push({
            attemptNumber: hist.length + 1,
            score: snap.earnedScore,
            total: snap.totalMaxScore,
            percentage: snap.pct,
            grade: gradeLbl,
            timeSpent: "انتهى الوقت",
            reason: reasonTxt,
            dateStr: nowDateStr,
            finishedAtMs: Date.now()
          });
          var finalPayload = {
            __fzInternalSync: true,
            status: "completed",
            score: snap.earnedScore,
            total: snap.totalMaxScore,
            percentage: snap.pct,
            grade: gradeLbl,
            answeredCount: snap.answeredCount,
            attemptsUsed: hist.length,
            attemptsHistory: hist,
            dateStr: nowDateStr,
            finishedAtMs: Date.now(),
            reason: reasonTxt,
            endedByTimeout: true,
            reviewItems: snap.liveReviewItems,
            liveReviewItems: snap.liveReviewItems,
            liveAnswersMap: snap.compactMap,
            wrongQuestionIds: snap.wrongIds,
            timedOutQIds: snap.unansweredIds,
            shownQuestionIds: snap.shownQuestionIds,
            visitedQuestionIds: snap.visitedQuestionIds,
            passedNextQuestionIds: snap.passedNextQuestionIds,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          };
          var localRescueKey = "fz_pending_rescue_v43_" + examId + "__" + sKey;
          docRef.set(finalPayload, { merge: true }).then(function () {
            try { localStorage.removeItem(localRescueKey); } catch (eR) {}
          }).catch(function () {
            try {
              var stCopy = sanitizeFirestorePayloadCfg(finalPayload, 0);
              delete stCopy.updatedAt;
              localStorage.setItem(localRescueKey, JSON.stringify({ docId: examId + "__" + sKey, payload: stCopy, ts: Date.now() }));
            } catch (eS) {}
          });
        }).catch(function () {});
      } catch (eFin) {}
    }

    function markAllUnansweredTimedOutOnExamExpiry() {
      var arrays = getAllQuestionArraysOnPage();
      var primaryArr = arrays.length ? arrays[0].arr : [];
      if (!primaryArr.length) return;
      flushCurrentDomChoiceBeforeExpiry();
      mergeNativeStateAnswersIntoLiveMapCfg();
      var anyMarked = false;
      primaryArr.forEach(function (q) {
        if (!q || q.id === undefined) return;
        var sid = String(q.id);
        var hasAns = !!(runtimeState.livePickedAnswers && runtimeState.livePickedAnswers[sid]);
        if (!hasAns && findInNativeStateAnswersCfg(q.id) !== null) hasAns = true;
        if (!hasAns) {
          runtimeState.timedOutQIds[sid] = true;
          anyMarked = true;
        }
      });
      runtimeState.endedByTimeout = true;
      syncLiveAnswersSnapshotToCloud(true);

      // V45: حارس التسليم الإلزامي عند انتهاء الوقت — لو ملف الامتحان لم يسلّم تلقائياً خلال 2.2 ثانية نستدعي finishExam أو نحفظ السجل كاملاً بالأخطاء!
      if (!runtimeState.__fzExpiryGuardArmed) {
        runtimeState.__fzExpiryGuardArmed = true;
        setTimeout(function () {
          if (runtimeState.examFinishedFlag) return;
          try {
            restoreDroppedLiveAnswersIntoState(true);
            if (typeof window.finishExam === "function") {
              window.finishExam("انتهاء الوقت");
            }
          } catch (eCallFin) {}
          setTimeout(function () {
            forceFinalizeExpiredAttemptToCloudV45();
          }, 1600);
        }, 2200);
      }
    }

    // =========================================================================
    // V39: مستمع الطرد والغلق الفوري من المعلم (⏻ طرد مباشر)
    // =========================================================================
    function showTeacherKickedOverlay(reasonText) {
      var old = document.getElementById("fzTeacherKickedOverlay");
      if (old && old.parentNode) old.parentNode.removeChild(old);
      var b = runtimeState.brandingDoc || {};
      var tName = (b.teacherName && String(b.teacherName).trim()) || cfg.teacherName || "الأستاذ يحيى علي الزيادي";
      var waPhone = String(b.teacherPhone || cfg.teacherWhatsapp || "201004999884").replace(/\D+/g, "");
      if (/^01\d{9}$/.test(waPhone)) waPhone = "2" + waPhone;
      var waHref = "https://wa.me/" + waPhone + "?text=" + encodeURIComponent("السلام عليكم يا أستاذ، تم إغلاق الاختبار وإخراجي من الجلسة، برجاء المراجعة.");
      var wrap = document.createElement("div");
      wrap.id = "fzTeacherKickedOverlay";
      wrap.className = "fz-kicked-overlay";
      wrap.innerHTML =
        '<div class="fz-kicked-card">' +
          '<div class="fz-kicked-ico">⏻</div>' +
          '<h3 style="color:#b91c1c;font-size:1.18rem;font-weight:900;margin-bottom:8px;">تم إغلاق الاختبار وإخراجك من الجلسة</h3>' +
          '<p style="color:#334155;font-size:0.9rem;font-weight:700;line-height:1.75;margin-bottom:14px;">' +
            escapeSafe(reasonText || "قام المعلم بإنهاء جلستك وإغلاق الاختبار مباشرةً.") +
            '<br/>لا يمكنك استكمال أو إعادة الدخول لهذا الاختبار إلا بإذن من <strong>' + escapeSafe(tName) + '</strong>.' +
          '</p>' +
          '<a href="' + escapeSafe(waHref) + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;width:100%;padding:12px 16px;border-radius:14px;background:linear-gradient(135deg,#15803d,#16a34a);color:#fff;text-decoration:none;font-weight:900;font-size:0.92rem;">📲 تواصل مع الأستاذ عبر واتساب</a>' +
        '</div>';
      document.body.appendChild(wrap);
    }

    function enforceTeacherKickLock(d) {
      if (runtimeState.kickedByTeacher) return;
      if (teacherMaster.active && teacherMaster.mode === "silent") return;
      runtimeState.kickedByTeacher = true;
      antiCheat.locked = true;
      detachLiveKickListener();
      try { playWarningBeep(); } catch (e) {}
      try {
        flushCurrentDomChoiceBeforeExpiry();
        restoreDroppedLiveAnswersIntoState();
      } catch (e2) {}
      try {
        var es = document.getElementById("examScreen");
        if (es) { es.classList.add("hidden"); es.style.display = "none"; }
        var ss = document.getElementById("startScreen");
        if (ss) { ss.classList.add("hidden"); ss.style.display = "none"; }
      } catch (e3) {}
      try {
        if (examId) localStorage.removeItem("fayroz_exam_state_" + examId);
      } catch (e4) {}
      showTeacherKickedOverlay((d && d.reason) || "تم إغلاق الاختبار وإخراج الطالب مباشرةً بواسطة المعلم.");
    }

    function detachLiveKickListener() {
      if (typeof runtimeState.kickUnsubscribe === "function") {
        try { runtimeState.kickUnsubscribe(); } catch (e) {}
      }
      runtimeState.kickUnsubscribe = null;
    }

    function armLiveKickListener() {
      if (runtimeState.kickUnsubscribe || !examId) return;
      if (teacherMaster.active && teacherMaster.mode === "silent") return;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview && !isTeacherStudentSim) return; } catch (e) {}
      if (typeof firebase === "undefined" || !firebase.apps.length) return;
      captureActiveStudentIdentity();
      var sKey = runtimeState.activeStudentKey;
      if (!sKey) return;
      try {
        var fdb = firebase.firestore();
        runtimeState.kickUnsubscribe = fdb.collection(cols.submissions).doc(examId + "__" + sKey).onSnapshot(function (snap) {
          if (!snap.exists) return;
          var d = snap.data() || {};
          if (d.kickedByTeacher === true) {
            var reactMs = Number(d.reactivatedAtMs) || 0;
            var kickMs = Number(d.kickedAtMs) || 0;
            if (!reactMs || reactMs < kickMs) {
              enforceTeacherKickLock(d);
            }
          }
        }, function () {});
      } catch (e) {}
    }
    window.addEventListener("beforeunload", function () {
      try { if (isExamActiveNow()) { flushCurrentDomChoiceBeforeExpiry(); syncLiveAnswersSnapshotToCloud(true); } } catch (e) {}
      detachLiveKickListener();
    });
    window.addEventListener("pagehide", function () {
      try { if (isExamActiveNow()) { flushCurrentDomChoiceBeforeExpiry(); syncLiveAnswersSnapshotToCloud(true); } } catch (e) {}
    });
    document.addEventListener("visibilitychange", function () {
      try { if (document.hidden && isExamActiveNow()) { flushCurrentDomChoiceBeforeExpiry(); syncLiveAnswersSnapshotToCloud(true); } } catch (e) {}
    });

    function flushCurrentDomChoiceBeforeExpiry() {
      if (!isExamActiveNow()) return;
      var cur = getCurrentQuestionObjectAndIdx();
      if (!cur.q) return;
      var picked = detectSelectedOptionInDom(cur.q);
      if (picked) {
        if (picked.isEssay) {
          commitChoiceForQuestion(cur.q, -1, "", picked.essayText, cur.idx);
        } else {
          commitChoiceForQuestion(cur.q, picked.optIndex, picked.optText, null, cur.idx);
        }
      }
    }

    function restoreDroppedLiveAnswersIntoState(isOnFinish) {
      try {
        if (typeof state === "undefined" || !state || typeof state !== "object") return;
        var lp = runtimeState.livePickedAnswers || {};
        var arrays = getAllQuestionArraysOnPage();
        var primaryArr = arrays.length ? arrays[0].arr : [];
        var qBySid = {};
        primaryArr.forEach(function (q) { if (q && q.id !== undefined) qBySid[String(q.id)] = q; });

        // V48: إذا كان state.answers مصفوفة كائنات (مثل exam10.html) لا نكتب فيها أبداً بالمفتاح state.answers[id]!
        // وعند الإنهاء فقط (finishExam) نُدرج آخر إجابة اختارها الطالب قبل انتهاء الوقت ككائن إجابة سليم 100% لو لم تكن موجودة بالفعل.
        if (Array.isArray(state.answers)) {
          if (isOnFinish !== true) return;
          var presentSet = {};
          state.answers.forEach(function (el) {
            if (el && typeof el === "object" && el.id !== undefined) presentSet[String(el.id)] = true;
          });
          Object.keys(lp).forEach(function (sid) {
            if (presentSet[sid]) return;
            var rec = lp[sid];
            var q = qBySid[sid];
            if (!rec || !q) return;
            var corrT = getCorrectAnswerTextFromQ(q);
            var maxS = Number(q.maxScore) || 1;
            if (rec.isEssay && extractSafeAnswerTextCfg(rec.essayText)) {
              var essTxt = extractSafeAnswerTextCfg(rec.essayText);
              var grE = gradeFlexibleEssay(essTxt, q);
              state.answers.push({
                id: q.id, type: "essay", lesson: q.lesson, text: getQText(q),
                userAnswer: essTxt, correctAnswer: corrT, maxScore: maxS,
                earned: grE.score, matchedKeywords: grE.matchedGroups || [],
                isCorrect: grE.isCorrect, timedOut: false
              });
              presentSet[sid] = true;
            } else if (!rec.isEssay) {
              var optsQ = (q.options || q.opts || q.choices) || [];
              var chTxt = extractSafeAnswerTextCfg(rec.optText) || ((typeof rec.optIndex === "number" && optsQ[rec.optIndex] !== undefined) ? getOptionTextCfg(optsQ[rec.optIndex]) : "");
              if (!chTxt) return;
              var pickedObj = (typeof rec.optIndex === "number" && optsQ[rec.optIndex] && typeof optsQ[rec.optIndex] === "object") ? optsQ[rec.optIndex] : null;
              var isOkP = pickedObj && typeof pickedObj.isCorrect === "boolean"
                ? pickedObj.isCorrect
                : (corrT ? answersMatchChemCfg(chTxt, corrT) : false);
              state.answers.push({
                id: q.id, type: "mcq", lesson: q.lesson, text: getQText(q),
                userAnswer: chTxt, correctAnswer: corrT, maxScore: maxS,
                isCorrect: !!isOkP, timedOut: false
              });
              presentSet[sid] = true;
            }
          });
          return;
        }

        if (!state.answers || typeof state.answers !== "object") state.answers = {};
        var idTypeMap = {};
        primaryArr.forEach(function (q) { if (q && q.id !== undefined) idTypeMap[String(q.id)] = q.id; });
        Object.keys(lp).forEach(function (sid) {
          var rec = lp[sid];
          if (!rec) return;
          var keyId = (idTypeMap[sid] !== undefined) ? idTypeMap[sid] : (rec.qId !== undefined ? rec.qId : sid);
          var existing = state.answers[keyId];
          if (existing === undefined || existing === null || existing === "") {
            state.answers[keyId] = rec.isEssay ? rec.essayText : rec.optIndex;
          }
        });
      } catch (e) {}
    }

    function armInstantAnswerCaptureAndFinishGuard() {
      var es = document.getElementById("examScreen");
      if (es && !es.__fzInstantPickWired) {
        es.__fzInstantPickWired = true;
        es.addEventListener("click", function (ev) {
          if (!isExamActiveNow()) return;
          var t = ev.target;
          if (!t || !t.closest) return;
          if (t.closest(".nav-bar, .nav-btns, .exam-nav, .fz-comfort-bar, .exam-topbar")) {
            flushCurrentDomChoiceBeforeExpiry();
            if (t.closest("#nextBtn, .next-btn, button[id*='next' i]")) {
              var curBeforeNext = getCurrentQuestionObjectAndIdx();
              if (curBeforeNext && curBeforeNext.q && curBeforeNext.q.id !== undefined) {
                runtimeState.passedNextQuestionIds[String(curBeforeNext.q.id)] = true;
              }
            }
            snapshotLocalExamStateAnswersCfg();
            syncLiveAnswersSnapshotToCloud(true);
            setTimeout(snapshotLocalExamStateAnswersCfg, 80);
            setTimeout(restoreDroppedLiveAnswersIntoState, 90);
            return;
          }
          var optSelStr = ".option-item, .opt-btn, .option-btn, .option, .opt, .opt-card, .choice-btn, .choice, .answer-btn, label.opt-label, #optionsContainer button, #optionsList button, #optionsBox button, .options-grid button, .options button, #optionsContainer > div, #optionsList > div, #optionsBox > div, .options-grid > div";
          var optEl = t.closest(optSelStr);
          if (optEl && !(optEl.closest && optEl.closest(".nav-bar, .nav-btns, .exam-nav, .fz-comfort-bar, .exam-topbar, #qMapGrid"))) {
            runtimeState.currentScreenClickedAnyOpt = true;
            var cur = getCurrentQuestionObjectAndIdx();
            if (cur.q) {
              var sidClick = String(cur.q.id);
              if (runtimeState.timedOutQIds && runtimeState.timedOutQIds[sidClick]) delete runtimeState.timedOutQIds[sidClick];
              if (runtimeState.timedOutQSnapshots && runtimeState.timedOutQSnapshots[sidClick]) delete runtimeState.timedOutQSnapshots[sidClick];
              var allOpts = Array.prototype.slice.call(es.querySelectorAll(optSelStr)).filter(function (el) {
                return el && el.offsetParent !== null && !(el.closest && el.closest(".nav-bar, .nav-btns, .exam-nav, .fz-comfort-bar, .exam-topbar, #qMapGrid"));
              });
              var attrIdx = optEl.getAttribute("data-idx") || optEl.getAttribute("data-index") || optEl.getAttribute("data-option") || optEl.getAttribute("data-opt");
              var oi = (attrIdx !== null && attrIdx !== "" && !isNaN(parseInt(attrIdx, 10))) ? parseInt(attrIdx, 10) : allOpts.indexOf(optEl);
              if (oi >= 0) {
                var cleanDomOptTxt = extractCleanOptionTextFromEl(optEl);
                var matchedOpt = matchClickedOptionAgainstQ(cur.q, oi, cleanDomOptTxt);
                commitChoiceForQuestion(cur.q, matchedOpt.optIndex, matchedOpt.optText, null, cur.idx);
              } else {
                setTimeout(flushCurrentDomChoiceBeforeExpiry, 30);
              }
            }
          }
        }, true);

        es.addEventListener("change", function () {
          if (!isExamActiveNow()) return;
          setTimeout(flushCurrentDomChoiceBeforeExpiry, 20);
        }, true);

        es.addEventListener("input", function (ev) {
          if (!isExamActiveNow()) return;
          var t = ev.target;
          if (t && (t.tagName === "TEXTAREA" || t.tagName === "INPUT")) {
            if (String(t.value || "").trim()) runtimeState.currentScreenClickedAnyOpt = true;
            var cur = getCurrentQuestionObjectAndIdx();
            if (cur.q && String(t.value || "").trim()) {
              commitChoiceForQuestion(cur.q, -1, "", String(t.value || "").trim(), cur.idx);
            }
          }
        }, true);
      }

      function tryWrapFinishExam() {
        try {
          if (typeof window.finishExam === "function" && !window.finishExam.__fzV32Wrapped) {
            var origFinish = window.finishExam;
            var wrappedFinish = function () {
              try {
                flushCurrentDomChoiceBeforeExpiry();
                snapshotLocalExamStateAnswersCfg();
                mergeNativeStateAnswersIntoLiveMapCfg();
                if (runtimeState.liveAnswersSyncTimer) {
                  clearTimeout(runtimeState.liveAnswersSyncTimer);
                  runtimeState.liveAnswersSyncTimer = null;
                }
                var finReasonArg = (arguments && arguments[0]) ? String(arguments[0]) : "";
                var isFinArgTimeout = /انته[ىا]\s*الوقت|انتهاء\s*الوقت|انتهى\s*وقت/i.test(finReasonArg);
                var lastQOnFin = getCurrentQuestionObjectAndIdx();
                if (isFinArgTimeout && lastQOnFin && lastQOnFin.q && !runtimeState.currentScreenClickedAnyOpt && !hasStudentAnsweredQuestion(lastQOnFin.q)) {
                  recordSpecificUnansweredTimedOutQ(lastQOnFin.q, lastQOnFin.idx);
                }
                restoreDroppedLiveAnswersIntoState(true);
                runtimeState.examFinishedFlag = true;
              } catch (eF) {}
              return origFinish.apply(this, arguments);
            };
            wrappedFinish.__fzV32Wrapped = true;
            window.finishExam = wrappedFinish;
          }
        } catch (e) {}
      }
      tryWrapFinishExam();
      setTimeout(tryWrapFinishExam, 600);
      setTimeout(tryWrapFinishExam, 1800);
    }

    function isEmptyStudentAnswerCfg(txt) {
      var s = extractSafeAnswerTextCfg(txt);
      return !s || /^(?:—+|-+|–+)$/.test(s) || /^(لم يُجب|لم يجب|لم يجاوب|لم يجيب|لم يحل|لم يُحل|لم تتم الإجابة|غير مجاب|بدون إجابة|لا توجد إجابة|تخطي|تجاوز|null|undefined|⏱️|انتهى)/i.test(s);
    }

    function getCorrectAnswerTextFromQ(q) {
      if (!q) return "";
      if (q.type === "essay") return extractSafeAnswerTextCfg(q.modelAnswer || q.correctAnswer || "");
      var opts = q.options || q.opts || q.choices || [];
      if (Array.isArray(opts)) {
        for (var i = 0; i < opts.length; i++) {
          if (opts[i] && typeof opts[i] === "object" && opts[i].isCorrect === true) {
            var ot = getOptionTextCfg(opts[i]);
            if (ot) return ot;
          }
        }
      }
      var cIdx = Number(q.correct !== undefined ? q.correct : (q.ans !== undefined ? q.ans : -1));
      if (cIdx >= 0 && opts[cIdx] !== undefined) {
        var ct = getOptionTextCfg(opts[cIdx]);
        if (ct) return ct;
      }
      return extractSafeAnswerTextCfg(q.correctAnswer || "");
    }

    function reconcileLivePickedAnswersOnResult() {
      if (window.__fzLiveAnsReconciled) return;
      if (teacherMaster.active && teacherMaster.mode === "silent") return;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview && !isTeacherStudentSim) return; } catch (e) {}
      captureActiveStudentIdentity();
      var sKey = runtimeState.activeStudentKey;
      if (!sKey || !examId || typeof firebase === "undefined" || !firebase.apps.length) return;

      window.__fzLiveAnsReconciled = true;
      var lp = runtimeState.livePickedAnswers || {};
      var meta = collectAllQuestionMetaMapCfg();
      var primaryArr = meta.primaryArr;
      var qById = meta.qById;
      var qOrderById = meta.qOrderById;
      var snapMap = meta.snapMap;

      var fdb = firebase.firestore();
      var docRef = fdb.collection(cols.submissions).doc(examId + "__" + sKey);
      var retryDelays = [950, 2300, 4400, 6800];

      function attemptReconcile(attemptIdx) {
        docRef.get().then(function (doc) {
          if (!doc.exists) {
            if (attemptIdx + 1 < retryDelays.length) {
              setTimeout(function () { attemptReconcile(attemptIdx + 1); }, retryDelays[attemptIdx + 1] - retryDelays[attemptIdx]);
            }
            return;
          }
          var d = doc.data() || {};
          if (d.status !== "completed") {
            if (attemptIdx + 1 < retryDelays.length) {
              setTimeout(function () { attemptReconcile(attemptIdx + 1); }, retryDelays[attemptIdx + 1] - retryDelays[attemptIdx]);
              return;
            }
            // V43: إنقاذ فوري للتسليم العالق! شاشة النتيجة ظهرت للطالب بالفعل لكن السجل بقي in_progress في السحابة
            try {
              var domRes = extractStudentResultSummaryFromDom();
              var rescueRev = [];
              var rescueWrong = [];
              var rescueTo = [];
              var rescueScore = 0;
              var rescueTotal = 0;
              var poolRescue = primaryArr.length ? primaryArr : [];
              if (poolRescue.length) {
                poolRescue.forEach(function (q, qi) {
                  if (!q || q.id === undefined) return;
                  var sidR = String(q.id);
                  var recR = lp[sidR];
                  if (!recR && d.liveAnswersMap && d.liveAnswersMap[sidR]) recR = d.liveAnswersMap[sidR];
                  var maxSR = Number(q.maxScore) || 1;
                  rescueTotal += maxSR;
                  var corrTxtR = getCorrectAnswerTextFromQ(q);
                  if (!recR) {
                    rescueRev.push({
                      id: q.id, qNum: qi + 1, type: q.type === "essay" ? "essay" : "mcq",
                      lessonName: q.lessonName || "", text: getQText(q),
                      userAnswer: "⏱️ انتهى الوقت بدون اختيار", correctAnswer: corrTxtR,
                      isCorrect: false, timedOut: true, unanswered: true, maxScore: maxSR
                    });
                    rescueWrong.push(q.id);
                    rescueTo.push(q.id);
                  } else if (recR.isEssay && recR.essayText) {
                    var grR = gradeFlexibleEssay(recR.essayText, q);
                    rescueScore += grR.score;
                    if (!grR.isCorrect) rescueWrong.push(q.id);
                    rescueRev.push({
                      id: q.id, qNum: qi + 1, type: "essay",
                      lessonName: q.lessonName || "", text: getQText(q),
                      userAnswer: recR.essayText, correctAnswer: corrTxtR,
                      score: grR.score, maxScore: grR.maxScore, isCorrect: grR.isCorrect,
                      timedOut: false, unanswered: false
                    });
                  } else {
                    var optsR = (q.options || q.opts || q.choices) || [];
                    var chosenR = extractSafeAnswerTextCfg(recR.optText) || ((typeof recR.optIndex === "number" && optsR[recR.optIndex] !== undefined) ? getOptionTextCfg(optsR[recR.optIndex]) : "");
                    var cIdxR = Number(q.correct !== undefined ? q.correct : (q.ans !== undefined ? q.ans : -1));
                    var okR = corrTxtR
                      ? answersMatchChemCfg(chosenR, corrTxtR)
                      : (cIdxR >= 0 && recR.optIndex === cIdxR);
                    if (okR) rescueScore += maxSR;
                    else rescueWrong.push(q.id);
                    rescueRev.push({
                      id: q.id, qNum: qi + 1, type: "mcq",
                      lessonName: q.lessonName || "", text: getQText(q),
                      userAnswer: chosenR || "إجابة مسجلة", correctAnswer: corrTxtR,
                      isCorrect: okR, timedOut: false, unanswered: false, maxScore: maxSR
                    });
                  }
                });
              }
              var finalScR = (domRes && typeof domRes.score === "number" && !isNaN(domRes.score)) ? domRes.score : Math.round(rescueScore * 2) / 2;
              var finalTotR = (domRes && typeof domRes.total === "number" && domRes.total > 0) ? domRes.total : (rescueTotal || Number(d.total) || 30);
              var finalPctR = (domRes && typeof domRes.pct === "number" && !isNaN(domRes.pct)) ? domRes.pct : (finalTotR > 0 ? Math.round((finalScR / finalTotR) * 100) : 0);
              var histR = Array.isArray(d.attemptsHistory) ? d.attemptsHistory.slice() : [];
              var nowDateStr = new Date().toLocaleString("ar-EG", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
              histR.push({
                attemptNumber: histR.length + 1,
                score: finalScR,
                total: finalTotR,
                percentage: finalPctR,
                grade: finalPctR >= 90 ? "ممتاز" : (finalPctR >= 80 ? "جيد جداً" : (finalPctR >= 65 ? "جيد" : (finalPctR >= 50 ? "مقبول" : "يحتاج مراجعة"))),
                timeSpent: d.timeSpent || "—",
                reason: "إتمام الاختبار (تثبيت تلقائي آمن)",
                dateStr: nowDateStr,
                finishedAtMs: Date.now()
              });
              var rescuePayload = {
                __fzInternalSync: true,
                status: "completed",
                score: finalScR,
                total: finalTotR,
                percentage: finalPctR,
                grade: histR[histR.length - 1].grade,
                attemptsUsed: histR.length,
                attemptsHistory: histR,
                dateStr: nowDateStr,
                finishedAtMs: Date.now(),
                reason: "إتمام الاختبار",
                endedByTimeout: rescueTo.length > 0,
                timedOutQIds: rescueTo,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
              };
              if (rescueRev.length) {
                rescuePayload.reviewItems = rescueRev;
                rescuePayload.wrongQuestionIds = rescueWrong;
                rescuePayload.answeredCount = rescueRev.filter(function (x) { return !x.timedOut; }).length;
              }
              var rescueKeyLocal = "fz_pending_rescue_v43_" + examId + "__" + sKey;
              docRef.set(rescuePayload, { merge: true }).then(function () {
                try { localStorage.removeItem(rescueKeyLocal); } catch (eRm) {}
              }).catch(function () {
                try {
                  var copyStore = sanitizeFirestorePayloadCfg(rescuePayload, 0);
                  delete copyStore.updatedAt;
                  localStorage.setItem(rescueKeyLocal, JSON.stringify({ docId: examId + "__" + sKey, payload: copyStore, ts: Date.now() }));
                } catch (eSt) {}
              });
            } catch (eRescue) {}
            return;
          }

          var rawReasonDoc = String(d.reason || "");
          var isReasonTimeoutDoc = /انته[ىا]\s*الوقت|انتهاء\s*الوقت|انتهى\s*وقت/i.test(rawReasonDoc + " " + String(d.timeSpent || ""));
          var isNormalCompletionDoc = !isReasonTimeoutDoc && /إتمام|اكتمال|تسليم\s*يدوي|أنهى/i.test(rawReasonDoc);
          var revRaw0 = Array.isArray(d.reviewItems) ? d.reviewItems.slice() : [];
          // V46: تنظيف أي عناصر وهمية بلا نص سؤال وبلا إجابة صحيحة أو متسربة من حالة الحل
          var rev = revRaw0.filter(function (it) {
            if (!it || typeof it !== "object") return false;
            var txtClean = String(it.text || "").trim();
            var corrClean = String(it.correctAnswer || "").trim();
            var uClean = String(it.userAnswer || "").trim();
            var isGhostEmpty = (!txtClean && (!corrClean || corrClean === "—")) && (it.timedOut === true || it.unanswered === true || isEmptyStudentAnswerCfg(uClean));
            if (isGhostEmpty) return false;
            if (isNormalCompletionDoc && /انتهى الوقت قبل الوصول للسؤال/.test(uClean)) return false;
            return true;
          });
          var patched = (rev.length !== revRaw0.length) || (Array.isArray(d.liveReviewItems) && d.liveReviewItems.length > 0);
          var origScoreDoc = Number(d.score) || 0;
          var origTotalDoc = Number(d.total) || 0;
          var unans = isNormalCompletionDoc ? { ids: [], set: {} } : collectFinalUnansweredTimedOutIds(rev);
          var cleanToIds = unans.ids;
          var cleanToSet = unans.set;
          var recoveredLiveAnswer = false;

          if (!rev.length) {
            if (!cleanToIds.length) return;
            var curWrongArr = Array.isArray(d.wrongQuestionIds) ? d.wrongQuestionIds.slice() : [];
            var curWrongSet = {};
            curWrongArr.forEach(function (id) { curWrongSet[String(id)] = true; });
            var curToArr = Array.isArray(d.timedOutQIds) ? d.timedOutQIds.slice() : [];
            var curToSet = {};
            curToArr.forEach(function (id) { curToSet[String(id)] = true; });
            var addedAnyLegacy = false;
            cleanToIds.forEach(function (sid) {
              var qMeta = qById[sid];
              var realId = (qMeta && qMeta.id !== undefined) ? qMeta.id : sid;
              if (!curWrongSet[sid]) { curWrongArr.push(realId); curWrongSet[sid] = true; addedAnyLegacy = true; }
              if (!curToSet[sid]) { curToArr.push(realId); curToSet[sid] = true; addedAnyLegacy = true; }
            });
            if (addedAnyLegacy || d.endedByTimeout !== true) {
              docRef.set({
                __fzInternalSync: true,
                wrongQuestionIds: curWrongArr,
                timedOutQIds: curToArr,
                endedByTimeout: true,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
              }, { merge: true }).catch(function () {});
            }
            return;
          }

          var revEarnedNow = 0;
          var revMatchPrimary = 0;
          var existingMap = {};
          rev.forEach(function (it) {
            if (!it || it.id === undefined) return;
            var s0 = String(it.id);
            existingMap[s0] = it;
            if (qById[s0]) revMatchPrimary++;
            var mx0 = Number(it.maxScore) || 1;
            revEarnedNow += (it.type === "essay") ? (Number(it.score) || 0) : (it.isCorrect ? mx0 : 0);
          });
          var revIsMistakesOnly = (origScoreDoc > 0 && revEarnedNow === 0 && rev.length < (origTotalDoc || primaryArr.length || 999));

          var primaryFitsExamTotal = primaryArr.length > 0 && (!origTotalDoc || primaryArr.length <= origTotalDoc + 2);
          var missingInRev = primaryArr.length - revMatchPrimary;
          var expectedWrongBudgetCfg = origTotalDoc > 0 ? Math.ceil(Math.max(0, origTotalDoc - origScoreDoc)) : primaryArr.length;
          var canSafelyCompleteMissing = !revIsMistakesOnly && primaryFitsExamTotal && missingInRev > 0 && (
            (revMatchPrimary > 0 && (origScoreDoc === 0 || Math.abs(revEarnedNow - origScoreDoc) <= 1) && missingInRev <= expectedWrongBudgetCfg + 1)
          );

          if (canSafelyCompleteMissing) {
            var rebuiltRev = [];
            primaryArr.forEach(function (q, idx) {
              if (!q || q.id === undefined) return;
              var sid = String(q.id);
              var exIt = existingMap[sid];
              if (exIt) {
                if (!exIt.qNum) { exIt.qNum = idx + 1; patched = true; }
                if (!exIt.correctAnswer) {
                  var ct = getCorrectAnswerTextFromQ(q);
                  if (ct) { exIt.correctAnswer = ct; patched = true; }
                }
                rebuiltRev.push(exIt);
                delete existingMap[sid];
              } else {
                var recM = lp[sid];
                var corrTxtM = getCorrectAnswerTextFromQ(q);
                var isEssM = (q.type === "essay");
                var itemNew = {
                  id: q.id,
                  qNum: idx + 1,
                  type: isEssM ? "essay" : "mcq",
                  lessonName: q.lessonName || "",
                  text: getQText(q),
                  userAnswer: "⏱️ انتهى الوقت بدون اختيار",
                  correctAnswer: corrTxtM,
                  isCorrect: false,
                  timedOut: true,
                  unanswered: true,
                  maxScore: Number(q.maxScore) || 1
                };
                if (recM) {
                  if (recM.isEssay && recM.essayText) {
                    var grM = gradeFlexibleEssay(recM.essayText, q);
                    itemNew.userAnswer = recM.essayText;
                    itemNew.score = grM.score;
                    itemNew.maxScore = grM.maxScore;
                    itemNew.isCorrect = grM.isCorrect;
                    itemNew.timedOut = false;
                    itemNew.unanswered = false;
                    recoveredLiveAnswer = true;
                  } else if (!recM.isEssay && typeof recM.optIndex === "number" && recM.optIndex >= 0) {
                    var optsM = (q.options || q.opts || q.choices) || [];
                    var chosenM = extractSafeAnswerTextCfg(recM.optText) || ((optsM[recM.optIndex] !== undefined) ? getOptionTextCfg(optsM[recM.optIndex]) : "");
                    if (chosenM) {
                      var cIdxM = Number(q.correct !== undefined ? q.correct : (q.ans !== undefined ? q.ans : -1));
                      itemNew.userAnswer = chosenM;
                      itemNew.isCorrect = corrTxtM
                        ? (normAr(stripOptionPrefixCfg(chosenM)) === normAr(stripOptionPrefixCfg(corrTxtM)))
                        : (cIdxM >= 0 && recM.optIndex === cIdxM);
                      itemNew.timedOut = false;
                      itemNew.unanswered = false;
                      recoveredLiveAnswer = true;
                    }
                  }
                }
                rebuiltRev.push(itemNew);
                patched = true;
              }
            });
            Object.keys(existingMap).forEach(function (kRem) { rebuiltRev.push(existingMap[kRem]); });
            if (rebuiltRev.length) rev = rebuiltRev;
          }

          var revByIdNow = {};
          rev.forEach(function (it) { if (it && it.id !== undefined) revByIdNow[String(it.id)] = it; });
          var revAlreadyFullRec = origTotalDoc > 0 && rev.length >= origTotalDoc;
          if (!revAlreadyFullRec && !isNormalCompletionDoc) cleanToIds.forEach(function (sid) {
            if (revByIdNow[sid]) return;
            var qMeta = qById[sid] || snapMap[sid];
            if (!qMeta) return;
            var qTxtChk = getQText(qMeta) || String(qMeta.text || "");
            var corrM = getCorrectAnswerTextFromQ(qMeta);
            if (!String(qTxtChk).trim() || !String(corrM).trim()) return;
            var injectedItem = {
              id: qMeta.id !== undefined ? qMeta.id : sid,
              qNum: qOrderById[sid] || Number(qMeta.qNum) || (rev.length + 1),
              type: (qMeta.type === "essay") ? "essay" : "mcq",
              lessonName: qMeta.lessonName || "",
              text: getQText(qMeta) || String(qMeta.text || ""),
              userAnswer: "⏱️ انتهى الوقت بدون اختيار",
              correctAnswer: corrM,
              isCorrect: false,
              timedOut: true,
              unanswered: true,
              maxScore: Number(qMeta.maxScore) || 1
            };
            rev.push(injectedItem);
            revByIdNow[sid] = injectedItem;
            patched = true;
          });
          if (patched && rev.length > 1) {
            rev.sort(function (a, b) { return (Number(a.qNum) || 9999) - (Number(b.qNum) || 9999); });
          }

          rev.forEach(function (it, idx) {
            if (!it) return;
            var sid = String(it.id);
            if (!it.qNum) { it.qNum = qOrderById[sid] || (idx + 1); }
            var rec = lp[sid];
            if (!rec) return;
            if (!isEmptyStudentAnswerCfg(it.userAnswer)) return;
            var q = qById[sid] || null;
            if (rec.isEssay && rec.essayText) {
              it.userAnswer = rec.essayText;
              it.timedOut = false;
              it.unanswered = false;
              if (q) {
                var gr = gradeFlexibleEssay(rec.essayText, q);
                it.score = gr.score;
                it.maxScore = gr.maxScore;
                it.isCorrect = gr.isCorrect;
              }
              patched = true;
              recoveredLiveAnswer = true;
            } else if (!rec.isEssay && typeof rec.optIndex === "number" && rec.optIndex >= 0) {
              var opts = (q && (q.options || q.opts || q.choices)) || [];
              var chosenTxt = extractSafeAnswerTextCfg(rec.optText) || ((opts[rec.optIndex] !== undefined) ? getOptionTextCfg(opts[rec.optIndex]) : "");
              if (!chosenTxt) return;
              it.userAnswer = chosenTxt;
              it.timedOut = false;
              it.unanswered = false;
              var corrTxt = getCorrectAnswerTextFromQ(q) || String(it.correctAnswer || "");
              if (corrTxt) {
                it.isCorrect = (normAr(stripOptionPrefixCfg(chosenTxt)) === normAr(stripOptionPrefixCfg(corrTxt)));
              } else if (q) {
                var corrIdx = Number(q.correct !== undefined ? q.correct : (q.ans !== undefined ? q.ans : -1));
                it.isCorrect = (corrIdx >= 0 && rec.optIndex === corrIdx);
              }
              patched = true;
              recoveredLiveAnswer = true;
            }
          });

          var isReasonTimeout = /انته[ىا]\s*الوقت|انتهاء\s*الوقت|انتهى\s*وقت/i.test(String(d.reason || "") + " " + String(d.timeSpent || ""));
          var anyTimedOutFound = false;
          rev.forEach(function (it) {
            if (!it) return;
            var isEmptyAns = isEmptyStudentAnswerCfg(it.userAnswer);
            // V42 القاعدة الذهبية: إجابة الطالب غير الفارغة تُنظَّف من وسم timedOut فوراً، ولا يُوسم بالوقت إلا السؤال الفارغ فعلاً
            if (!isEmptyAns) {
              if (it.timedOut === true || it.unanswered === true) {
                it.timedOut = false;
                it.unanswered = false;
                patched = true;
              }
            } else if (!it.isCorrect) {
              if (it.timedOut !== true || it.unanswered !== true || it.userAnswer !== "⏱️ انتهى الوقت بدون اختيار") {
                it.timedOut = true;
                it.unanswered = true;
                it.userAnswer = "⏱️ انتهى الوقت بدون اختيار";
                patched = true;
              }
              anyTimedOutFound = true;
            }
          });
          var curCloudToLen = Array.isArray(d.timedOutQIds) ? d.timedOutQIds.length : 0;
          var trueEmptyToLen = rev.filter(function (x) { return x && !x.isCorrect && isEmptyStudentAnswerCfg(x.userAnswer); }).length;
          if (curCloudToLen !== trueEmptyToLen) patched = true;
          if (anyTimedOutFound && d.endedByTimeout !== true) patched = true;

          if (!patched) return;

          var newWrong = [];
          var wrongSeen = {};
          var newScore = 0, newTotal = 0;
          rev.forEach(function (it) {
            var mx = Number(it.maxScore) || 1;
            var sc = (it.type === "essay") ? (Number(it.score) || 0) : (it.isCorrect ? mx : 0);
            newTotal += mx;
            newScore += sc;
            if (sc < mx) {
              var wk = String(it.id);
              if (!wrongSeen[wk]) { wrongSeen[wk] = true; newWrong.push(it.id); }
            }
          });
          cleanToIds.forEach(function (sid) {
            if (!wrongSeen[sid]) {
              var qm = qById[sid];
              newWrong.push((qm && qm.id !== undefined) ? qm.id : sid);
              wrongSeen[sid] = true;
            }
          });

          if (revIsMistakesOnly) {
            newScore = origScoreDoc;
            newTotal = origTotalDoc || newTotal;
          } else {
            newScore = Math.round(newScore * 2) / 2;
            if (origScoreDoc > newScore) {
              newScore = origScoreDoc;
              if (origTotalDoc > newTotal) newTotal = origTotalDoc;
            }
          }
          var newPct = newTotal > 0 ? Math.round((newScore / newTotal) * 100) : 0;
          var hist = Array.isArray(d.attemptsHistory) ? d.attemptsHistory.slice() : [];
          if (hist.length) {
            var lastH = hist[hist.length - 1];
            lastH.score = newScore;
            lastH.total = newTotal;
            lastH.percentage = newPct;
          }
          var finalTimedOutIds = isNormalCompletionDoc
            ? []
            : rev.filter(function (x) { return x && !x.isCorrect && (x.timedOut === true || x.unanswered === true) && String(x.text || "").trim(); }).map(function (x) { return x.id; });
          var updatePayload = {
            __fzInternalSync: true,
            score: newScore,
            total: newTotal,
            percentage: newPct,
            reviewItems: rev,
            liveReviewItems: [],
            wrongQuestionIds: newWrong,
            attemptsHistory: hist,
            endedByTimeout: isNormalCompletionDoc ? false : !!(anyTimedOutFound || isReasonTimeout || finalTimedOutIds.length > 0),
            timedOutQIds: finalTimedOutIds,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          };
          if (primaryArr.length) {
            updatePayload.shownQuestionIds = primaryArr.map(function (q) { return q && q.id !== undefined ? q.id : null; }).filter(function (x) { return x !== null; });
          }
          docRef.set(updatePayload, { merge: true }).catch(function () {});

          var scEl = document.querySelector("#finalScore, #scoreDisplay, #resScore, .score-big");
          if (scEl && /\d+\s*\/\s*\d+/.test(scEl.textContent || "")) {
            scEl.textContent = newScore + " / " + newTotal;
          }
          var pctEl = document.querySelector("#finalPct, #pctDisplay, #resPct, .pct-big");
          if (pctEl && /%/.test(pctEl.textContent || "")) {
            pctEl.textContent = newPct + "%";
          }
          if (recoveredLiveAnswer) {
            showSoftWarningToast("✅ تم احتساب وتثبيت آخر إجابة اخترتها قبل انتهاء الوقت تلقائياً!", 4200);
          }
        }).catch(function () {});
      }

      setTimeout(function () { attemptReconcile(0); }, retryDelays[0]);
    }

    function hasExhaustedCompletedAttempt(subDoc, catalogDoc) {
      if (!subDoc || typeof subDoc !== "object") return false;
      if (teacherMaster.active || isTeacherStudentSim) return false;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return false; } catch (e) {}
      if (subDoc.status !== "completed") return false;
      var histLen = Array.isArray(subDoc.attemptsHistory) ? subDoc.attemptsHistory.length : 0;
      var used = Math.max(Number(subDoc.attemptsUsed) || 0, histLen, 1);
      var catMax = Number(catalogDoc && catalogDoc.defaultMaxAttempts) || 1;
      var rowMax = Number(subDoc.maxAttempts) || 0;
      var effMax = Math.max(catMax, rowMax, 1);
      return used >= effMax;
    }

    function showSavedCompletedResultScreen(subDoc) {
      if (!subDoc || typeof subDoc !== "object") return;
      runtimeState.savedCloudResultDoc = subDoc;
      if (subDoc.studentKey) runtimeState.activeStudentKey = normCodeKey(subDoc.studentKey);
      if (subDoc.studentName) runtimeState.activeStudentName = String(subDoc.studentName).trim();

      ["startScreen", "examScreen", "closedScreen", "closedBanner", "examClosedBox"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) { el.classList.add("hidden"); el.style.display = "none"; }
      });

      var resScr = document.getElementById("resultScreen");
      if (!resScr) return;
      resScr.classList.remove("hidden");
      resScr.style.display = "";

      Array.prototype.slice.call(resScr.children).forEach(function (ch) {
        if (!ch || ch.id === "fzSavedCloudResultCard" || ch.id === "fzTierMessageCard" || ch.id === "fzCustomCertBox" || ch.id === "fzSafeExitBar" || ch.id === "fzBackToPortalWrap" || ch.id === "fzAutoSavedNotice") return;
        ch.style.display = "none";
      });

      var score = Number(subDoc.score);
      var total = Number(subDoc.total);
      if (isNaN(score)) score = 0;
      if (isNaN(total) || total <= 0) total = 1;
      var pct = (subDoc.percentage !== undefined && subDoc.percentage !== null && !isNaN(Number(subDoc.percentage)))
        ? Math.round(Number(subDoc.percentage))
        : Math.round((score / total) * 100);

      var scHidden = document.querySelector("#finalScore, #scoreDisplay, #resScore");
      if (scHidden) scHidden.textContent = score + " / " + total;
      var nmHidden = document.querySelector("#resStudentName, #certStudentName");
      if (nmHidden) nmHidden.textContent = subDoc.studentName || "";

      var gradeBadge = pct >= 90 ? "🏆 ممتاز — بطل متفوق!"
        : (pct >= 80 ? "🌟 جيد جداً — أحسنت!"
        : (pct >= 65 ? "👍 جيد — استمر في التقدم!"
        : (pct >= 50 ? "📘 مقبول — تحتاج مراجعة بسيطة" : "💪 يحتاج مراجعة وإعادة مذاكرة")));

      var histLen = Array.isArray(subDoc.attemptsHistory) ? subDoc.attemptsHistory.length : 0;
      var used = Math.max(Number(subDoc.attemptsUsed) || 0, histLen, 1);
      var effMax = Math.max(Number(subDoc.maxAttempts) || 0, Number(runtimeState.catalogDoc && runtimeState.catalogDoc.defaultMaxAttempts) || 1, 1);
      var examTitleNow = (runtimeState.catalogDoc && runtimeState.catalogDoc.examTitle) || subDoc.examTitle || examMeta.examTitle || document.title || "الاختبار";

      var finishedTimeStr = "";
      try {
        var tsMs = Number(subDoc.finishedAtMs) || (subDoc.updatedAt && typeof subDoc.updatedAt.toMillis === "function" ? subDoc.updatedAt.toMillis() : 0);
        if (tsMs > 0) finishedTimeStr = new Date(tsMs).toLocaleString("ar-EG", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
      } catch (eT) {}

      var showReview = !!(runtimeState.catalogDoc && runtimeState.catalogDoc.showReviewToStudents === true);
      var revItems = Array.isArray(subDoc.reviewItems) ? subDoc.reviewItems : [];
      var revHtml = "";
      if (showReview && revItems.length) {
        revHtml =
          '<div style="text-align:right;font-weight:900;color:#0f766e;font-size:0.92rem;margin-top:14px;">📝 مراجعة إجاباتك:</div>' +
          '<div class="fz-cloud-res-rev">' +
            revItems.map(function (it, idx) {
              var ok = !!it.isCorrect;
              var isTO = !ok && (it.timedOut === true || /^(لم يُجب|لم يجب|⏱️)/.test(String(it.userAnswer || "").trim()));
              var clsItem = ok ? "ok" : (isTO ? "timeout" : "bad");
              var ansLine = ok
                ? ('<div style="color:#166534;">✅ إجابتك: <strong>' + escapeSafe(it.userAnswer || "") + '</strong></div>')
                : (isTO
                    ? '<div style="color:#1d4ed8;">⏱️ <strong>انتهى الوقت بدون اختيار:</strong> لم يتم تحديد إجابة قبل انتهاء الوقت</div>'
                    : ('<div style="color:#991b1b;">❌ إجابتك: <strong>' + escapeSafe(it.userAnswer || "لم يُجب") + '</strong></div>'));
              return '<div class="fz-cloud-res-rev-item ' + clsItem + '">' +
                '<div style="font-weight:900;color:#0f172a;margin-bottom:4px;">' + (idx + 1) + ') ' + escapeSafe(it.text || "") + '</div>' +
                ansLine +
                (!ok && it.correctAnswer ? '<div style="color:#15803d;margin-top:2px;">✔️ الإجابة الصحيحة: <strong>' + escapeSafe(it.correctAnswer) + '</strong></div>' : '') +
              '</div>';
            }).join("") +
          '</div>';
      } else {
        revHtml = '<div style="margin-top:12px;background:#f8fafc;border:1.5px dashed #cbd5e1;border-radius:12px;padding:9px 12px;font-size:0.82rem;font-weight:800;color:#475569;">🔒 مراجعة الأسئلة والأخطاء مخفية حالياً بأمر الأستاذ</div>';
      }

      var card = document.getElementById("fzSavedCloudResultCard");
      if (!card) {
        card = document.createElement("div");
        card.id = "fzSavedCloudResultCard";
        card.className = "fz-cloud-res-card";
        resScr.insertBefore(card, resScr.firstChild);
      }
      card.innerHTML =
        '<div class="fz-cloud-res-badge">✅ تم تسليم هذا الاختبار مسبقاً — هذه نتيجتك المحفوظة</div>' +
        '<h2 style="font-size:1.15rem;font-weight:900;color:#0f172a;margin-bottom:4px;">👤 ' + escapeSafe(subDoc.studentName || "الطالب") + '</h2>' +
        '<div style="font-size:0.83rem;font-weight:800;color:#475569;margin-bottom:6px;">' +
          escapeSafe(examTitleNow) +
          (subDoc.studentGroup ? (' • مجموعة: ' + escapeSafe(subDoc.studentGroup)) : '') +
        '</div>' +
        '<div class="fz-cloud-res-score">' +
          '<span style="font-size:1.85rem;font-weight:900;">' + score + ' / ' + total + '</span>' +
          '<span style="font-size:1.25rem;font-weight:900;background:rgba(255,255,255,0.2);padding:2px 10px;border-radius:10px;">' + pct + '%</span>' +
        '</div>' +
        '<div style="font-size:0.95rem;font-weight:900;color:#0f766e;margin:6px 0;">' + gradeBadge + '</div>' +
        '<div style="font-size:0.78rem;font-weight:800;color:#64748b;margin-bottom:12px;">' +
          '🔢 المحاولات: ' + used + ' من ' + effMax +
          (finishedTimeStr ? (' &nbsp;•&nbsp; 🕐 وقت التسليم: ' + escapeSafe(finishedTimeStr)) : '') +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">' +
          '<button type="button" id="fzSavedResultCertBtn" class="fz-cert-btn dl">🏅 معاينة وتحميل الشهادة (مع صورتك)</button>' +
        '</div>' +
        revHtml;

      var certBtn = document.getElementById("fzSavedResultCertBtn");
      if (certBtn) {
        certBtn.addEventListener("click", function () {
          var certUrl = buildFallbackHdCertificateDataUrl();
          openLocalStudentPhotoModal(
            certUrl,
            { photoX: 14, photoY: 32, photoSize: 165, photoShape: "circle", photoColor: "#eab308" },
            "شهادة_" + (subDoc.studentName || "الطالب"),
            null
          );
        });
      }

      saveDeviceLockForThisExam(subDoc.studentName || "", subDoc.studentKey || "", subDoc.studentGroup || "");
      try {
        localStorage.setItem(getCompletedSnapKey(), JSON.stringify({
          studentKey: normCodeKey(subDoc.studentKey || ""),
          studentName: subDoc.studentName || "",
          ts: Date.now()
        }));
      } catch (eC) {}

      setTimeout(function () {
        renderCustomCertificateForStudentOnResult();
        applyStudentWaButtonPolicy();
        mountBackToPortalButtonOnResult();
      }, 150);
    }

    function autoCheckCompletedResultOnLoad(fdb) {
      if (!fdb || !examId || teacherMaster.active || isTeacherStudentSim) return;
      if (getApprovedSiblingPass()) return;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return; } catch (e) {}
      var candKey = "";
      try {
        var compRaw = localStorage.getItem(getCompletedSnapKey());
        if (compRaw) {
          var compObj = JSON.parse(compRaw);
          if (compObj && compObj.studentKey) candKey = normCodeKey(compObj.studentKey);
        }
      } catch (eC) {}
      if (!candKey) {
        try {
          var dl = getDeviceLockForThisExam();
          if (dl && dl.studentKey) candKey = normCodeKey(dl.studentKey);
        } catch (e) {}
      }
      if (!candKey && runtimeState.portalCtx && runtimeState.portalCtx.code) {
        candKey = normCodeKey(runtimeState.portalCtx.code);
      }
      if (!candKey) {
        try {
          var remRaw = localStorage.getItem("fayroz_last_student_grade_" + (gradeId || "general"));
          if (remRaw) {
            var remObj = JSON.parse(remRaw);
            if (remObj && remObj.code) candKey = normCodeKey(remObj.code);
          }
        } catch (e) {}
      }
      if (!candKey) return;
      fdb.collection(cols.submissions).doc(examId + "__" + candKey).get().then(function (doc) {
        if (!doc.exists) return;
        var d = doc.data() || {};
        if (d.kickedByTeacher === true && !(Number(d.reactivatedAtMs) > (Number(d.kickedAtMs) || 0))) {
          enforceTeacherKickLock(d);
          return;
        }
        if (hasExhaustedCompletedAttempt(d, runtimeState.catalogDoc)) {
          showSavedCompletedResultScreen(d);
        } else {
          // الطالب تم تنشيط محاولة جديدة له — نمسح أي حالة قديمة عالقة ليدخل من البداية بسهولة
          try {
            localStorage.removeItem(getCompletedSnapKey());
            if (d.reactivatedAtMs && examId) localStorage.removeItem("fayroz_exam_state_" + examId);
          } catch (eClr) {}
        }
      }).catch(function () {});
    }

    function attachDuplicateCodeGuard() {
      var startBtn = document.getElementById("startBtn") || document.querySelector('button[id*="start" i]');
      if (!startBtn || startBtn.__fzDupGuarded) return;
      startBtn.__fzDupGuarded = true;

      startBtn.addEventListener("click", function (e) {
        captureActiveStudentIdentity();

        // فحص تقسيم الشاشة قبل البدء (للطلاب الحقيقيين ووضع «تجربة كطالب» أيضاً — يُستثنى المعاينة الصامتة فقط)
        var isSilentPreviewNow = (teacherMaster.active && teacherMaster.mode === "silent") || (function () { try { return !isTeacherStudentSim && typeof isTeacherPreview !== "undefined" && !!isTeacherPreview; } catch (exPr) { return false; } })();
        if (!isSilentPreviewNow && antiCheat.enabled && antiCheat.blockSplitScreen) {
          var preSplit = detectSplitScreenOrSmallWindow();
          if (preSplit.isSplit) {
            e.preventDefault();
            e.stopImmediatePropagation();
            playWarningBeep();
            showAlertModal(
              "🚫 ممنوع بدء الاختبار بوضع تقسيم الشاشة!",
              "تم اكتشاف أن المتصفح مفتوح في وضع <strong>(" + escapeSafe(preSplit.reason) + ")</strong>.<br/><br/>" +
              "📱 <strong>لبدء الاختبار:</strong> أغلِق تقسيم الشاشة أو النافذة العائمة واجعل المتصفح بملء الشاشة الكاملة أولاً، ثم اضغط «بدء الاختبار».",
              "حسناً — سأكبر الشاشة الآن",
              false
            );
            return;
          }
        }
        if (!isSilentPreviewNow && antiCheat.enabled && antiCheat.forceFullscreen) {
          tryEnterFullscreenSafe();
        }
        if (runtimeState.bypassDupCheckOnce) {
          runtimeState.bypassDupCheckOnce = false;
          return;
        }
        if (teacherMaster.active && teacherMaster.mode === "silent") {
          forceUnlockExamScreenForTeacher();
          return;
        }
        if (isTeacherStudentSim) {
          forceUnlockExamScreenForTeacher();
          return;
        }
        try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return; } catch (ex) {}
        if (runtimeState.deviceIsBlocked) {
          e.preventDefault();
          e.stopImmediatePropagation();
          showBlockedDeviceOverlay();
          return;
        }
        if (runtimeState.blockIncognito !== false && runtimeState.isIncognitoDetected) {
          e.preventDefault();
          e.stopImmediatePropagation();
          showIncognitoBlockOverlay();
          return;
        }
        if (runtimeState.smartLinkBlocked) {
          e.preventDefault();
          e.stopImmediatePropagation();
          showSmartLinkBlockOverlay();
          return;
        }

        var inputs = findStudentInputs();
        var gSel = findGroupSelectEl();
        if (!inputs.nameEl || !inputs.codeEl) return;

        // 0) توحيد وإلزام المجموعات الرسمية ومنع دخول أي مجموعة غريبة (مثل المجموعة الأولى أو الاولاد)
        if (gSel && Array.isArray(runtimeState.officialGroups) && runtimeState.officialGroups.length && !runtimeState.allowManualGroup) {
          enforceOfficialGroupsOnSelect();
          var chosenGrp = (gSel.value || "").trim();
          if (chosenGrp && runtimeState.officialGroups.indexOf(chosenGrp) === -1) {
            var stripAlG = function (s) { return normAr(s).replace(/^ال/, ""); };
            var canonG = runtimeState.officialGroups.find(function (g) { return normAr(g) === normAr(chosenGrp) || stripAlG(g) === stripAlG(chosenGrp); });
            gSel.value = canonG || "";
          }
          if (runtimeState.lockedGroup) {
            var lgForce = String(runtimeState.lockedGroup).trim();
            var lgFMatch = runtimeState.officialGroups.find(function (g) { return g === lgForce || normAr(g) === normAr(lgForce) || normAr(g).replace(/^ال/, "") === normAr(lgForce).replace(/^ال/, ""); }) || lgForce;
            var hasFOpt = Array.prototype.some.call(gSel.options, function (o) { return o.value === lgFMatch; });
            if (!hasFOpt) { var oF = document.createElement("option"); oF.value = lgFMatch; oF.textContent = lgFMatch; gSel.appendChild(oF); }
            gSel.value = lgFMatch;
            gSel.disabled = true;
          }
          if (!gSel.value) {
            e.preventDefault();
            e.stopImmediatePropagation();
            playWarningBeep();
            showAlertModal("⚠️ اختر مجموعتك الرسمية أولاً", "من فضلك اختر مجموعتك من القائمة (<strong>" + escapeSafe(runtimeState.officialGroups.join(" / ")) + "</strong>) قبل بدء الاختبار.", "حسناً — اختيار المجموعة", true, function () { try { gSel.focus(); } catch (ex) {} });
            return;
          }
        }

        // 0.5) التحقق من كود السنتر (في وضع center_only إلزامي، وفي وضع flexible ربط ذكي بدون منع الخارجيين)
        var activeCenterMode = resolveEffectiveCenterEntryMode();
        if (activeCenterMode === "center_only") {
          var enteredCodeForCenter = normCodeKey(inputs.codeEl.value);
          var cachedCenterStu = runtimeState.centerStudent && (
            runtimeState.centerStudent.barcode === enteredCodeForCenter ||
            (Array.isArray(runtimeState.centerStudent.previousCodes) && runtimeState.centerStudent.previousCodes.indexOf(enteredCodeForCenter) !== -1)
          ) ? runtimeState.centerStudent : null;

          if (!enteredCodeForCenter || enteredCodeForCenter.length < 3) {
            e.preventDefault();
            e.stopImmediatePropagation();
            inputs.codeEl.classList.add("fz-code-error-ring");
            playWarningBeep();
            showAlertModal(
              "🔐 كود السنتر مطلوب للدخول!",
              "هذا الاختبار مفعّل بوضع <strong>«أكواد السنتر فقط»</strong>.<br/>يرجى كتابة كودك الشخصي المسجّل في الكارنيه (4 أو 6 خانات) ليظهر اسمك تلقائياً.",
              "✏️ إدخال الكود",
              true,
              function () { inputs.codeEl.focus(); }
            );
            return;
          }

          if (!cachedCenterStu) {
            e.preventDefault();
            e.stopImmediatePropagation();
            var origBtnTxtC = startBtn.textContent;
            startBtn.disabled = true;
            startBtn.textContent = "⏳ جاري التحقق من كود السنتر...";
            lookupStudentInCenterDb(enteredCodeForCenter).then(function (csRes) {
              startBtn.disabled = false;
              startBtn.textContent = origBtnTxtC;
              if (csRes && csRes.found) {
                if (csRes.isSuspended) {
                  playWarningBeep();
                  showAlertModal("❄️ حساب مجمّد", "حساب الطالب (<strong>" + escapeSafe(csRes.studentName) + "</strong>) مجمّد حالياً في السنتر. يرجى التواصل مع الأستاذ.", "حسناً", true);
                  return;
                }
                applyCenterStudentToForm(csRes, true);
                renderCenterLookupPill("ok", "✅ تم التحقق من طالب السنتر: <strong>" + escapeSafe(csRes.studentName) + "</strong>");
                setTimeout(function () { startBtn.click(); }, 60);
              } else {
                inputs.codeEl.classList.add("fz-code-error-ring");
                playWarningBeep();
                showAlertModal(
                  "🔐 الكود غير مسجّل في السنتر!",
                  "الكود (<strong>" + escapeSafe(inputs.codeEl.value.trim()) + "</strong>) غير موجود في قاعدة بيانات السنتر.<br/>تأكد من الكود المكتوب على الكارنيه الخاص بك أو تواصل مع الأستاذ.",
                  "✏️ تصحيح الكود",
                  true,
                  function () { inputs.codeEl.focus(); }
                );
              }
            });
            return;
          }

          if (cachedCenterStu.isSuspended) {
            e.preventDefault();
            e.stopImmediatePropagation();
            playWarningBeep();
            showAlertModal("❄️ حساب مجمّد", "حساب الطالب (<strong>" + escapeSafe(cachedCenterStu.studentName) + "</strong>) مجمّد حالياً في السنتر. يرجى التواصل مع الأستاذ.", "حسناً", true);
            return;
          }
          applyCenterStudentToForm(cachedCenterStu, true);
        }

        // 1) التحقق من وضع «الكود المسجّل فقط» وجلب الاسم تلقائياً
        if (runtimeState.requireRegisteredCode && runtimeState.gradeRosterList.length > 0) {
          var regMatch = lookupStudentInRoster(inputs.codeEl.value);
          if (!regMatch) {
            e.preventDefault();
            e.stopImmediatePropagation();
            inputs.codeEl.classList.add("fz-code-error-ring");
            playWarningBeep();
            showAlertModal(
              "🔐 الكود غير مسجّل في كشف الأستاذ!",
              "هذا الاختبار مفعّل بوضع <strong>«الأكواد المسجّلة فقط»</strong>.<br/>يرجى كتابة كودك الشخصي المسجّل لدى الأستاذ بشكل صحيح ليظهر اسمك تلقائياً.",
              "✏️ تصحيح الكود",
              true,
              function () { inputs.codeEl.focus(); }
            );
            return;
          }
          inputs.nameEl.value = regMatch.name;
          inputs.nameEl.readOnly = true;
          if (runtimeState.lockedGroup && regMatch.group) {
            var rNorm = normAr(regMatch.group).replace(/^ال/, "");
            var lNorm = normAr(runtimeState.lockedGroup).replace(/^ال/, "");
            if (rNorm && lNorm && rNorm !== lNorm) {
              e.preventDefault();
              e.stopImmediatePropagation();
              playWarningBeep();
              showAlertModal("🚫 هذا الرابط ليس لمجموعتك!", "هذا الرابط مخصّص لمجموعة (<strong>" + escapeSafe(runtimeState.lockedGroup) + "</strong>) فقط، بينما كودك مسجّل في مجموعة (<strong>" + escapeSafe(regMatch.group) + "</strong>).", "حسناً", true);
              return;
            }
          }
          if (gSel && regMatch.group && !runtimeState.lockedGroup) {
            for (var gi = 0; gi < gSel.options.length; gi++) {
              if (gSel.options[gi].value === regMatch.group || normAr(gSel.options[gi].value) === normAr(regMatch.group)) {
                gSel.value = gSel.options[gi].value; break;
              }
            }
          }
        }

        var enteredName = (inputs.nameEl.value || "").trim();
        var enteredCodeRaw = (inputs.codeEl.value || "").trim();
        var codeKey = normCodeKey(enteredCodeRaw);
        if (enteredName.length < 3 || codeKey.length < 1) return;

        function isStudentUnlockedByTeacher(sKeyVal, sNameVal, lockCreatedAtMs) {
          var bd = runtimeState.blockedDevicesDoc;
          if (!bd || !bd.unlockedStudents || typeof bd.unlockedStudents !== "object") return false;
          var byKey = sKeyVal ? bd.unlockedStudents["KEY_" + sKeyVal] : null;
          var byName = sNameVal ? bd.unlockedStudents[hashNormStudentName(sNameVal)] : null;
          var rec = byKey || byName;
          if (!rec) return false;
          if (rec.examId && rec.examId !== "all" && rec.examId !== examId) return false;
          var uTs = Number(rec.unlockedAtMs) || 0;
          return uTs > (Number(lockCreatedAtMs) || 0);
        }

        // 2) حارس قفل الجهاز على طالب واحد في نفس الامتحان (يمنع إعادة الدخول باسم أخ وهمي أو بتغيير الرقم/الكود!)
        var devLock = getDeviceLockForThisExam();
        var sibPass = getApprovedSiblingPass();
        if (runtimeState.deviceLockEnabled && devLock) {
          var sameCodeLocal = !!(devLock.studentKey && devLock.studentKey === codeKey);
          var sameNameLocal = namesLikelySameStudent(enteredName, devLock.studentName);
          if (sameNameLocal && devLock.studentKey && !sameCodeLocal) {
            var isUnlockedLocal = isStudentUnlockedByTeacher(devLock.studentKey, enteredName, devLock.lockedAtMs) ||
                                  isStudentUnlockedByTeacher(codeKey, enteredName, devLock.lockedAtMs);
            if (!isUnlockedLocal) {
              e.preventDefault();
              e.stopImmediatePropagation();
              inputs.codeEl.classList.add("fz-code-error-ring");
              playWarningBeep();
              if (examId && typeof firebase !== "undefined" && firebase.apps.length) {
                try {
                  var fdbLoc = firebase.firestore();
                  resolveDetailedDeviceModelAsync(function (devLoc) {
                    var tStrLoc = new Date().toLocaleString("ar-EG", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });
                    fdbLoc.collection(cols.submissions).doc(examId + "__" + devLock.studentKey).set({
                      duplicateCodeAttempts: firebase.firestore.FieldValue.arrayUnion({
                        enteredName: enteredName + " (حاول تغيير الرقم/الكود إلى: " + enteredCodeRaw + " على نفس الجهاز)",
                        deviceModel: devLoc.deviceModel,
                        deviceId: devLoc.deviceId,
                        deviceFingerprint: devLoc.deviceFingerprint || "",
                        timeStr: tStrLoc
                      })
                    }, { merge: true }).catch(function () {});
                  });
                } catch (exLocLog) {}
              }
              showAlertModal(
                "🚫 ممنوع تغيير الرقم أو الكود لإعادة الامتحان!",
                "لقد دخلت هذا الاختبار بالفعل من هذا الجهاز باسم (<strong>" + escapeSafe(devLock.studentName || enteredName) + "</strong>) بالكود/الرقم السابق (<strong>" + escapeSafe(devLock.studentKey) + "</strong>).<br/><br/>" +
                "🛡️ <strong>لا يُسمح بتغيير رقم الموبايل أو الكود للحصول على محاولة جديدة!</strong><br/>اكتب رقمك السابق لعرض نتيجتك، أو اطلب من الأستاذ <strong>«تنشيط محاولة إضافية»</strong> من لوحة التحكم.",
                "↩️ استرجاع رقمي السابق",
                true,
                function () {
                  inputs.codeEl.value = devLock.studentKey;
                  inputs.codeEl.classList.remove("fz-code-error-ring");
                  inputs.codeEl.focus();
                }
              );
              return;
            }
          }
          var samePerson = sameCodeLocal || sameNameLocal;
          if (!samePerson) {
            var passValid = sibPass && (!sibPass.lockName || namesLikelySameStudent(enteredName, sibPass.studentName));
            if (!passValid) {
              // V46: نترك الفحص السحابي أدناه يفحص أولاً إن كان الأستاذ قد نشّط دخول الأخ من داخل المجموعة!
              runtimeState.__needsCloudGroupSiblingGrant = {
                firstStudentName: devLock.studentName || "",
                firstStudentKey: devLock.studentKey || "",
                firstStudentGroup: devLock.studentGroup || ""
              };
            } else {
              runtimeState.__needsCloudGroupSiblingGrant = null;
            }
          } else {
            runtimeState.__needsCloudGroupSiblingGrant = null;
          }
        }

        // 3) حارس منع تكرار الكود بين طالبين مختلفين على السحابة
        if (!runtimeState.preventDuplicateCode || !examId || typeof firebase === "undefined" || !firebase.apps.length) {
          saveDeviceLockForThisExam(enteredName, codeKey, gSel ? gSel.value : "");
          if (sibPass && sibPass.reqId && typeof firebase !== "undefined" && firebase.apps.length) {
            firebase.firestore().collection(cols.settings).doc(sibPass.reqId).set({ status: "used", usedAtMs: Date.now() }, { merge: true }).catch(function () {});
          }
          clearApprovedSiblingPass();
          return;
        }

        e.preventDefault();
        e.stopImmediatePropagation();

        var origText = startBtn.textContent;
        startBtn.disabled = true;
        startBtn.textContent = "⏳ جاري التحقق من الكود...";

        var fdb = firebase.firestore();
        var docId = examId + "__" + codeKey;
        var digitsOnly = codeKey.replace(/\D+/g, "");
        var altDocId = (digitsOnly && digitsOnly !== codeKey) ? (examId + "__" + digitsOnly) : "";

        var activeGroupGrantToConsume = null;
        var activeDlockForSiblingUpdate = null;

        function proceedNormally() {
          runtimeState.activeStudentKey = codeKey;
          runtimeState.activeStudentName = enteredName;
          var chosenGrpSave = (gSel && gSel.value) ? String(gSel.value).trim() : "";
          var devSave = getOrCreateDeviceInfo();
          var smartCodeSave = (runtimeState.smartTicket && runtimeState.smartTicket.code) || "";

          // إذا دخل الأخ بإذن أو تنشيط مجموعة، لا نمسح قفل الطالب الأول الأصلي في السحابة بل نضيف الأخ إلى allowedSiblings
          if (!activeDlockForSiblingUpdate && !sibPass) {
            saveDeviceLockForThisExam(enteredName, codeKey, chosenGrpSave);
          }

          if (runtimeState.deviceLockEnabled && examId && enteredName.length >= 4) {
            try {
              var nlockIdSave = "nlock_" + examId + "__" + hashNormStudentName(enteredName);
              fdb.collection(cols.settings).doc(nlockIdSave).set({
                type: "exam_name_lock",
                examId: examId,
                gradeId: gradeId || "",
                studentName: enteredName,
                studentKey: codeKey,
                studentGroup: chosenGrpSave,
                deviceId: devSave.deviceId,
                deviceModel: devSave.deviceModel,
                deviceFingerprint: devSave.deviceFingerprint || "",
                unlocked: false,
                createdAtMs: Date.now(),
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
              }, { merge: true }).catch(function () {});
            } catch (exNl) {}

            // V49: قفل سحابي بمعرّف الجهاز الفريد (deviceId) لنفس الامتحان — يمنع تكرار الدخول دون تعارض الهواتف المتشابهة في النوع!
            try {
              if (devSave.deviceId && !/^DEV_TMP/.test(devSave.deviceId)) {
                var dlockIdSave = "dlock_" + examId + "__" + devSave.deviceId;
                if (activeDlockForSiblingUpdate || sibPass) {
                  fdb.collection(cols.settings).doc(dlockIdSave).set({
                    allowedSiblings: firebase.firestore.FieldValue.arrayUnion({
                      studentName: enteredName,
                      studentKey: codeKey,
                      studentGroup: chosenGrpSave,
                      ts: Date.now()
                    }),
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                  }, { merge: true }).catch(function () {});
                } else {
                  var dlockData = {
                    type: "exam_device_lock",
                    examId: examId,
                    gradeId: gradeId || "",
                    studentName: enteredName,
                    studentKey: codeKey,
                    studentGroup: chosenGrpSave,
                    deviceId: devSave.deviceId,
                    deviceModel: devSave.deviceModel,
                    deviceFingerprint: devSave.deviceFingerprint,
                    smartLinkCode: smartCodeSave,
                    unlocked: false,
                    createdAtMs: Date.now(),
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                  };
                  runtimeState.cloudDeviceLock = dlockData;
                  fdb.collection(cols.settings).doc(dlockIdSave).set(dlockData, { merge: true }).catch(function () {});
                }
              }
            } catch (exDl) {}
          }

          if (activeGroupGrantToConsume && activeGroupGrantToConsume.id) {
            fdb.collection(cols.settings).doc(activeGroupGrantToConsume.id).set({
              used: true,
              usedByName: enteredName,
              usedByCode: enteredCodeRaw,
              usedByGroup: chosenGrpSave,
              usedOnExamId: examId,
              usedDeviceFingerprint: devSave.deviceFingerprint || "",
              usedAtMs: Date.now(),
              updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true }).catch(function () {});
            if (activeDlockForSiblingUpdate && activeDlockForSiblingUpdate.studentKey) {
              logSiblingAttemptOnOriginalStudent(fdb, activeDlockForSiblingUpdate.studentKey, {
                siblingName: enteredName,
                siblingCode: enteredCodeRaw,
                siblingGroup: chosenGrpSave,
                status: "approved_group",
                kind: "group_sibling_activated",
                deviceModel: devSave.deviceModel,
                deviceId: devSave.deviceId,
                deviceFingerprint: devSave.deviceFingerprint || ""
              });
            }
          }
          if (sibPass && sibPass.reqId) {
            fdb.collection(cols.settings).doc(sibPass.reqId).set({ status: "used", usedAtMs: Date.now() }, { merge: true }).catch(function () {});
          }
          runtimeState.__needsCloudGroupSiblingGrant = null;
          clearApprovedSiblingPass();
          inputs.codeEl.classList.remove("fz-code-error-ring");
          startBtn.disabled = false;
          startBtn.textContent = origText;
          runtimeState.bypassDupCheckOnce = true;
          startBtn.click();
        }

        function blockWithDuplicateMessage(targetDocId) {
          if (targetDocId) {
            try {
              resolveDetailedDeviceModelAsync(function (dev) {
                var tStr = new Date().toLocaleString("ar-EG", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });
                fdb.collection(cols.submissions).doc(targetDocId).set({
                  duplicateCodeAttempts: firebase.firestore.FieldValue.arrayUnion({
                    enteredName: enteredName,
                    deviceModel: dev.deviceModel,
                    deviceId: dev.deviceId,
                    deviceFingerprint: dev.deviceFingerprint || "",
                    timeStr: tStr
                  })
                }, { merge: true }).catch(function () {});
              });
            } catch (ex) {}
          }
          startBtn.disabled = false;
          startBtn.textContent = origText;
          inputs.codeEl.classList.add("fz-code-error-ring");
          playWarningBeep();
          showAlertModal(
            "⚠️ الكود ده مستخدم قبل كده لطالب تاني!",
            "الكود أو الرقم (<strong>" + escapeSafe(enteredCodeRaw) + "</strong>) مسجّل بالفعل في هذا الاختبار باسم طالب آخر.<br/><br/>" +
            "🛡️ <strong>عشان درجتك متروحش عليك وميظهرلكش امتحان زميلك:</strong><br/>" +
            "من فضلك <strong>اكتب كود تاني مختلف</strong> أو <strong>رقم موبايلك الشخصي كامل (11 رقم)</strong> ثم اضغط بدء الامتحان مرة أخرى.",
            "✏️ فهمت — سأكتب كود مختلف الآن",
            true,
            function () {
              inputs.codeEl.value = "";
              inputs.codeEl.focus();
            }
          );
        }

        function checkConcurrentSessionOnOtherDevice(d, targetDocId) {
          if (!d || d.status !== "in_progress") return false;
          var startedMs = Number(d.startedAtMs) || 0;
          var reactMs = Number(d.reactivatedAtMs) || 0;
          var brokenMs = Number(d.deviceLockBrokenAtMs) || 0;
          if (!startedMs || (reactMs > startedMs) || (brokenMs > startedMs)) return false;
          if ((Date.now() - startedMs) > 2 * 60 * 60 * 1000) return false;
          var curDev = getOrCreateDeviceInfo();
          if (d.deviceId && curDev.deviceId && d.deviceId !== curDev.deviceId) {
            try {
              resolveDetailedDeviceModelAsync(function (dev) {
                var tStr = new Date().toLocaleString("ar-EG", { hour: "2-digit", minute: "2-digit" });
                fdb.collection(cols.submissions).doc(targetDocId).set({
                  concurrentDeviceAlert: {
                    deviceModel: dev.deviceModel,
                    deviceId: dev.deviceId,
                    timeStr: tStr,
                    ts: Date.now()
                  }
                }, { merge: true }).catch(function () {});
              });
            } catch (ex) {}
            startBtn.disabled = false;
            startBtn.textContent = origText;
            playWarningBeep();
            showAlertModal(
              "⚡ هذا الكود مفتوح الآن على موبايل آخر!",
              "هذا الاختبار جارٍ حله حالياً بنفس الكود على جهاز آخر (<strong>" + escapeSafe(d.deviceModel || d.deviceLabel || "جهاز آخر") + "</strong>).<br/><br/>" +
              "🔒 لا يمكن فتح نفس الامتحان على موبايلين في نفس الوقت. أكمل الحل من الجهاز الأول أو اطلب من الأستاذ إعادة التنشيط.",
              "حسناً — فهمت",
              true
            );
            return true;
          }
          return false;
        }

        var dupCheckSettled = false;
        var dupTimeoutId = setTimeout(function () {
          if (dupCheckSettled) return;
          dupCheckSettled = true;
          proceedNormally();
        }, 5200);
        function checkNameLockThenProceed() {
          if (!runtimeState.deviceLockEnabled || !examId || enteredName.length < 4) {
            if (dupCheckSettled) return;
            dupCheckSettled = true;
            clearTimeout(dupTimeoutId);
            proceedNormally();
            return;
          }
          var nlockId = "nlock_" + examId + "__" + hashNormStudentName(enteredName);
          fdb.collection(cols.settings).doc(nlockId).get().then(function (nDoc) {
            if (dupCheckSettled) return;
            if (nDoc.exists) {
              var nd = nDoc.data() || {};
              var curDev = getOrCreateDeviceInfo();
              var sameDev = !!(nd.deviceId && nd.deviceId === curDev.deviceId);
              var isUnlocked = (nd.unlocked === true) ||
                               isStudentUnlockedByTeacher(codeKey, enteredName, nd.createdAtMs) ||
                               (nd.studentKey ? isStudentUnlockedByTeacher(nd.studentKey, enteredName, nd.createdAtMs) : false);
              var sameCodeCloud = !!(nd.studentKey && normCodeKey(nd.studentKey) === codeKey);
              var changedCodeSameName = !!(nd.studentKey && !sameCodeCloud);

              // أ) منع تغيير الكود أو رقم الموبايل لنفس الاسم (سواء من نفس الهاتف أو متصفح خفي أو متصفح آخر أو هاتف آخر)
              if (changedCodeSameName && !isUnlocked) {
                dupCheckSettled = true;
                clearTimeout(dupTimeoutId);
                try {
                  resolveDetailedDeviceModelAsync(function (dev2) {
                    var tStr2 = new Date().toLocaleString("ar-EG", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });
                    fdb.collection(cols.submissions).doc(examId + "__" + nd.studentKey).set({
                      duplicateCodeAttempts: firebase.firestore.FieldValue.arrayUnion({
                        enteredName: enteredName + " (حاول تغيير الرقم/الكود إلى: " + enteredCodeRaw + (sameDev ? " — نفس الجهاز/متصفح آخر" : " — جهاز آخر") + ")",
                        deviceModel: dev2.deviceModel,
                        deviceId: dev2.deviceId,
                        deviceFingerprint: dev2.deviceFingerprint || "",
                        timeStr: tStr2
                      })
                    }, { merge: true }).catch(function () {});
                  });
                } catch (exLog) {}
                startBtn.disabled = false;
                startBtn.textContent = origText;
                inputs.codeEl.classList.add("fz-code-error-ring");
                playWarningBeep();
                showAlertModal(
                  "🚫 ممنوع تغيير الرقم أو الكود لإعادة الامتحان!",
                  "تم تسجيل دخولك لهذا الاختبار بالفعل باسم (<strong>" + escapeSafe(nd.studentName || enteredName) + "</strong>) باستخدام الكود/الرقم السابق (<strong>" + escapeSafe(nd.studentKey) + "</strong>).<br/><br/>" +
                  "🛡️ <strong>لا يُسمح بإعادة الاختبار عبر تغيير رقم الموبايل أو المتصفح!</strong><br/>اكتب رقمك السابق لعرض نتيجتك، أو اطلب من الأستاذ <strong>«تنشيط محاولة إضافية»</strong>.",
                  "↩️ استرجاع رقمي السابق",
                  true,
                  function () {
                    inputs.codeEl.value = nd.studentKey;
                    inputs.codeEl.classList.remove("fz-code-error-ring");
                    inputs.codeEl.focus();
                  }
                );
                return;
              }

              // ب) منع الدخول لنفس الاسم من جهاز ثانٍ مختلف
              if (!sameDev && !isUnlocked && nd.deviceId) {
                dupCheckSettled = true;
                clearTimeout(dupTimeoutId);
                if (nd.studentKey) {
                  try {
                    resolveDetailedDeviceModelAsync(function (dev2) {
                      var tStr2 = new Date().toLocaleString("ar-EG", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });
                      fdb.collection(cols.submissions).doc(examId + "__" + nd.studentKey).set({
                        duplicateCodeAttempts: firebase.firestore.FieldValue.arrayUnion({
                          enteredName: enteredName + " (حاول الدخول بكود جديد: " + enteredCodeRaw + ")",
                          deviceModel: dev2.deviceModel,
                          deviceId: dev2.deviceId,
                          deviceFingerprint: dev2.deviceFingerprint || "",
                          timeStr: tStr2
                        })
                      }, { merge: true }).catch(function () {});
                    });
                  } catch (exLog) {}
                }
                startBtn.disabled = false;
                startBtn.textContent = origText;
                playWarningBeep();
                showAlertModal(
                  "🚫 ممنوع الدخول من تليفون ثانٍ!",
                  "تم تسجيل دخولك لهذا الاختبار بالفعل باسم (<strong>" + escapeSafe(enteredName) + "</strong>) من جهاز آخر (<strong>" + escapeSafe(nd.deviceModel || "جهاز سابق") + "</strong>).<br/><br/>" +
                  "🛡️ <strong>لا يُسمح بإعادة الاختبار من موبايل آخر بكود مختلف!</strong><br/>إذا كان لديك عذر حقيقي أو غيّرت هاتفك، اطلب من الأستاذ <strong>«كسر قفل التليفون الواحد»</strong> من ملفك في لوحة التحكم.",
                  "حسناً — فهمت",
                  true
                );
                return;
              }
            }
            dupCheckSettled = true;
            clearTimeout(dupTimeoutId);
            proceedNormally();
          }).catch(function () {
            if (dupCheckSettled) return;
            dupCheckSettled = true;
            clearTimeout(dupTimeoutId);
            proceedNormally();
          });
        }

        function findMatchingGroupSiblingGrant(chosenGrpNorm, callback) {
          var gNormTarget = normAr(chosenGrpNorm || "").replace(/^ال/, "");
          fdb.collection(cols.settings).where("type", "==", "group_sibling_grant").get().then(function (snap) {
            var matched = null;
            var nowMs = Date.now();
            snap.forEach(function (doc) {
              if (matched) return;
              var gd = doc.data() || {};
              if (gd.used === true) return;
              if (gd.expiresAtMs && nowMs > Number(gd.expiresAtMs)) return;
              if (gd.gradeId && gradeId && gd.gradeId !== gradeId) return;
              if (gd.examId && gd.examId !== "all" && gd.examId !== examId) return;
              // إلزام تطابق المجموعة (لا يُسمح بدخول أخ من مجموعة أو صف آخر!)
              var grantGrpNorm = normAr(gd.groupName || "").replace(/^ال/, "");
              if (grantGrpNorm && gNormTarget && grantGrpNorm !== gNormTarget) return;
              // تطابق اسم الأخ أو كوده (أو تنشيط مفتوح لأخ مسجّل داخل نفس المجموعة)
              var nameOk = !gd.siblingName || namesLikelySameStudent(enteredName, gd.siblingName);
              var codeOk = !gd.siblingCode || (normCodeKey(gd.siblingCode) === codeKey);
              if (nameOk && codeOk) {
                matched = { id: doc.id, data: gd };
              }
            });
            callback(matched);
          }).catch(function () {
            callback(null);
          });
        }

        function checkPhoneFingerprintLockThenNameLock() {
          if (!runtimeState.deviceLockEnabled || !examId) {
            checkNameLockThenProceed();
            return;
          }
          var curDevFp = getOrCreateDeviceInfo();
          var fpKey = (curDevFp.deviceId && !/^DEV_TMP/.test(curDevFp.deviceId)) ? curDevFp.deviceId : "";
          var chosenGrpNow = (gSel && gSel.value) ? String(gSel.value).trim() : "";

          function evaluateDeviceLockObj(dlObj) {
            if (dupCheckSettled) return;
            if (!dlObj || dlObj.unlocked === true || (!dlObj.studentKey && !dlObj.studentName)) {
              checkNameLockThenProceed();
              return;
            }
            var sameCodeD = !!(dlObj.studentKey && normCodeKey(dlObj.studentKey) === codeKey);
            var sameNameD = !!(dlObj.studentName && namesLikelySameStudent(enteredName, dlObj.studentName));
            var isUnlockedD = isStudentUnlockedByTeacher(dlObj.studentKey, dlObj.studentName, dlObj.createdAtMs || dlObj.lockedAtMs) ||
                              isStudentUnlockedByTeacher(codeKey, enteredName, dlObj.createdAtMs || dlObj.lockedAtMs);
            if (isUnlockedD) {
              checkNameLockThenProceed();
              return;
            }

            // 1) نفس الطالب غيّر الكود/الرقم على نفس بصمة التليفون (حتى في متصفح خفي!)
            if (sameNameD && dlObj.studentKey && !sameCodeD) {
              dupCheckSettled = true;
              clearTimeout(dupTimeoutId);
              logSiblingAttemptOnOriginalStudent(fdb, dlObj.studentKey, {
                siblingName: enteredName + " (غيّر الكود إلى " + enteredCodeRaw + ")",
                siblingCode: enteredCodeRaw,
                siblingGroup: chosenGrpNow,
                status: "blocked_fp",
                kind: "same_phone_code_change",
                deviceModel: curDevFp.deviceModel,
                deviceId: curDevFp.deviceId,
                deviceFingerprint: fpKey
              });
              startBtn.disabled = false;
              startBtn.textContent = origText;
              inputs.codeEl.classList.add("fz-code-error-ring");
              playWarningBeep();
              showAlertModal(
                "🚫 ممنوع تغيير الكود لإعادة الامتحان من نفس التليفون!",
                "بصمة هذا التليفون مسجّلة بالفعل على هذا الاختبار باسم (<strong>" + escapeSafe(dlObj.studentName || enteredName) + "</strong>) بالكود (<strong>" + escapeSafe(dlObj.studentKey) + "</strong>).<br/><br/>" +
                "🛡️ لا يمكن إعادة نفس الامتحان بتغيير الرقم أو فتح متصفح خفي — استخدم كودك الأصلي أو اطلب من الأستاذ <strong>«تنشيط محاولة»</strong>.",
                "↩️ استرجاع كودي الأصلي",
                true,
                function () {
                  inputs.codeEl.value = dlObj.studentKey;
                  inputs.codeEl.classList.remove("fz-code-error-ring");
                  inputs.codeEl.focus();
                }
              );
              return;
            }

            // 2) نفس الطالب بنفس الكود → يُسمح بالمرور للتحقق المعتاد من المحاولات
            if (sameCodeD || sameNameD) {
              checkNameLockThenProceed();
              return;
            }

            // 3) شخص آخر يحاول الدخول على نفس الامتحان بنفس بصمة التليفون!
            // هل سبق السماح لهذا الأخ على هذا الجهاز؟
            var allowedList = Array.isArray(dlObj.allowedSiblings) ? dlObj.allowedSiblings : [];
            var alreadyAllowedSib = allowedList.some(function (s) {
              return s && ((s.studentKey && normCodeKey(s.studentKey) === codeKey) || (s.studentName && namesLikelySameStudent(enteredName, s.studentName)));
            });
            if (alreadyAllowedSib) {
              activeDlockForSiblingUpdate = dlObj;
              checkNameLockThenProceed();
              return;
            }
            var passValidCloud = sibPass && (!sibPass.lockName || namesLikelySameStudent(enteredName, sibPass.studentName));
            if (passValidCloud) {
              activeDlockForSiblingUpdate = dlObj;
              checkNameLockThenProceed();
              return;
            }

            // 4) فحص «تنشيط دخول أخ داخل المجموعة» المعتمد من الأستاذ (لا يعمل إلا داخل نفس المجموعة والصف!)
            findMatchingGroupSiblingGrant(chosenGrpNow, function (grantHit) {
              if (dupCheckSettled) return;
              if (grantHit) {
                activeGroupGrantToConsume = grantHit;
                activeDlockForSiblingUpdate = dlObj;
                showSoftWarningToast("✅ تم التحقق من تنشيط الأستاذ لدخول الأخ داخل مجموعة (" + escapeSafe(grantHit.data.groupName || chosenGrpNow) + ") — جاري فتح الامتحان!", 3500);
                checkNameLockThenProceed();
                return;
              }
              // 🚫 حظر فوري + تسجيل محاولة التحايل على سجل الطالب الأصلي + فتح نافذة طلب إذن الأخ إن كان أخاً حقيقياً
              dupCheckSettled = true;
              clearTimeout(dupTimeoutId);
              runtimeState.cloudDeviceLock = dlObj;
              if (dlObj.studentKey) {
                logSiblingAttemptOnOriginalStudent(fdb, dlObj.studentKey, {
                  siblingName: enteredName,
                  siblingCode: enteredCodeRaw,
                  siblingGroup: chosenGrpNow,
                  status: "blocked_fp",
                  kind: "same_phone_attempt",
                  deviceModel: curDevFp.deviceModel,
                  deviceId: curDevFp.deviceId,
                  deviceFingerprint: fpKey
                });
              }
              startBtn.disabled = false;
              startBtn.textContent = origText;
              playWarningBeep();
              showAlertModal(
                "🔒 هذا التليفون مسجّل لطالب آخر في نفس الامتحان!",
                "هذا التليفون مسجّل بالفعل على هذا الاختبار باسم: <strong>" + escapeSafe(dlObj.studentName || dlObj.studentKey) + "</strong>" +
                (dlObj.studentGroup ? (" (مجموعة: <strong>" + escapeSafe(dlObj.studentGroup) + "</strong>)") : "") + ".<br/><br/>" +
                "🛡️ <strong>ممنوع الدخول على نفس الامتحان محاولة ثانية باسم أو كود مختلف من نفس التليفون</strong> (حتى من المتصفح الخفي أو متصفح آخر).<br/>" +
                "👨‍👩‍👧‍👦 إذا كان لك <strong>أخ حقيقي في نفس الصف والمجموعة</strong>، اضغط بالأسفل لإرسال طلب إذن للأستاذ أو اطلب منه <strong>«تنشيط أخ داخل مجموعتك»</strong>.",
                "👨‍👩‍👧‍👦 طلب إذن دخول أخ من الأستاذ",
                true,
                function () {
                  openSiblingPermissionModal(enteredName, enteredCodeRaw);
                }
              );
            });
          }

          if (!fpKey) {
            if (runtimeState.__needsCloudGroupSiblingGrant) {
              evaluateDeviceLockObj(runtimeState.__needsCloudGroupSiblingGrant);
            } else {
              checkNameLockThenProceed();
            }
            return;
          }

          fdb.collection(cols.settings).doc("dlock_" + examId + "__" + fpKey).get().then(function (dDoc) {
            if (dupCheckSettled) return;
            if (dDoc.exists) {
              var dd = dDoc.data() || {};
              if (dd.unlocked !== true && (dd.studentKey || dd.studentName)) {
                runtimeState.cloudDeviceLock = dd;
                evaluateDeviceLockObj(dd);
                return;
              }
            }
            if (runtimeState.__needsCloudGroupSiblingGrant) {
              evaluateDeviceLockObj(runtimeState.__needsCloudGroupSiblingGrant);
            } else {
              checkNameLockThenProceed();
            }
          }).catch(function () {
            if (runtimeState.__needsCloudGroupSiblingGrant) {
              evaluateDeviceLockObj(runtimeState.__needsCloudGroupSiblingGrant);
            } else {
              checkNameLockThenProceed();
            }
          });
        }

        function finishDupProceed() {
          if (dupCheckSettled) return;
          checkPhoneFingerprintLockThenNameLock();
        }
        function finishDupBlock(targetId) {
          if (dupCheckSettled) return;
          dupCheckSettled = true;
          clearTimeout(dupTimeoutId);
          blockWithDuplicateMessage(targetId);
        }

        fdb.collection(cols.submissions).doc(docId).get().then(function (doc) {
          if (dupCheckSettled) return;
          if (doc.exists) {
            var d = doc.data() || {};
            if (d.studentName && !namesLikelySameStudent(enteredName, d.studentName)) {
              finishDupBlock(docId);
              return;
            }
            if (d.kickedByTeacher === true && !(Number(d.reactivatedAtMs) > (Number(d.kickedAtMs) || 0))) {
              dupCheckSettled = true;
              clearTimeout(dupTimeoutId);
              startBtn.disabled = false;
              startBtn.textContent = origText;
              enforceTeacherKickLock(d);
              return;
            }
            if (hasExhaustedCompletedAttempt(d, runtimeState.catalogDoc)) {
              dupCheckSettled = true;
              clearTimeout(dupTimeoutId);
              startBtn.disabled = false;
              startBtn.textContent = origText;
              showSavedCompletedResultScreen(d);
              return;
            }
            if (checkConcurrentSessionOnOtherDevice(d, docId)) {
              dupCheckSettled = true; clearTimeout(dupTimeoutId); return;
            }
            if (d.reactivatedAtMs && examId) {
              try { localStorage.removeItem("fayroz_exam_state_" + examId); localStorage.removeItem(getCompletedSnapKey()); } catch (eC1) {}
            }
            finishDupProceed();
            return;
          }
          if (altDocId) {
            return fdb.collection(cols.submissions).doc(altDocId).get().then(function (doc2) {
              if (dupCheckSettled) return;
              if (doc2.exists) {
                var d2 = doc2.data() || {};
                if (d2.studentName && !namesLikelySameStudent(enteredName, d2.studentName)) {
                  finishDupBlock(altDocId);
                  return;
                }
                if (hasExhaustedCompletedAttempt(d2, runtimeState.catalogDoc)) {
                  dupCheckSettled = true;
                  clearTimeout(dupTimeoutId);
                  startBtn.disabled = false;
                  startBtn.textContent = origText;
                  showSavedCompletedResultScreen(d2);
                  return;
                }
                if (checkConcurrentSessionOnOtherDevice(d2, altDocId)) { dupCheckSettled = true; clearTimeout(dupTimeoutId); return; }
                if (d2.reactivatedAtMs && examId) {
                  try { localStorage.removeItem("fayroz_exam_state_" + examId); localStorage.removeItem(getCompletedSnapKey()); } catch (eC2) {}
                }
              }
              finishDupProceed();
            });
          }
          finishDupProceed();
        }).catch(function () {
          finishDupProceed();
        });
      }, true);
    }

    // =========================================================================
    // 4) نظام الشريط المتحرك (الإعلانات) الموحّد (V12 — مضمون الظهور 100%)
    //    يعرض الإعلان العام + إعلان الصف الخاص + إعلان الامتحان المحدد
    //    بشريط مستقل مضمون الظهور لا يتأثر بإخفاء العناصر الداخلية في ملف الامتحان
    // =========================================================================
    function sanitizeAnnouncementUrl(rawUrl) {
      var u = String(rawUrl || "").trim();
      if (!u) return "";
      if (/^javascript:/i.test(u) || /^data:/i.test(u)) return "";
      if (/^https?:\/\//i.test(u)) return u;
      if (/^(www\.|youtu\.be|youtube\.com|drive\.google\.com|t\.me|wa\.me|[a-z0-9-]+\.[a-z]{2,})/i.test(u)) {
        return "https://" + u;
      }
      return "";
    }

    function hideBuiltInAnnouncementBars() {
      var selectors = [
        "#greetingBar", "#greetingBanner", "#announcementBar", "#marqueeBar",
        "#tickerBar", "#newsTicker", "#greetingTicker", "#occasionTicker", "#promoBar",
        "#occasionGreetingBar", "#examGreetingBar", "#heroTicker", "#announceBar",
        ".greeting-bar", ".marquee-bar", ".announcement-bar", ".ticker-bar", ".ticker-wrap",
        ".greeting-ticker", ".occasion-ticker", ".announcement-ticker", ".news-ticker",
        "[id*='ticker' i]", "[id*='marquee' i]", "[class*='marquee' i]", "marquee"
      ];
      for (var i = 0; i < selectors.length; i++) {
        var els = document.querySelectorAll(selectors[i]);
        for (var k = 0; k < els.length; k++) {
          var el = els[k];
          if (!el || el.id === "fzCustomTickerBar" || (el.closest && el.closest("#fzCustomTickerBar"))) continue;
          if (el.id === "examScreen" || el.id === "startScreen" || el.id === "resultScreen") continue;
          el.style.setProperty("display", "none", "important");
        }
      }

      // فحص ذكي إضافي لإخفاء أي شريط إعلان مدمج قديم مهما كان اسم الكلاس الخاص به (يمنع التكرار 100%)
      var protectedIds = {
        fzCustomTickerBar: 1, fzTeacherSimBar: 1, fzComfortBar: 1, fzNetBanner: 1,
        fzPreStartNote: 1, fzDeviceLockBanner: 1, fzTierMessageCard: 1, fzCustomCertBox: 1,
        examScreen: 1, startScreen: 1, resultScreen: 1
      };
      var gTxtNorm = normAr((runtimeState.brandingDoc && runtimeState.brandingDoc.greetingText) || "");
      var roots = document.querySelectorAll("body > *, .container > *, main > *, .wrap > *");
      for (var r = 0; r < roots.length; r++) {
        var node = roots[r];
        if (!node || node.nodeType !== 1) continue;
        var tag = (node.tagName || "").toUpperCase();
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "HEADER" || tag === "MAIN" || tag === "FORM") continue;
        if (protectedIds[node.id]) continue;
        if (node.closest && (node.closest("#fzCustomTickerBar") || node.closest("#examScreen") || node.closest("#resultScreen"))) continue;
        if (node.querySelector && (node.querySelector("#startBtn, #examScreen, #resultScreen, #studentName, header, .hero"))) continue;
        var txt = (node.textContent || "").replace(/\s+/g, " ").trim();
        if (!txt || txt.length > 360) continue;
        var txtNorm = normAr(txt);
        var hasAnnounceBadge = /^📢\s*اعلان|^اعلان\s+|^🔔\s*اعلان/.test(txtNorm) ||
          !!(node.querySelector && Array.prototype.some.call(node.querySelectorAll("span, div, strong, b"), function (ch) {
            var ct = normAr((ch.textContent || "").trim());
            return ct === "اعلان" || ct === "📢 اعلان" || ct === "📣 اعلان";
          }));
        var matchesGlobalGreeting = (gTxtNorm.length >= 10 && txtNorm.indexOf(gTxtNorm) !== -1);
        if (hasAnnounceBadge || matchesGlobalGreeting) {
          node.style.setProperty("display", "none", "important");
        }
      }
    }

    var builtInTickerObserverArmed = false;
    function armBuiltInTickerSuppressor() {
      if (builtInTickerObserverArmed || typeof MutationObserver === "undefined" || !document.body) return;
      builtInTickerObserverArmed = true;
      var debounceId = null;
      var obs = new MutationObserver(function () {
        if (debounceId) return;
        debounceId = setTimeout(function () {
          debounceId = null;
          hideBuiltInAnnouncementBars();
        }, 180);
      });
      obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style"] });
    }

    function applyScopedAnnouncement() {
      var b = runtimeState.brandingDoc || {};
      var c = runtimeState.catalogDoc || {};
      var now = Date.now();
      var gIdNorm = detectGradeIdSmart(gradeId || (c && c.gradeId));
      if (gIdNorm && !gradeId) gradeId = gIdNorm;

      // المستوى 1: الإعلان العام (وفق النطاق: كل الصفوف / صفوف محددة / امتحان محدد)
      var globalText = "";
      var activeLinkUrl = "";
      var activeLinkLabel = "";
      var gExp = Number(b.greetingExpiresAtMs) || 0;
      var gExpired = (b.greetingPermanent === false && gExp > 0 && now > gExp);
      if (b.showGreeting === true && !gExpired && b.greetingText && String(b.greetingText).trim()) {
        var scope = b.greetingScope || "all";
        var inScope = false;
        if (scope === "all") inScope = true;
        else if (scope === "grades") {
          var targets = Array.isArray(b.greetingTargetGrades) ? b.greetingTargetGrades.map(function (x) { return String(x || "").toLowerCase(); }) : [];
          if (gIdNorm && targets.indexOf(gIdNorm) !== -1) inScope = true;
        } else if (scope === "exam") {
          if (examId && b.greetingTargetExamId === examId) inScope = true;
        }
        if (inScope) {
          globalText = String(b.greetingText).trim();
          activeLinkUrl = sanitizeAnnouncementUrl(b.greetingLinkUrl);
          activeLinkLabel = String(b.greetingLinkLabel || "").trim();
        }
      }

      // المستوى 2: إعلان الصف الخاص (يعمل بشكل مستقل حتى لو العام مقفول!)
      var baseText = globalText;
      var gradeMap = (b.gradeGreetings && typeof b.gradeGreetings === "object") ? b.gradeGreetings : {};
      var gg = (gIdNorm && gradeMap[gIdNorm]) ? gradeMap[gIdNorm] : null;
      var badgeLabel = "📢 إعلان";
      if (gg && typeof gg === "object") {
        var ggExp = Number(gg.expiresAtMs) || 0;
        var ggExpired = (ggExp > 0 && now > ggExp);
        if (!ggExpired) {
          var ggMode = gg.mode || "replace";
          var ggTxt = String(gg.text || "").trim();
          var ggLink = sanitizeAnnouncementUrl(gg.linkUrl);
          if (ggMode === "hide") {
            baseText = "";
            activeLinkUrl = "";
          } else if (ggMode === "replace" && ggTxt) {
            baseText = ggTxt;
            badgeLabel = "🎓 تنبيه الصف";
            activeLinkUrl = ggLink;
            activeLinkLabel = String(gg.linkLabel || "").trim();
          } else if (ggMode === "merge" && ggTxt) {
            baseText = globalText ? (ggTxt + "   ✦   " + globalText) : ggTxt;
            badgeLabel = "🎓 تنبيه الصف";
            if (ggLink) { activeLinkUrl = ggLink; activeLinkLabel = String(gg.linkLabel || "").trim(); }
          }
        }
      }

      // المستوى 3: إعلان الامتحان المحدد (أعلى أولوية — يعمل حتى لو العام مقفول!)
      var finalText = baseText;
      var exMode = c.examGreetingMode || "inherit";
      if (exMode === "hide") {
        finalText = "";
        activeLinkUrl = "";
      } else if (exMode === "custom" || exMode === "merge") {
        var cExp = Number(c.examGreetingExpiresAtMs) || 0;
        var cExpired = (cExp > 0 && now > cExp);
        var cTxt = (!cExpired && c.examGreetingText) ? String(c.examGreetingText).trim() : "";
        var cLink = (!cExpired) ? sanitizeAnnouncementUrl(c.examGreetingLinkUrl) : "";
        if (exMode === "custom") {
          finalText = cTxt;
          if (cTxt) badgeLabel = "📋 تنبيه الامتحان";
          activeLinkUrl = cLink;
          activeLinkLabel = String(c.examGreetingLinkLabel || "").trim();
        } else if (exMode === "merge" && cTxt) {
          finalText = baseText ? (cTxt + "   ✦   " + baseText) : cTxt;
          badgeLabel = "📋 تنبيه الامتحان";
          if (cLink) { activeLinkUrl = cLink; activeLinkLabel = String(c.examGreetingLinkLabel || "").trim(); }
        }
      }

      var shouldShow = !!(finalText && finalText.length > 0) && !runtimeState.tickerDismissedByStudent;
      var customBar = document.getElementById("fzCustomTickerBar");

      // نخفي أي شريط إعلان قديم مدمج داخل ملف الامتحان منعاً للتكرار نهائياً
      hideBuiltInAnnouncementBars();
      armBuiltInTickerSuppressor();

      if (!shouldShow) {
        if (customBar) customBar.classList.add("hidden");
        return;
      }

      if (!customBar) {
        customBar = document.createElement("div");
        customBar.id = "fzCustomTickerBar";
        customBar.className = "fz-custom-ticker";
        customBar.innerHTML =
          '<span class="fz-custom-ticker-badge" id="fzCustomTickerBadge">📢 إعلان</span>' +
          '<div class="fz-custom-ticker-track" id="fzCustomTickerTrack"><span class="fz-custom-ticker-text" id="fzCustomTickerText"></span></div>' +
          '<a id="fzCustomTickerLink" class="fz-ticker-link-btn hidden" target="_blank" rel="noopener noreferrer">🔗 افتح الرابط</a>' +
          '<button type="button" id="fzCustomTickerClose" class="fz-ticker-close-btn" title="إخفاء الإعلان" aria-label="إخفاء الإعلان">✕</button>';
        var hero = document.querySelector("header, .hero, .header-card, .topbar");
        if (hero && hero.parentNode) {
          hero.parentNode.insertBefore(customBar, hero.nextSibling);
        } else {
          var cont = document.querySelector(".container, main") || document.body;
          cont.insertBefore(customBar, cont.firstChild);
        }
        var clsBtn = document.getElementById("fzCustomTickerClose");
        if (clsBtn) {
          clsBtn.addEventListener("click", function () {
            runtimeState.tickerDismissedByStudent = true;
            customBar.classList.add("hidden");
          });
        }
      }
      customBar.classList.remove("hidden");
      customBar.style.removeProperty("display");

      var bEl = document.getElementById("fzCustomTickerBadge");
      if (bEl) bEl.textContent = badgeLabel;

      var linkEl = document.getElementById("fzCustomTickerLink");
      if (linkEl) {
        if (activeLinkUrl) {
          linkEl.href = activeLinkUrl;
          linkEl.textContent = activeLinkLabel ? ("🔗 " + activeLinkLabel) : "🔗 افتح الرابط";
          linkEl.classList.remove("hidden");
          linkEl.style.removeProperty("display");
        } else {
          linkEl.classList.add("hidden");
          linkEl.style.display = "none";
        }
      }

      var trackEl = document.getElementById("fzCustomTickerTrack");
      var tSpan = document.getElementById("fzCustomTickerText");
      if (tSpan && trackEl) {
        tSpan.innerHTML = renderColoredMarkup(finalText);
        var speedMode = String(b.greetingSpeed || "slow").toLowerCase();
        var isStatic = (speedMode === "static");
        trackEl.classList.toggle("is-static", isStatic);
        tSpan.classList.toggle("is-static", isStatic);
        tSpan.classList.toggle("is-scroll", !isStatic);
        if (!isStatic) {
          var txtLen = finalText.length;
          var durSec = 28;
          var delaySec = -2.2;
          if (speedMode === "fast") {
            durSec = Math.max(12, Math.round(txtLen * 0.18));
            delaySec = -0.9;
          } else if (speedMode === "medium") {
            durSec = Math.max(20, Math.round(txtLen * 0.28));
            delaySec = -1.6;
          } else {
            durSec = Math.max(30, Math.round(txtLen * 0.42));
            delaySec = -2.5;
          }
          tSpan.style.setProperty("--fz-marquee-dur", durSec + "s");
          tSpan.style.setProperty("--fz-marquee-delay", delaySec + "s");
        } else {
          tSpan.style.removeProperty("--fz-marquee-dur");
          tSpan.style.removeProperty("--fz-marquee-delay");
        }
      }
    }

    // =========================================================================
    // 4.5) محرك ألوان وثيمات الصفحة الداخلية للامتحان (عام + لون لكل صف + لون للامتحان)
    // =========================================================================
    var FAYROZ_THEME_PALETTES = {
      turquoise:  { primary: "#0f766e", accent: "#0d9488", dark: "#115e59", light: "#ccfbf1", bg: "#e6f7f5" },
      royal_blue: { primary: "#1d4ed8", accent: "#2563eb", dark: "#1e3a8a", light: "#dbeafe", bg: "#eff6ff" },
      emerald:    { primary: "#15803d", accent: "#16a34a", dark: "#14532d", light: "#dcfce7", bg: "#ecfdf5" },
      violet:     { primary: "#6d28d9", accent: "#7c3aed", dark: "#4c1d95", light: "#ede9fe", bg: "#f5f3ff" },
      rose:       { primary: "#be123c", accent: "#e11d48", dark: "#881337", light: "#ffe4e6", bg: "#fff1f2" },
      amber:      { primary: "#b45309", accent: "#d97706", dark: "#78350f", light: "#fef3c7", bg: "#fffbeb" },
      sky:        { primary: "#0369a1", accent: "#0284c7", dark: "#0c4a6e", light: "#e0f2fe", bg: "#f0f9ff" },
      slate_navy: { primary: "#1e293b", accent: "#334155", dark: "#0f172a", light: "#e2e8f0", bg: "#f1f5f9" },
      ramadan:    { primary: "#1e1b4b", accent: "#b45309", dark: "#172554", light: "#fef3c7", bg: "#fffbeb" },
      eid:        { primary: "#7c3aed", accent: "#db2777", dark: "#5b21b6", light: "#fae8ff", bg: "#fdf4ff" },
      exam_night: { primary: "#0f172a", accent: "#1d4ed8", dark: "#020617", light: "#dbeafe", bg: "#eef2ff" }
    };

    function hexToSoftTint(hex, fallback) {
      try {
        var h = String(hex || "").replace("#", "").trim();
        if (h.length === 3) h = h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
        if (h.length !== 6) return fallback || "#f1f5f9";
        var r = parseInt(h.slice(0, 2), 16);
        var g = parseInt(h.slice(2, 4), 16);
        var b = parseInt(h.slice(4, 6), 16);
        // مزج 90% أبيض + 10% من اللون لعمل خلفية مريحة جداً للعين
        var rr = Math.round(r * 0.14 + 255 * 0.86);
        var gg = Math.round(g * 0.14 + 255 * 0.86);
        var bb = Math.round(b * 0.14 + 255 * 0.86);
        return "rgb(" + rr + "," + gg + "," + bb + ")";
      } catch (e) { return fallback || "#f1f5f9"; }
    }

    function resolveActiveColorPalette() {
      var b = runtimeState.brandingDoc || {};
      var c = runtimeState.catalogDoc || {};
      var gIdNorm = detectGradeIdSmart(gradeId || (c && c.gradeId));

      function buildFromSpec(themeKey, customObj) {
        if (themeKey === "custom" && customObj && customObj.primary) {
          var p = customObj.primary;
          var ac = customObj.accent || p;
          var bg = customObj.bg || hexToSoftTint(p, "#f1f5f9");
          return { primary: p, accent: ac, dark: p, light: hexToSoftTint(p, "#e2e8f0"), bg: bg };
        }
        if (themeKey && FAYROZ_THEME_PALETTES[themeKey]) return FAYROZ_THEME_PALETTES[themeKey];
        return null;
      }

      // 1) أولوية 1: لون خاص بهذا الامتحان
      if (c.examTheme && c.examTheme !== "inherit") {
        var palEx = buildFromSpec(c.examTheme, c.examCustomColors);
        if (palEx) return palEx;
      }

      // 2) أولوية 2: لون خاص بهذا الصف الدراسي
      if (gIdNorm && b.gradeThemes && typeof b.gradeThemes === "object" && b.gradeThemes[gIdNorm]) {
        var gt = b.gradeThemes[gIdNorm];
        var palGr = typeof gt === "string"
          ? buildFromSpec(gt, null)
          : buildFromSpec(gt.theme || "custom", gt);
        if (palGr) return palGr;
      }

      // 3) أولوية 3: الثيم أو اللون العام المختار من لوحة التحكم
      var palGlobal = buildFromSpec(b.theme, b.customColors);
      return palGlobal || null;
    }

    function applyExamColorTheme() {
      var pal = resolveActiveColorPalette();
      var tag = document.getElementById("fzDynamicThemeStyle");
      if (!pal) {
        if (tag && tag.parentNode) tag.parentNode.removeChild(tag);
        return;
      }
      if (!tag) {
        tag = document.createElement("style");
        tag.id = "fzDynamicThemeStyle";
        document.head.appendChild(tag);
      }
      var p = pal.primary, ac = pal.accent, dk = pal.dark || p, lt = pal.light || "#e2e8f0", bg = pal.bg || "#f1f5f9";
      tag.textContent = [
        ":root { --primary:" + p + " !important; --primary-dark:" + dk + " !important; --primary-light:" + lt + " !important; --accent:" + ac + " !important; }",
        "body:not(.fz-dark) { background: linear-gradient(180deg, " + bg + " 0%, #f1f5f9 340px, #f1f5f9 100%) !important; }",
        "header, .hero, .header-card, .topbar { background: linear-gradient(135deg, " + p + " 0%, " + ac + " 58%, " + dk + " 100%) !important; }",
        "#startBtn, .btn-primary, .next-btn, .submit-btn, .start-btn, button.btn-main { background: linear-gradient(135deg, " + p + ", " + ac + ") !important; border-color:" + p + " !important; }",
        ".progress-fill, #progressFill, #progressBar, .bar-fill { background: linear-gradient(90deg, " + p + ", " + ac + ") !important; }",
        ".q-badge, .q-num, .question-badge, .lesson-tag { background:" + lt + " !important; color:" + dk + " !important; border-color:" + p + " !important; }",
        "body:not(.fz-dark) .option.selected, body:not(.fz-dark) .opt.selected, body:not(.fz-dark) .option-btn.selected, body:not(.fz-dark) .opt-card.selected, body:not(.fz-dark) label.opt-label.selected { border-color:" + p + " !important; background:" + lt + " !important; color:" + dk + " !important; }",
        "body:not(.fz-dark) .fz-comfort-bar { background:" + bg + " !important; border-color:" + p + " !important; color:" + dk + " !important; }",
        "body:not(.fz-dark) .fz-cbtn { border-color:" + p + " !important; color:" + dk + " !important; }",
        "body:not(.fz-dark) .fz-font-group { border-color:" + p + " !important; }",
        "body:not(.fz-dark) .fz-font-lbl { color:" + dk + " !important; }",
        "body:not(.fz-dark) .fz-cbtn.active { background:" + p + " !important; color:#fff !important; }",
        ".fz-custom-ticker { border-color:" + p + " !important; background:linear-gradient(135deg," + bg + ",#ffffff) !important; }",
        ".fz-custom-ticker-badge, .fz-ticker-link-btn { background:linear-gradient(135deg," + p + "," + ac + ") !important; }",
        ".fz-custom-ticker-text { color:" + dk + " !important; }"
      ].join("\n");
    }

    // بوابة رمز دخول الحصة (PIN) الاختيارية قبل بدء الامتحان
    function enforceExamAccessPin(pinCode) {
      var cleanPin = normCodeKey(pinCode);
      if (!cleanPin) return;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return; } catch (e) {}
      if (teacherMaster.active) return;
      var unlockKey = "fz_pin_unlocked_" + examId + "_" + cleanPin;
      if (!isTeacherStudentSim) {
        try { if (sessionStorage.getItem(unlockKey) === "1") return; } catch (e) {}
      }
      if (document.getElementById("fzPinGateBackdrop")) return;

      var wrap = document.createElement("div");
      wrap.id = "fzPinGateBackdrop";
      wrap.className = "fz-pin-backdrop";
      var teacherHintHtml = isTeacherStudentSim
        ? ('<div style="background:#eef2ff;color:#3730a3;border:1px solid #a5b4fc;border-radius:10px;padding:6px 10px;font-size:0.8rem;font-weight:900;margin-bottom:8px;">🧪 تلميح للمعلم: رمز الدخول المضبوط هو (<span dir="ltr">' + escapeSafe(String(pinCode).trim()) + '</span>)</div>')
        : "";
      wrap.innerHTML =
        '<div class="fz-pin-card">' +
          '<div class="fz-pin-ico">🔑</div>' +
          '<h3 style="color:#0f766e;font-size:1.15rem;font-weight:900;margin-bottom:6px;">الاختبار محمي برمز دخول الحصة</h3>' +
          '<p style="color:#475569;font-size:0.88rem;font-weight:700;line-height:1.6;margin-bottom:8px;">أدخل رمز الدخول (PIN) الذي أعلنه المعلم لفتح الاختبار.</p>' +
          teacherHintHtml +
          '<input type="text" id="fzPinInput" class="fz-pin-input" placeholder="أدخل الرمز هنا..." autocomplete="off" />' +
          '<div id="fzPinErr" style="color:#dc2626;font-size:0.83rem;font-weight:800;margin-bottom:8px;display:none;">❌ الرمز غير صحيح! تأكد من الرمز وحاول مرة أخرى.</div>' +
          '<button type="button" id="fzPinSubmitBtn" class="fz-pin-btn">🔓 فتح الاختبار الآن</button>' +
        '</div>';
      document.body.appendChild(wrap);

      var inp = document.getElementById("fzPinInput");
      var err = document.getElementById("fzPinErr");
      var btn = document.getElementById("fzPinSubmitBtn");
      function verifyPin() {
        var entered = normCodeKey(inp.value);
        if (entered === cleanPin) {
          try { sessionStorage.setItem(unlockKey, "1"); } catch (e) {}
          if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
        } else {
          err.style.display = "block";
          inp.classList.add("fz-code-error-ring");
          playWarningBeep();
          inp.focus();
        }
      }
      btn.addEventListener("click", verifyPin);
      inp.addEventListener("keydown", function (ev) { if (ev.key === "Enter") verifyPin(); });
      setTimeout(function () { try { inp.focus(); } catch (e) {} }, 120);
    }

    // =========================================================================
    // 5) نظام مكافحة الغش المطور (V10):
    //    - تنبيه خفيف استباقي قبل سحب شريط الإشعارات / إنزال الصفحة وقبل بدء الامتحان
    //    - تايمر مهلة عودة مضبوط بالثواني (تمنع الظلم من اللمسة العابرة وتحسب مدة الغياب بدقة)
    //    - قفل موحّد بين visibilitychange و blur لمنع التكرار المزدوج
    //    - تسجيل لحظي في Firestore بالمربع الأحمر + مدة الغياب بالثواني
    // =========================================================================
    function isExamActiveNow() {
      var es = document.getElementById("examScreen");
      if (!es || es.classList.contains("hidden")) return false;
      try {
        if (window.getComputedStyle && window.getComputedStyle(es).display === "none") return false;
      } catch (eC) {}
      // في وضع «تجربة كطالب حقيقية» يجب أن يعمل نظام مكافحة الغش والرسائل بالكامل
      if (isTeacherStudentSim) return true;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return false; } catch (e) {}
      return true;
    }

    function updateLiveAntiCheatBadge() {
      var pill = document.getElementById("fzShieldStatusPill");
      var gTxt = antiCheat.graceSeconds > 0 ? (" • مهلة " + antiCheat.graceSeconds + "ث") : " • فوري";
      if (pill) {
        if (!antiCheat.enabled) {
          if (isTeacherStudentSim) {
            pill.style.display = "inline-flex";
            pill.textContent = "⚠️ الغش متوقف";
            pill.title = "مكافحة الغش متوقفة في إعدادات هذا الامتحان (" + FZ_RUNTIME_VERSION + ")";
            pill.className = "fz-shield-pill danger";
          } else {
            pill.style.display = "none";
          }
        } else {
          pill.style.display = "inline-flex";
          pill.textContent = "🛡️ حماية " + antiCheat.count + "/" + antiCheat.maxWarnings;
          pill.title = "الحماية " + FZ_RUNTIME_VERSION + " مفعّلة • مخالفات " + antiCheat.count + "/" + antiCheat.maxWarnings + gTxt;
          pill.className = "fz-shield-pill" + (antiCheat.count >= antiCheat.maxWarnings ? " danger" : (antiCheat.count > 0 ? " warn" : ""));
        }
      }
      var subEl = document.getElementById("fzMasterModeSub");
      if (subEl && isTeacherStudentSim) {
        subEl.textContent = antiCheat.enabled
          ? ("(تجربة طالب حقيقية " + FZ_RUNTIME_VERSION + " • 🛡️ الغش مفعّل: " + antiCheat.count + "/" + antiCheat.maxWarnings + gTxt + ")")
          : ("(⚠️ تنبيه: مكافحة الغش مغلقة في إعدادات هذا الامتحان — فعّلها من ⚙️ تحكم الاختبار ← الحماية)");
      }
    }

    function mountPreStartAntiCheatNote() {
      var sb = document.getElementById("startBtn") || document.querySelector('button[id*="start" i]');
      if (!sb || !sb.parentNode) return;
      var old = document.getElementById("fzPreStartNote");
      if (!antiCheat.enabled) {
        if (old && old.parentNode) old.parentNode.removeChild(old);
        return;
      }
      if (!old) {
        old = document.createElement("div");
        old.id = "fzPreStartNote";
        old.className = "fz-prestart-note";
        sb.parentNode.insertBefore(old, sb);
      }
      var gracePart = antiCheat.graceSeconds > 0
        ? (" (مهلة العودة: <strong>" + antiCheat.graceSeconds + " ثوانٍ</strong>)")
        : " (رصد فوري)";
      old.innerHTML =
        "🛡️ <strong>تنبيه الحماية (" + FZ_RUNTIME_VERSION + "):</strong> ممنوع الخروج أو تقسيم الشاشة أو فتح نافذة عائمة أو سحب الإشعارات أو الضغط المطوّل أثناء الامتحان" +
        gracePart + " — الحد الأقصى <strong>" + antiCheat.maxWarnings + "</strong> وبعدها يُغلق الامتحان تلقائياً.";
    }

    function detectCurrentQuestionNum() {
      try {
        var sels = ["#qCounter", "#qNum", "#questionCounter", "#progressText", ".q-counter", ".q-badge"];
        for (var i = 0; i < sels.length; i++) {
          var el = document.querySelector(sels[i]);
          if (el && el.textContent) {
            var m = el.textContent.replace(/[٠-٩]/g, function (d) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(d)); }).match(/\d+/);
            if (m) return parseInt(m[0], 10);
          }
        }
      } catch (e) {}
      return 0;
    }

    function pushCheatTelemetryToCloud(isLockedNow) {
      try {
        captureActiveStudentIdentity();
        var sKey = runtimeState.activeStudentKey;
        if (!sKey || !examId || typeof firebase === "undefined" || !firebase.apps.length) return;
        var fdb = firebase.firestore();
        var docId = examId + "__" + sKey;
        var lastEntry = antiCheat.log.length ? antiCheat.log[antiCheat.log.length - 1] : null;
        var payload = {
          cheatAttempts: antiCheat.totalAttempts,
          tabSwitches: Math.max(antiCheat.tabSwitches, antiCheat.count),
          copyAttempts: antiCheat.copyAttempts,
          blurAttempts: antiCheat.blurAttempts,
          splitAttempts: antiCheat.splitAttempts || 0,
          totalAwaySeconds: antiCheat.totalAwaySeconds || 0,
          cheatLocked: !!(isLockedNow || antiCheat.locked),
          lastCheatAtMs: lastEntry ? lastEntry.ts : Date.now(),
          lastCheatType: lastEntry ? lastEntry.type : "محاولة غش",
          lastCheatQNum: lastEntry ? (lastEntry.qNum || 0) : 0,
          cheatLog: antiCheat.log.slice(-25),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        };
        if (isTeacherStudentSim) payload.isTeacherTest = true;
        fdb.collection(cols.submissions).doc(docId).set(payload, { merge: true }).catch(function () {});
      } catch (e) {}
    }

    function triggerAutoLockByCheating(reasonText) {
      if (antiCheat.locked) return;
      antiCheat.locked = true;
      try {
        flushCurrentDomChoiceBeforeExpiry();
        restoreDroppedLiveAnswersIntoState();
      } catch (eSaveC) {}
      updateLiveAntiCheatBadge();
      pushCheatTelemetryToCloud(true);
      try {
        if (typeof finishExam === "function") {
          finishExam(reasonText);
        }
      } catch (e) {}
      setTimeout(function () { pushCheatTelemetryToCloud(true); }, 1500);
    }

    function recordCheatIncident(kind, label, countsTowardLock, awaySecVal) {
      var now = Date.now();
      antiCheat.totalAttempts++;
      if (kind === "tab_leave") antiCheat.tabSwitches++;
      else if (kind === "blur_split") { antiCheat.blurAttempts++; antiCheat.tabSwitches++; }
      else if (kind === "split_screen" || kind === "fullscreen_exit") { antiCheat.splitAttempts++; antiCheat.tabSwitches++; }
      else if (kind === "copy" || kind === "contextmenu" || kind === "screenshot" || kind === "paste") antiCheat.copyAttempts++;

      var qNum = detectCurrentQuestionNum();
      var fullLabel = awaySecVal && awaySecVal > 0 ? (label + " (غاب " + awaySecVal + "ث)") : label;
      antiCheat.log.push({
        ts: now,
        timeStr: new Date(now).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
        kind: kind,
        type: fullLabel,
        awaySec: awaySecVal || 0,
        qNum: qNum
      });
      if (antiCheat.log.length > 25) antiCheat.log = antiCheat.log.slice(-25);

      if (countsTowardLock) antiCheat.count++;
      updateLiveAntiCheatBadge();
      pushCheatTelemetryToCloud(antiCheat.locked);

      if (countsTowardLock && antiCheat.count >= antiCheat.maxWarnings && !antiCheat.locked) {
        triggerAutoLockByCheating("🚫 إغلاق تلقائي لمحاولة الغش (" + fullLabel + " — تكرار " + antiCheat.count + " مرات)");
        return true;
      }
      return false;
    }

    function showPreDropSoftWarning(reasonText) {
      var now = Date.now();
      if (now - antiCheat.lastSoftWarnTs < 3500) return;
      antiCheat.lastSoftWarnTs = now;
      playSoftTapBeep();
      var gNote = antiCheat.graceSeconds > 0
        ? (" (المهلة " + antiCheat.graceSeconds + "ث فقط)")
        : " (رصد فوري)";
      showSoftWarningToast("⚠️ تنبيه خفيف: " + reasonText + " سيُحتسب محاولة غش ويُغلق الامتحان" + gNote + "!", 3000);
    }

    // مستشعر استباقي قبل سحب شريط الإشعارات / إنزال الصفحة + مستشعر الضغط المطوّل على الأسئلة للموبايل (Android/iOS)
    (function attachPreDropWarningSensors() {
      var topTouchStartY = null;
      var topTouchStartX = null;
      var longPressTimer = null;
      var lpStartX = 0;
      var lpStartY = 0;

      function cancelLongPress() {
        if (longPressTimer) {
          clearTimeout(longPressTimer);
          longPressTimer = null;
        }
      }

      function isInteractiveTouchTarget(el) {
        if (!el || !el.closest) return false;
        // نستثني حقول الكتابة والأزرار التنقلية فقط — أما نص السؤال وأزرار الاختيارات فنرصد عليها الضغط المطوّل!
        if (el.closest("input, textarea, select, a, .fz-comfort-bar, .fz-sim-bar, #fzTeacherMasterFab, #fzCheatModal, #nextBtn, #prevBtn, #submitBtn, #finishBtn, .nav-btn, .submit-btn, .next-btn, .prev-btn")) {
          return true;
        }
        return false;
      }

      document.addEventListener("touchstart", function (e) {
        cancelLongPress();
        if (!antiCheat.enabled || !isExamActiveNow()) { topTouchStartY = null; return; }
        var t = e.touches && e.touches[0];
        if (!t) return;
        // 1) لمس قريب من أعلى الشاشة (سحب الإشعارات) أو عند أعلى الصفحة
        if (t.clientY <= 145 || window.scrollY <= 16) {
          topTouchStartY = t.clientY;
          topTouchStartX = t.clientX;
        } else {
          topTouchStartY = null;
        }

        // 2) رصد الضغط المطوّل بالإصبع (450ms) على السؤال أو الاختيارات لمحاولة النسخ على أندرويد وآيفون
        var esEl = document.getElementById("examScreen");
        if (esEl && e.target && esEl.contains(e.target) && !isInteractiveTouchTarget(e.target)) {
          lpStartX = t.clientX;
          lpStartY = t.clientY;
          longPressTimer = setTimeout(function () {
            longPressTimer = null;
            if (!antiCheat.enabled || !isExamActiveNow()) return;
            var now = Date.now();
            if (now - antiCheat.lastCopyTs < 2500) return;
            antiCheat.lastCopyTs = now;
            playWarningBeep();
            var lockedNow = recordCheatIncident("contextmenu", "ضغط مطوّل على السؤال لمحاولة النسخ", antiCheat.lockOnCopy, 0);
            if (lockedNow) {
              showCheatWarningModal("🚫 تم إغلاق الامتحان تلقائياً!", "تكررت محاولات النسخ والضغط المطوّل، فتم إنهاء الامتحان تلقائياً وتسجيل المخالفة في تقريرك.", true);
            } else {
              showQuickRedToast("🚨 ممنوع النسخ! تم رصد ضغط مطوّل على السؤال وتسجيلها في تقريرك لدى المعلم (" + antiCheat.count + "/" + antiCheat.maxWarnings + ")");
            }
          }, 450);
        }
      }, { passive: true });

      document.addEventListener("touchmove", function (e) {
        var t = e.touches && e.touches[0];
        if (!t) return;
        if (longPressTimer) {
          if (Math.abs(t.clientX - lpStartX) > 14 || Math.abs(t.clientY - lpStartY) > 14) {
            cancelLongPress();
          }
        }
        if (topTouchStartY === null || !antiCheat.enabled || !isExamActiveNow()) return;
        var dy = t.clientY - topTouchStartY;
        var dx = Math.abs(t.clientX - (topTouchStartX || 0));
        if (dy > 14 && dy > dx && (topTouchStartY <= 145 || window.scrollY <= 12)) {
          topTouchStartY = null;
          showPreDropSoftWarning("سحب شريط الإشعارات أو إنزال الصفحة");
        }
      }, { passive: true });

      document.addEventListener("touchend", function () { topTouchStartY = null; cancelLongPress(); }, { passive: true });
      document.addEventListener("touchcancel", function () { topTouchStartY = null; cancelLongPress(); }, { passive: true });

      // على الكمبيوتر: عند صعود الماوس نحو شريط التبويبات للخروج
      document.addEventListener("mouseleave", function (e) {
        if (!antiCheat.enabled || !isExamActiveNow()) return;
        if (e.clientY <= 6) {
          showPreDropSoftWarning("الخروج من نافذة الامتحان أو تبديل التبويب");
        }
      });
    })();

    // محرك موحّد للخروج وتايمر المهلة (يمنع الازدواجية بين blur و visibilitychange ويحسب مدة الغياب بدقة)
    function startAwayEpisode(kind, label) {
      if (!antiCheat.enabled || !isExamActiveNow()) return;
      var es = document.getElementById("examScreen");
      if (es) es.classList.add("fz-blur-shield");

      if (antiCheat.awayActive) {
        // ترقية النوع لو بدأ بـ blur ثم أخفى الصفحة
        if (kind === "tab_leave") {
          antiCheat.awayKind = "tab_leave";
          antiCheat.awayLabel = label;
        }
        return;
      }

      antiCheat.awayActive = true;
      antiCheat.awayStartTs = Date.now();
      antiCheat.awayKind = kind;
      antiCheat.awayLabel = label;
      antiCheat.awayCounted = false;
      antiCheat.lastHideTs = antiCheat.awayStartTs;

      if (antiCheat.awayTimerId) {
        clearTimeout(antiCheat.awayTimerId);
        antiCheat.awayTimerId = null;
      }

      var graceMs = Math.max(0, Number(antiCheat.graceSeconds) || 0) * 1000;
      if (graceMs <= 0) {
        antiCheat.awayCounted = true;
        recordCheatIncident(kind, label, true, 0);
      } else {
        antiCheat.awayTimerId = setTimeout(function () {
          antiCheat.awayTimerId = null;
          if (!antiCheat.awayActive || antiCheat.awayCounted || !isExamActiveNow()) return;
          antiCheat.awayCounted = true;
          var elapsed = Math.max(1, Math.round((Date.now() - antiCheat.awayStartTs) / 1000));
          recordCheatIncident(antiCheat.awayKind || kind, antiCheat.awayLabel || label, true, elapsed);
        }, graceMs);
      }
    }

    function endAwayEpisode() {
      var es = document.getElementById("examScreen");
      if (es) es.classList.remove("fz-blur-shield");
      if (!antiCheat.awayActive) return;

      if (antiCheat.awayTimerId) {
        clearTimeout(antiCheat.awayTimerId);
        antiCheat.awayTimerId = null;
      }

      var awayMs = Math.max(0, Date.now() - antiCheat.awayStartTs);
      var awaySec = Math.max(1, Math.round(awayMs / 1000));
      var awaySecFloat = (awayMs / 1000).toFixed(1);
      var kind = antiCheat.awayKind || "tab_leave";
      var label = antiCheat.awayLabel || "خروج من صفحة الامتحان";
      var graceMs = Math.max(0, Number(antiCheat.graceSeconds) || 0) * 1000;
      var wasCounted = antiCheat.awayCounted;

      antiCheat.awayActive = false;
      antiCheat.awayCounted = false;

      // 1) إذا عاد الطالب قبل انتهاء تايمر المهلة ولم يُحتسب عليه إنذار → رسالة خفيفة فقط بدون قفل أو خصم!
      if (!wasCounted && graceMs > 0 && awayMs < graceMs) {
        if (isExamActiveNow()) {
          playSoftTapBeep();
          showSoftWarningToast(
            "⚠️ تنبيه خفيف: عدت خلال (" + awaySecFloat + " ث) — البقاء خارج الصفحة أكثر من " + antiCheat.graceSeconds + " ثوانٍ يُحتسب محاولة غش!",
            3800
          );
        }
        return;
      }

      // 2) إذا تجاوز المهلة (حتى لو جمّد الموبايل التايمر في الخلفية) ولم يُسجّل بعد → نسجّله الآن بدقة
      antiCheat.totalAwaySeconds = (antiCheat.totalAwaySeconds || 0) + awaySec;
      if (!wasCounted) {
        recordCheatIncident(kind, label, true, awaySec);
      } else if (antiCheat.log.length) {
        // تحديث مدة الغياب النهائية لآخر سجل في السحابة
        var lastEv = antiCheat.log[antiCheat.log.length - 1];
        if (lastEv && (lastEv.kind === "tab_leave" || lastEv.kind === "blur_split")) {
          lastEv.awaySec = awaySec;
          lastEv.type = label + " (غاب " + awaySec + "ث)";
          pushCheatTelemetryToCloud(antiCheat.locked);
        }
      }

      // 3) عرض التحذير أو إشعار الإغلاق التلقائي
      if (antiCheat.locked) {
        playWarningBeep();
        var lockBody = (antiCheat.lockMsg && antiCheat.lockMsg.trim())
          ? renderColoredMarkup(antiCheat.lockMsg.replace(/\{count\}/g, String(antiCheat.count)).replace(/\{max\}/g, String(antiCheat.maxWarnings)))
          : ("تكرر خروجك من صفحة الامتحان (<strong>" + antiCheat.count + " مرات</strong> — آخر غياب <strong>" + awaySec + " ثانية</strong>)، فتم إنهاء الامتحان تلقائياً وتسليم إجاباتك الحالية ولن تتمكن من فتحه مجدداً إلا بإذن المعلم.");
        showCheatWarningModal("🚫 تم إغلاق الامتحان تلقائياً!", lockBody, true);
      } else if (antiCheat.count > 0 && isExamActiveNow()) {
        playWarningBeep();
        var rem = Math.max(0, antiCheat.maxWarnings - antiCheat.count);
        var warnBody = (antiCheat.warningMsg && antiCheat.warningMsg.trim())
          ? renderColoredMarkup(antiCheat.warningMsg.replace(/\{count\}/g, String(antiCheat.count)).replace(/\{max\}/g, String(antiCheat.maxWarnings)).replace(/\{rem\}/g, String(rem)))
          : ("تم رصد خروجك من صفحة الامتحان لمدة <strong>" + awaySec + " ثانية</strong> وتسجيلها في تقريرك!<br/><strong>تنبيه هام:</strong> لو تكرر الخروج " +
             (rem === 1 ? "<strong>مرة واحدة أخرى</strong>" : "<strong>" + rem + " مرات أخرى</strong>") +
             " سيتم <strong>إغلاق الامتحان فوراً</strong> وتسليم إجاباتك الحالية.");
        showCheatWarningModal("🚨 تحذير محاولة غش (" + antiCheat.count + " من " + antiCheat.maxWarnings + ")", warnBody, false);
      }
    }

    // حماية منع النسخ والقص والضغط المطوّل وتسجيلها كمحاولة غش
    var examScreenEl = document.getElementById("examScreen");
    if (examScreenEl) {
      examScreenEl.addEventListener("contextmenu", function (e) {
        e.preventDefault();
        if (!antiCheat.enabled || !isExamActiveNow()) return;
        var now = Date.now();
        if (now - antiCheat.lastCopyTs < 3000) return;
        antiCheat.lastCopyTs = now;
        playWarningBeep();
        var lockedNow = recordCheatIncident("contextmenu", "ضغط مطوّل / قائمة النسخ", antiCheat.lockOnCopy, 0);
        if (lockedNow) {
          showCheatWarningModal("🚫 تم إغلاق الامتحان تلقائياً!", "تكررت محاولات النسخ والغش، فتم إنهاء الامتحان تلقائياً وتسجيل المخالفة في تقريرك.", true);
        } else {
          showQuickRedToast("🚨 تم رصد محاولة نسخ/ضغط مطوّل وتسجيلها في تقريرك لدى المعلم!");
        }
      });

      examScreenEl.addEventListener("copy", function (e) {
        if (e.target && (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT")) return;
        e.preventDefault();
        if (!antiCheat.enabled || !isExamActiveNow()) return;
        var now = Date.now();
        if (now - antiCheat.lastCopyTs < 2000) return;
        antiCheat.lastCopyTs = now;
        playWarningBeep();
        var lockedNow = recordCheatIncident("copy", "محاولة نسخ السؤال", antiCheat.lockOnCopy, 0);
        if (lockedNow) {
          showCheatWarningModal("🚫 تم إغلاق الامتحان تلقائياً!", "تم إغلاق الامتحان تلقائياً لتكرار محاولات النسخ والغش.", true);
        } else {
          showCheatWarningModal(
            "🚨 تم رصد محاولة نسخ/نقل!",
            "ممنوع نسخ الأسئلة أثناء الامتحان.<br/><strong>تنبيه:</strong> تم تسجيل هذه المحاولة في لوحة المعلم وسيظهر بجانب اسمك <strong>«🚨 حاول الغش»</strong>.",
            false
          );
        }
      });

      examScreenEl.addEventListener("cut", function (e) {
        if (e.target && (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT")) return;
        e.preventDefault();
      });

      examScreenEl.addEventListener("dragstart", function (e) {
        if (!antiCheat.enabled || !isExamActiveNow()) return;
        e.preventDefault();
      });

      examScreenEl.addEventListener("paste", function (e) {
        if (!antiCheat.enabled || !antiCheat.blockEssayPaste || !isExamActiveNow()) return;
        e.preventDefault();
        var nowP = Date.now();
        if (nowP - antiCheat.lastCopyTs < 2000) return;
        antiCheat.lastCopyTs = nowP;
        playWarningBeep();
        var lockedP = recordCheatIncident("paste", "محاولة لصق إجابة جاهزة (Paste)", antiCheat.lockOnCopy, 0);
        if (lockedP) {
          showCheatWarningModal("🚫 تم إغلاق الامتحان تلقائياً!", "تكررت محاولات النسخ واللصق، فتم إنهاء الامتحان تلقائياً.", true);
        } else {
          showQuickRedToast("🚫 ممنوع لصق الإجابات الجاهزة! اكتب إجابتك بنفسك (تم تسجيل المحاولة)");
        }
      });

      // محرك التمرير الذكي التلقائي: يرفع الصفحة تلقائياً عند بدء الامتحان وعند الانتقال لكل سؤال ليقف من أول شريط السؤال والاختيارات
      // مع بقاء الهيدر فوقه متاحاً بالكامل متى أراد الطالب التمرير لأعلى لرؤيته
      var origWindowScrollTo = (typeof window.scrollTo === "function") ? window.scrollTo.bind(window) : null;

      function getExamQuestionScrollTargetY() {
        var es = document.getElementById("examScreen");
        if (!es) return 0;
        var simBar = document.getElementById("fzTeacherSimBar");
        var topPad = 6;
        if (simBar && simBar.offsetHeight > 0) {
          try {
            if (window.getComputedStyle(simBar).display !== "none") topPad = simBar.offsetHeight + 10;
          } catch (e) {}
        }
        var vpH = (window.visualViewport && window.visualViewport.height) || window.innerHeight || document.documentElement.clientHeight || 660;
        var topbar = es.querySelector(".exam-topbar, .exam-header, .top-meta");
        var qCard = es.querySelector(".q-card, .question-card");
        var navBar = es.querySelector(".nav-bar, .nav-btns, .exam-nav");
        var heroEl = document.querySelector("header, .hero, .header-card, .topbar");
        var minYBelowHero = 0;
        if (heroEl && heroEl.offsetHeight > 0) {
          try {
            if (window.getComputedStyle(heroEl).display !== "none") {
              minYBelowHero = Math.max(0, Math.round(heroEl.getBoundingClientRect().bottom + window.scrollY + 4));
            }
          } catch (eH) {}
        }

        var blockTopAbs = Math.round(es.getBoundingClientRect().top + window.scrollY);
        var blockBottomAbs = blockTopAbs + (es.offsetHeight || 0);

        if (qCard && topbar) {
          var qRect = qCard.getBoundingClientRect();
          var qTopAbs = qRect.top + window.scrollY;
          var tbGap = 7;
          try {
            var mb = parseFloat(window.getComputedStyle(topbar).marginBottom);
            if (!isNaN(mb) && mb >= 0) tbGap = mb;
          } catch (e) {}
          blockTopAbs = Math.max(0, Math.round(qTopAbs - topbar.offsetHeight - tbGap));
          blockBottomAbs = Math.round(qRect.bottom + window.scrollY);
          if (navBar && navBar.offsetHeight > 0) {
            var navBot = Math.round(navBar.getBoundingClientRect().bottom + window.scrollY);
            if (navBot > blockBottomAbs) blockBottomAbs = navBot;
          }
        } else if (qCard) {
          var qR2 = qCard.getBoundingClientRect();
          blockTopAbs = Math.max(0, Math.round(qR2.top + window.scrollY));
          blockBottomAbs = Math.round(qR2.bottom + window.scrollY);
        }

        var blockH = Math.max(120, blockBottomAbs - blockTopAbs);
        var availH = Math.max(200, vpH - topPad);
        var alignedTopY = Math.max(minYBelowHero, blockTopAbs - topPad);

        // V39: التعرف التلقائي على أبعاد الشاشة وتوسيط السؤال والاختيارات في منتصف الشاشة بالضبط
        if (blockH < availH - 20) {
          var centerOffset = Math.floor((availH - blockH) / 2);
          var centeredY = Math.round(blockTopAbs - topPad - centerOffset);
          return Math.max(minYBelowHero, Math.min(alignedTopY, centeredY));
        }
        return alignedTopY;
      }

      function scrollToExamQuestionStart(behavior) {
        if (!isExamActiveNow() || !origWindowScrollTo) return;
        document.body.classList.add("fz-exam-running");
        var targetY = getExamQuestionScrollTargetY();
        try {
          origWindowScrollTo({ top: targetY, left: 0, behavior: behavior || "smooth" });
        } catch (e) {
          try { origWindowScrollTo(0, targetY); } catch (e2) {}
        }
      }

      // اعتراض window.scrollTo(top: 0) القادم من ملفات الامتحان عند البدء / التالي / السابق وتوجيهه لبداية السؤال تلقائياً
      if (origWindowScrollTo && !window.__fzSmartScrollPatched) {
        window.__fzSmartScrollPatched = true;
        window.scrollTo = function (arg1, arg2) {
          try {
            if (isExamActiveNow()) {
              var reqTop = null;
              var reqBeh = "smooth";
              if (arg1 && typeof arg1 === "object") {
                reqTop = Number(arg1.top);
                if (arg1.behavior) reqBeh = arg1.behavior;
              } else if (typeof arg2 === "number") {
                reqTop = arg2;
                reqBeh = "auto";
              }
              if (reqTop !== null && !isNaN(reqTop) && reqTop <= 12) {
                scrollToExamQuestionStart(reqBeh);
                return;
              }
            }
          } catch (e) {}
          return origWindowScrollTo.apply(window, arguments);
        };
      }

      // ضمان التركيز على بداية السؤال أيضاً عند الضغط على التالي / السابق / خريطة الأسئلة في أي قالب امتحان
      examScreenEl.addEventListener("click", function (ev) {
        if (!isExamActiveNow()) return;
        var t = ev.target && ev.target.closest ? ev.target.closest("#nextBtn, #prevBtn, .next-btn, .prev-btn, .q-dot, #qMapGrid button") : null;
        if (t) {
          setTimeout(function () {
            scrollToExamQuestionStart("smooth");
            checkAndShowProgressEncouragement();
          }, 55);
        }
      });
      var __lastCenteredQText = "";
      if (typeof MutationObserver !== "undefined") {
        var qAutoCenterObs = new MutationObserver(function () {
          if (!isExamActiveNow()) return;
          var qElNow = examScreenEl.querySelector("#questionText, #qText, .question-text, .q-text");
          var curT = qElNow ? String(qElNow.textContent || "").trim().slice(0, 60) : "";
          if (curT && curT !== __lastCenteredQText) {
            // V46: التنقل العادي بين الأسئلة لا يُعتبر انتهاء وقت أبداً (فقط انتهاء المؤقت الحقيقي هو من يوسم السؤال بانتهاء الوقت)
            var prevViewed = runtimeState.lastViewedQ;
            var curNowObj = getCurrentQuestionObjectAndIdx();
            if (prevViewed && prevViewed.q && (!curNowObj.q || String(curNowObj.q.id) !== String(prevViewed.q.id))) {
              runtimeState.currentScreenClickedAnyOpt = !!(curNowObj && curNowObj.q && hasStudentAnsweredQuestion(curNowObj.q));
            }
            if (curNowObj && curNowObj.q && curNowObj.q.id !== undefined) {
              runtimeState.lastViewedQ = { q: curNowObj.q, idx: curNowObj.idx, sid: String(curNowObj.q.id) };
            }
            __lastCenteredQText = curT;
            setTimeout(function () {
              scrollToExamQuestionStart("smooth");
              checkAndShowProgressEncouragement();
            }, 60);
          }
        });
        qAutoCenterObs.observe(examScreenEl, { childList: true, subtree: true, characterData: true });
      }
      window.addEventListener("orientationchange", function () {
        if (isExamActiveNow()) setTimeout(function () { scrollToExamQuestionStart("auto"); }, 350);
      });

      // تفعيل منع pull-to-refresh + العلامة المائية + التمرير التلقائي للسؤال عند فتح الامتحان
      if (typeof MutationObserver !== "undefined") {
        var __wasRunningExam = false;
        var runObs = new MutationObserver(function () {
          var runningNow = isExamActiveNow();
          document.body.classList.toggle("fz-exam-running", runningNow);
          if (runningNow && !__wasRunningExam) {
            armLiveKickListener();
            setTimeout(function () { syncLiveAnswersSnapshotToCloud(true); }, 1800);
            if (!runtimeState.examStartedEncouraged) {
              runtimeState.examStartedEncouraged = true;
              showEncouragementBanner("🚀 بسم الله توكلنا على الله! ابدأ بتركيز وثقة يا بطل 💪", "green", 2000);
            }
            setTimeout(function () { scrollToExamQuestionStart("auto"); }, 40);
            setTimeout(function () { scrollToExamQuestionStart("smooth"); }, 220);
            setTimeout(function () { scrollToExamQuestionStart("auto"); }, 520);
          } else if (!runningNow && __wasRunningExam) {
            detachLiveKickListener();
          }
          __wasRunningExam = runningNow;
          updateLiveAntiCheatBadge();
          updateExamWatermarkOverlay();
        });
        runObs.observe(examScreenEl, { attributes: true, attributeFilter: ["class", "style"] });
      }
    }

    // V31: محرك قفل/فتح الرجوع للأسئلة السابقة (مغلق أوتوماتيك لكل الامتحانات — يفتحه المعلم بشيك بوكس)
    function applyBackNavigationPolicy() {
      var isSilentTeacher = (teacherMaster.active && teacherMaster.mode === "silent");
      var lockBack = (!isSilentTeacher) && (runtimeState.allowBackNavigation !== true);
      document.body.classList.toggle("fz-no-back-nav", lockBack);

      var prevEls = document.querySelectorAll("#prevBtn, .prev-btn, button[id*='prev' i]");
      for (var i = 0; i < prevEls.length; i++) {
        var pe = prevEls[i];
        if (lockBack) {
          pe.style.setProperty("display", "none", "important");
          pe.disabled = true;
        } else {
          pe.style.removeProperty("display");
        }
      }
      refreshLockedBackDotsUI();
    }

    function detectActiveQuestionIndexZeroBased() {
      try {
        if (typeof state !== "undefined" && state) {
          if (typeof state.currentIdx === "number") return state.currentIdx;
          if (typeof state.currentIndex === "number") return state.currentIndex;
        }
      } catch (e) {}
      try {
        if (typeof currentIdx === "number") return currentIdx;
      } catch (e) {}
      var n = detectCurrentQuestionNum();
      return n > 0 ? (n - 1) : 0;
    }

    function refreshLockedBackDotsUI() {
      var isSilentTeacher = (teacherMaster.active && teacherMaster.mode === "silent");
      var lockBack = (!isSilentTeacher) && (runtimeState.allowBackNavigation !== true);
      var curIdx = detectActiveQuestionIndexZeroBased();
      if (curIdx > runtimeState.highestQuestionIdxReached) {
        runtimeState.highestQuestionIdxReached = curIdx;
      }
      var dots = document.querySelectorAll("#qMapGrid button, .q-dot");
      for (var i = 0; i < dots.length; i++) {
        var dot = dots[i];
        var dotIdx = i;
        var mNum = String(dot.textContent || "").replace(/[٠-٩]/g, function (d) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(d)); }).match(/\d+/);
        if (mNum) dotIdx = Math.max(0, parseInt(mNum[0], 10) - 1);
        var isPast = lockBack && (dotIdx < runtimeState.highestQuestionIdxReached);
        dot.classList.toggle("fz-locked-back-dot", isPast);
        if (isPast) dot.setAttribute("title", "🔒 التنقل للأمام فقط — لا يمكن الرجوع للسؤال السابق");
      }
    }

    (function armBackNavigationGuard() {
      if (window.__fzBackNavGuardArmed) return;
      window.__fzBackNavGuardArmed = true;

      applyBackNavigationPolicy();

      document.addEventListener("click", function (ev) {
        if (!isExamActiveNow()) return;
        var isSilentTeacher = (teacherMaster.active && teacherMaster.mode === "silent");
        if (isSilentTeacher || runtimeState.allowBackNavigation === true) return;

        var tPrev = ev.target && ev.target.closest ? ev.target.closest("#prevBtn, .prev-btn, button[id*='prev' i]") : null;
        if (tPrev) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          showSoftWarningToast("🔒 التنقل للأمام فقط — لا يمكن الرجوع للسؤال السابق في هذا الاختبار", 2800);
          return;
        }

        var tDot = ev.target && ev.target.closest ? ev.target.closest("#qMapGrid button, .q-dot") : null;
        if (tDot) {
          var curIdx = detectActiveQuestionIndexZeroBased();
          if (curIdx > runtimeState.highestQuestionIdxReached) runtimeState.highestQuestionIdxReached = curIdx;
          var mNum = String(tDot.textContent || "").replace(/[٠-٩]/g, function (d) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(d)); }).match(/\d+/);
          var targetIdx = mNum ? Math.max(0, parseInt(mNum[0], 10) - 1) : -1;
          if (targetIdx >= 0 && targetIdx < runtimeState.highestQuestionIdxReached) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            showSoftWarningToast("🔒 التنقل للأمام فقط — لا يمكن الرجوع إلى السؤال رقم " + (targetIdx + 1), 2800);
            return;
          }
        }
        setTimeout(refreshLockedBackDotsUI, 60);
      }, true);

      setInterval(function () {
        if (isExamActiveNow()) {
          applyBackNavigationPolicy();
        }
      }, 900);
    })();

    function updateExamWatermarkOverlay() {
      var existing = document.getElementById("fzWatermarkLayer");
      if (!runtimeState.watermarkEnabled || !isExamActiveNow()) {
        if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
        return;
      }
      captureActiveStudentIdentity();
      var sName = runtimeState.activeStudentName || "طالب الفيروز";
      var sCode = runtimeState.activeStudentKey || "";
      var brandShort = (runtimeState.brandingDoc && runtimeState.brandingDoc.brandName) || cfg.brandName || "الفيروز";
      var timeTag = new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
      var line1 = (sName + (sCode ? (" • " + sCode) : "")).slice(0, 38);
      var line2 = brandShort.slice(0, 26) + " • " + timeTag;

      var isDark = document.body.classList.contains("fz-dark");
      var fillCol = isDark ? "#e2e8f0" : "#0f172a";
      var svgStr =
        '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200">' +
          '<g transform="rotate(-24 160 100)" text-anchor="middle" font-family="Cairo, Tahoma, Arial" font-weight="900" fill="' + fillCol + '">' +
            '<text x="160" y="92" font-size="16">' + escapeSafe(line1) + '</text>' +
            '<text x="160" y="116" font-size="12" opacity="0.82">' + escapeSafe(line2) + '</text>' +
          '</g>' +
        '</svg>';
      var dataUri = "url(\"data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgStr) + "\")";

      if (!existing) {
        existing = document.createElement("div");
        existing.id = "fzWatermarkLayer";
        existing.className = "fz-watermark-layer";
        existing.setAttribute("aria-hidden", "true");
        document.body.appendChild(existing);
      }
      existing.style.backgroundImage = dataUri;
      var opMap = { light: isDark ? "0.10" : "0.072", medium: isDark ? "0.165" : "0.135", strong: isDark ? "0.24" : "0.21" };
      existing.style.opacity = opMap[runtimeState.watermarkOpacity] || opMap.medium;
    }

    function flashPrivacyCurtain(reasonLabel) {
      var old = document.getElementById("fzPrivacyCurtain");
      if (old && old.parentNode) old.parentNode.removeChild(old);
      var cur = document.createElement("div");
      cur.id = "fzPrivacyCurtain";
      cur.className = "fz-privacy-curtain";
      cur.innerHTML = '<div>🚫</div><div>ممنوع تصوير أو طباعة أسئلة الاختبار!</div><div style="font-size:0.86rem;color:#fecaca;margin-top:6px;">تم تسجيل المحاولة (' + escapeSafe(reasonLabel || "تصوير شاشة") + ') وإرسال تنبيه فوري للمعلم.</div>';
      document.body.appendChild(cur);
      try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText("🚫 ممنوع تصوير أو نسخ أسئلة اختبار الفيروز").catch(function () {}); } catch (e) {}
      setTimeout(function () { if (cur.parentNode) cur.parentNode.removeChild(cur); }, 1600);
    }

    function handleCaptureOrCopyAttempt(kind, lbl) {
      var now = Date.now();
      if (now - antiCheat.lastCopyTs < 1800) return;
      antiCheat.lastCopyTs = now;
      playWarningBeep();
      if (kind === "screenshot") flashPrivacyCurtain(lbl);
      var lockedNow = recordCheatIncident(kind, lbl, antiCheat.lockOnCopy, 0);
      if (lockedNow) {
        showCheatWarningModal("🚫 تم إغلاق الامتحان تلقائياً!", "تم إغلاق الامتحان تلقائياً بسبب تكرار محاولات الغش (" + escapeSafe(lbl) + ").", true);
      } else {
        showQuickRedToast("🚨 تم رصد (" + lbl + ") وتسجيلها في تقريرك لدى المعلم!");
      }
    }

    // رصد اختصارات النسخ ولقطة الشاشة والطباعة وأدوات المطورين
    document.addEventListener("keydown", function (e) {
      if (!antiCheat.enabled || !isExamActiveNow()) return;
      var inField = e.target && (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT");
      var keyLow = String(e.key || "").toLowerCase();
      var isCopyKey = !inField && (e.ctrlKey || e.metaKey) && (keyLow === "c" || keyLow === "x" || keyLow === "u" || keyLow === "s");
      var isPrintKey = (e.ctrlKey || e.metaKey) && keyLow === "p";
      var isShotKey = (e.key === "PrintScreen" || e.keyCode === 44) ||
        (e.metaKey && e.shiftKey && (keyLow === "s" || keyLow === "3" || keyLow === "4" || keyLow === "5"));
      var isDevKey = (e.key === "F12") || ((e.ctrlKey || e.metaKey) && e.shiftKey && (keyLow === "i" || keyLow === "j" || keyLow === "c"));

      if (isCopyKey || isShotKey || isPrintKey || isDevKey) {
        e.preventDefault();
        var lbl = isPrintKey ? "محاولة طباعة / حفظ PDF" : (isShotKey ? "محاولة لقطة شاشة" : (isDevKey ? "فتح أدوات المتصفح" : "اختصار نسخ السؤال"));
        handleCaptureOrCopyAttempt((isShotKey || isPrintKey) ? "screenshot" : "copy", lbl);
      }
    });
    document.addEventListener("keyup", function (e) {
      if (!antiCheat.enabled || !isExamActiveNow()) return;
      if (e.key === "PrintScreen" || e.keyCode === 44) {
        handleCaptureOrCopyAttempt("screenshot", "محاولة لقطة شاشة (PrintScreen)");
      }
    });
    window.addEventListener("beforeprint", function () {
      if (!antiCheat.enabled || !isExamActiveNow()) return;
      handleCaptureOrCopyAttempt("screenshot", "محاولة طباعة الأسئلة");
    });

    // رصد الخروج من الصفحة وتبديل التبويب (عبر المحرك الموحّد)
    document.addEventListener("visibilitychange", function () {
      if (!antiCheat.enabled) return;
      if (document.hidden) {
        startAwayEpisode("tab_leave", "خروج من صفحة الامتحان");
      } else {
        endAwayEpisode();
      }
    });

    // رصد تقسيم الشاشة أو سحب شريط الإشعارات أو الشات العائم عند فقدان التركيز
    window.addEventListener("blur", function () {
      if (!antiCheat.enabled || !isExamActiveNow()) return;
      // بدء التتبع فوراً على الموبايل (بعض متصفحات أندرويد تُبقي hasFocus=true رغم سحب الإشعارات)
      startAwayEpisode(document.hidden ? "tab_leave" : "blur_split", document.hidden ? "خروج من صفحة الامتحان" : "سحب الإشعارات / نافذة خارجية");
    });
    window.addEventListener("focus", function () {
      if (!document.hidden) endAwayEpisode();
    });

    // =========================================================================
    // 5.5) درع منع تقسيم الشاشة والنافذة العائمة ووضع ملء الشاشة وحارس المراقبة (V18)
    // =========================================================================
    document.addEventListener("focusin", function (ev) {
      var t = ev && ev.target;
      if (!t) return;
      var tag = (t.tagName || "").toUpperCase();
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || t.isContentEditable) {
        antiCheat.lastInputFocusTs = Date.now();
      }
    });
    document.addEventListener("focusout", function (ev) {
      var t = ev && ev.target;
      if (!t) return;
      var tag = (t.tagName || "").toUpperCase();
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || t.isContentEditable) {
        antiCheat.lastInputFocusTs = Date.now();
      }
    });

    function isTypingOrKeyboardClosingNow() {
      try {
        var ae = document.activeElement;
        if (ae) {
          var tag = (ae.tagName || "").toUpperCase();
          if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || ae.isContentEditable) return true;
        }
        // مهلة 950 مللي ثانية بعد إغلاق الكيبورد حتى تستعيد الشاشة ارتفاعها الطبيعي بدون إنذار خاطئ
        if (antiCheat.lastInputFocusTs && (Date.now() - antiCheat.lastInputFocusTs) < 950) return true;
      } catch (e) {}
      return false;
    }

    function canUseFullscreenApi() {
      var el = document.documentElement;
      return !!(el && (el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen));
    }

    function isCurrentlyFullscreen() {
      return !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
    }

    function tryEnterFullscreenSafe() {
      try {
        if (!canUseFullscreenApi() || isCurrentlyFullscreen()) return;
        var el = document.documentElement;
        var fn = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
        if (typeof fn === "function") {
          var p = fn.call(el);
          if (p && typeof p.catch === "function") p.catch(function () {});
        }
      } catch (e) {}
    }

    function detectSplitScreenOrSmallWindow() {
      try {
        var winW = window.innerWidth || document.documentElement.clientWidth || 0;
        var winH = window.innerHeight || document.documentElement.clientHeight || 0;
        var outW = window.outerWidth || winW;
        var outH = window.outerHeight || winH;
        var scrW = (window.screen && window.screen.width) ? window.screen.width : 0;
        var scrH = (window.screen && window.screen.height) ? window.screen.height : 0;
        if (!winW || !winH || !scrW || !scrH) return { isSplit: false, reason: "" };

        var scrMax = Math.max(scrW, scrH);
        var scrMin = Math.min(scrW, scrH);
        var isTouch = ("ontouchstart" in window) || ((navigator.maxTouchPoints || 0) > 0);
        var isTouchPhone = isTouch && scrMin <= 540;
        var isLandscape = winW > winH;
        var isTyping = isTypingOrKeyboardClosingNow();

        var expectedW = isLandscape ? scrMax : scrMin;
        var expectedH = isLandscape ? scrMin : scrMax;

        // تحديث خط الأساس للشاشة الكاملة (لا يتقلص إلا عند تدوير الهاتف)
        if (!isTyping) {
          if (winW > antiCheat.baselineW) antiCheat.baselineW = winW;
          if (!isLandscape && winH > antiCheat.baselineH) antiCheat.baselineH = winH;
        }

        // 1) كشف تقسيم الشاشة عرضياً أو تصغير عرض النافذة (تابلت / iPad Split View / كمبيوتر / موبايل نافذة عائمة)
        if (expectedW >= 320) {
          var wRatioIn = winW / expectedW;
          var wRatioOut = outW / expectedW;
          if (isTouchPhone && !isLandscape) {
            if (wRatioOut < 0.84 || wRatioIn < 0.80) {
              return { isSplit: true, reason: "نافذة عائمة أو تصغير عرض المتصفح" };
            }
          } else {
            if (wRatioIn < 0.72 && wRatioOut < 0.78) {
              return { isSplit: true, reason: "تقسيم الشاشة عرضياً (نصفين)" };
            }
          }
        }

        // 2) كشف تقسيم الشاشة طولياً (أشهر طريقة غش على الموبايل الأندرويد: شاشة فوق وشاشة تحت)
        if (!isTyping && !isLandscape && expectedH >= 520) {
          var hRatioIn = winH / expectedH;
          var hRatioOut = outH / expectedH;
          if (hRatioIn < 0.67 && hRatioOut < 0.74) {
            return { isSplit: true, reason: "تقسيم الشاشة طولياً (نصين)" };
          }
        }

        // 3) كشف احتياطي لهواتف الأندرويد التي تُصغّر قيمة screen.height نفسها مع التقسيم (بالطول أو بالعرض)
        if (isTouchPhone && !isTyping) {
          var maxDim = Math.max(winW, winH);
          var minDim = Math.max(1, Math.min(winW, winH));
          var ratioDim = maxDim / minDim;
          if (!isLandscape && winH <= 500 && ratioDim < 1.30) {
            return { isSplit: true, reason: "تقسيم الشاشة أو نافذة عائمة" };
          }
          if (isLandscape && maxDim <= 520 && ratioDim < 1.25) {
            return { isSplit: true, reason: "تقسيم الشاشة بالعرض" };
          }
        }

        // 4) كشف التصغير الطولي على الكمبيوتر (تقسيم فوق وتحت)
        if (!isTouch && !isTyping && scrH >= 650) {
          if ((winH / scrH) < 0.60 && (outH / scrH) < 0.66) {
            return { isSplit: true, reason: "تصغير نافذة المتصفح" };
          }
        }

        // 5) كشف الهبوط المفاجئ في ارتفاع المتصفح أثناء الامتحان مقارنة بخط الأساس (مع استثناء تدوير الشاشة والكيبورد)
        var recentlyRotated = (Date.now() - (antiCheat.lastOrientTs || 0)) < 1500;
        if (isExamActiveNow() && !isTyping && !isLandscape && !recentlyRotated) {
          if (antiCheat.baselineH >= 560 && winH < antiCheat.baselineH * 0.72 && outH < antiCheat.baselineH * 0.78) {
            return { isSplit: true, reason: "تقسيم الشاشة أثناء الامتحان" };
          }
        }

        return { isSplit: false, reason: "" };
      } catch (e) {
        return { isSplit: false, reason: "" };
      }
    }

    function hideSplitShieldOverlay() {
      var el = document.getElementById("fzSplitShieldOverlay");
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }

    function renderSplitShieldOverlay(reasonText, isFullscreenPrompt) {
      var el = document.getElementById("fzSplitShieldOverlay");
      if (!el) {
        el = document.createElement("div");
        el.id = "fzSplitShieldOverlay";
        el.className = "fz-split-shield";
        document.body.appendChild(el);
      }
      var titleTxt = isFullscreenPrompt ? "🔲 مطلوب وضع ملء الشاشة الكاملة" : "🚫 ممنوع تقسيم الشاشة أثناء الامتحان!";
      var subTxt = isFullscreenPrompt
        ? "قام الأستاذ بتفعيل وضع ملء الشاشة لهذا الاختبار. اضغط الزر بالأسفل للعودة لملء الشاشة فوراً وإلا ستُحتسب مخالفة غش."
        : ("تم رصد: <strong>" + escapeSafe(reasonText || "تقسيم الشاشة / نافذة عائمة") + "</strong>.<br/>تم إخفاء الأسئلة فوراً — أغلِق تقسيم الشاشة وأرجِع المتصفح للشاشة الكاملة الآن!");
      var repSecNow = Math.max(0, Number(antiCheat.splitRepeatSeconds !== undefined ? antiCheat.splitRepeatSeconds : 10));
      var countLine = antiCheat.splitCounted
        ? ("🚨 تم تسجيل مخالفة تقسيم شاشة (" + antiCheat.count + " من " + antiCheat.maxWarnings + ") — " + (repSecNow > 0 ? ("تتكرر كل " + repSecNow + "ث حتى إغلاق التقسيم!") : "سيُغلق الامتحان فوراً!"))
        : ("⏱️ مهلة العودة للشاشة الكاملة: " + antiCheat.graceSeconds + " ثوانٍ " + (repSecNow === 0 ? "قبل القفل الفوري للامتحان!" : "قبل احتساب مخالفة غش"));

      el.innerHTML =
        '<div class="fz-split-card">' +
          '<div style="font-size:2.4rem;margin-bottom:6px;">' + (isFullscreenPrompt ? "🔲" : "🚨") + '</div>' +
          '<div class="fz-split-badge">' + escapeSafe(countLine) + '</div>' +
          '<h3 style="color:#b91c1c;font-size:1.1rem;font-weight:900;margin-bottom:8px;">' + escapeSafe(titleTxt) + '</h3>' +
          '<p style="color:#334155;font-size:0.88rem;font-weight:700;line-height:1.7;margin-bottom:10px;">' + subTxt + '</p>' +
          (canUseFullscreenApi() ? '<button type="button" id="fzSplitFsBtn" class="fz-split-btn">🔲 تفعيل ملء الشاشة الآن</button>' : '') +
          '<button type="button" id="fzSplitRecheckBtn" class="fz-split-btn" style="background:#334155;">🔄 أغلقت التقسيم — متابعة الاختبار</button>' +
        '</div>';

      var fsBtn = document.getElementById("fzSplitFsBtn");
      if (fsBtn) {
        fsBtn.addEventListener("click", function () {
          tryEnterFullscreenSafe();
          setTimeout(evaluateSplitScreenWatchdog, 250);
        });
      }
      var rcBtn = document.getElementById("fzSplitRecheckBtn");
      if (rcBtn) {
        rcBtn.addEventListener("click", function () {
          evaluateSplitScreenWatchdog();
        });
      }
    }

    function clearSplitTimers() {
      if (antiCheat.splitTimerId) { clearTimeout(antiCheat.splitTimerId); antiCheat.splitTimerId = null; }
      if (antiCheat.splitRepeatTimerId) { clearInterval(antiCheat.splitRepeatTimerId); antiCheat.splitRepeatTimerId = null; }
    }

    function triggerSplitScreenEpisode(reasonText) {
      if (antiCheat.locked) { clearSplitTimers(); hideSplitShieldOverlay(); return; }
      var es = document.getElementById("examScreen");
      if (es) es.classList.add("fz-blur-shield");

      if (antiCheat.splitActive) {
        antiCheat.splitReason = reasonText || antiCheat.splitReason;
        renderSplitShieldOverlay(antiCheat.splitReason, false);
        return;
      }

      antiCheat.splitActive = true;
      antiCheat.splitStartTs = Date.now();
      antiCheat.splitCounted = false;
      antiCheat.splitReason = reasonText || "تقسيم الشاشة / نافذة عائمة";
      playWarningBeep();
      renderSplitShieldOverlay(antiCheat.splitReason, false);

      clearSplitTimers();
      var graceMs = Math.max(0, Number(antiCheat.graceSeconds) || 0) * 1000;

      function countSplitNow() {
        if (!antiCheat.splitActive || !isExamActiveNow() || antiCheat.locked) {
          clearSplitTimers();
          if (!isExamActiveNow() || antiCheat.locked) hideSplitShieldOverlay();
          return;
        }
        antiCheat.splitCounted = true;
        var elapsed = Math.max(1, Math.round((Date.now() - antiCheat.splitStartTs) / 1000));
        var repSec = Math.max(0, Number(antiCheat.splitRepeatSeconds !== undefined ? antiCheat.splitRepeatSeconds : 10));
        var lockedNow = recordCheatIncident("split_screen", antiCheat.splitReason, true, elapsed);
        // وضع القفل الفوري من أول تقسيم شاشة (إذا اختار المعلم 0 ثانية)
        if (!lockedNow && repSec === 0) {
          triggerAutoLockByCheating("🚫 إغلاق فوري لمحاولة الغش (" + antiCheat.splitReason + ")");
          lockedNow = true;
        }
        if (lockedNow) {
          clearSplitTimers();
          hideSplitShieldOverlay();
          showCheatWarningModal(
            "🚫 تم إغلاق الامتحان تلقائياً!",
            "تم رصد <strong>" + escapeSafe(antiCheat.splitReason) + "</strong>" + (repSec === 0 ? " (نظام القفل الفوري عند تقسيم الشاشة)" : (" وتجاوز الحد المسموح (" + antiCheat.count + "/" + antiCheat.maxWarnings + ")")) + "، فتم إنهاء الامتحان تلقائياً وتسجيل المخالفة في تقريرك.",
            true
          );
        } else {
          playWarningBeep();
          renderSplitShieldOverlay(antiCheat.splitReason, false);
          // تشغيل عدّاد التكرار بدقة بعد أول مخالفة حسب المدة التي حددها المعلم (افتراضياً 10 ثوانٍ)
          if (repSec > 0 && !antiCheat.splitRepeatTimerId) {
            antiCheat.splitRepeatTimerId = setInterval(function () {
              if (!antiCheat.splitActive || !isExamActiveNow() || antiCheat.locked) {
                clearSplitTimers();
                return;
              }
              countSplitNow();
            }, Math.max(1000, repSec * 1000));
          }
        }
      }

      if (graceMs <= 0) {
        countSplitNow();
      } else {
        antiCheat.splitTimerId = setTimeout(countSplitNow, graceMs);
      }
    }

    function endSplitScreenEpisode() {
      if (!antiCheat.splitActive) return;
      clearSplitTimers();
      var wasCounted = antiCheat.splitCounted;
      var reason = antiCheat.splitReason || "تقسيم الشاشة";
      var durSec = Math.max(1, Math.round((Date.now() - antiCheat.splitStartTs) / 1000));
      antiCheat.splitActive = false;
      antiCheat.splitCounted = false;
      hideSplitShieldOverlay();
      var es = document.getElementById("examScreen");
      if (es && !antiCheat.awayActive) es.classList.remove("fz-blur-shield");

      if (!isExamActiveNow() || antiCheat.locked) return;
      if (wasCounted) {
        var rem = Math.max(0, antiCheat.maxWarnings - antiCheat.count);
        showCheatWarningModal(
          "🚨 تم تسجيل مخالفة تقسيم شاشة (" + antiCheat.count + " من " + antiCheat.maxWarnings + ")",
          "تم رصد <strong>" + escapeSafe(reason) + "</strong> لمدة <strong>" + durSec + " ثانية</strong> وتسجيلها في لوحة الأستاذ!<br/>" +
          "لو تكررت المخالفة " + (rem === 1 ? "<strong>مرة واحدة أخرى</strong>" : "<strong>" + rem + " مرات أخرى</strong>") + " سيُغلق الامتحان فوراً.",
          false
        );
      } else {
        showSoftWarningToast("⚠️ تنبيه: ممنوع تقسيم الشاشة أو تصغير المتصفح أثناء الامتحان — تكرارها سيُغلق الاختبار فوراً!", 3800);
      }
    }

    function evaluateSplitScreenWatchdog() {
      if (!antiCheat.enabled) {
        if (antiCheat.splitActive) endSplitScreenEpisode();
        return;
      }
      if (!isExamActiveNow() || antiCheat.locked) {
        if (antiCheat.splitActive) {
          clearSplitTimers();
          antiCheat.splitActive = false;
          antiCheat.splitCounted = false;
          hideSplitShieldOverlay();
        }
        return;
      }

      // 1) فحص تقسيم الشاشة والنافذة العائمة بالأبعاد
      if (antiCheat.blockSplitScreen) {
        var chk = detectSplitScreenOrSmallWindow();
        if (chk.isSplit) {
          triggerSplitScreenEpisode(chk.reason);
          return;
        } else if (antiCheat.splitActive) {
          endSplitScreenEpisode();
        }
      }

      // 2) فحص وضع ملء الشاشة الإجباري (إن فعّله المعلم وكان الجهاز يدعمه)
      if (antiCheat.forceFullscreen && canUseFullscreenApi() && !isCurrentlyFullscreen()) {
        renderSplitShieldOverlay("الخروج من وضع ملء الشاشة", true);
        if (!antiCheat.fsActiveWarn) {
          antiCheat.fsActiveWarn = true;
          var fsGrace = Math.max(2000, (Number(antiCheat.graceSeconds) || 3) * 1000);
          antiCheat.fsTimerId = setTimeout(function () {
            antiCheat.fsTimerId = null;
            if (!antiCheat.fsActiveWarn || isCurrentlyFullscreen() || !isExamActiveNow() || antiCheat.locked) return;
            var lockedFs = recordCheatIncident("fullscreen_exit", "الخروج من وضع ملء الشاشة", true, Math.round(fsGrace / 1000));
            if (lockedFs) {
              hideSplitShieldOverlay();
              showCheatWarningModal("🚫 تم إغلاق الامتحان تلقائياً!", "تكرر الخروج من وضع ملء الشاشة فتم إنهاء الامتحان تلقائياً.", true);
            } else {
              playWarningBeep();
              renderSplitShieldOverlay("الخروج من وضع ملء الشاشة", true);
            }
          }, fsGrace);
        }
        return;
      } else if (antiCheat.fsActiveWarn) {
        antiCheat.fsActiveWarn = false;
        if (antiCheat.fsTimerId) { clearTimeout(antiCheat.fsTimerId); antiCheat.fsTimerId = null; }
        if (!antiCheat.splitActive) hideSplitShieldOverlay();
      }

      // 3) حارس النافذة العائمة فوق Chrome (مثل فقاعة واتساب أو شات جي بي تي)
      if (typeof document.hasFocus === "function") {
        if (!document.hidden && !document.hasFocus() && !antiCheat.awayActive) {
          startAwayEpisode("blur_split", "فتح نافذة عائمة / تطبيق فوق الامتحان");
        } else if (!document.hidden && document.hasFocus() && antiCheat.awayActive) {
          endAwayEpisode();
        }
      }
    }

    window.addEventListener("resize", function () {
      setTimeout(evaluateSplitScreenWatchdog, 160);
    });
    window.addEventListener("orientationchange", function () {
      antiCheat.lastOrientTs = Date.now();
      setTimeout(evaluateSplitScreenWatchdog, 450);
    });
    if (window.visualViewport && typeof window.visualViewport.addEventListener === "function") {
      window.visualViewport.addEventListener("resize", function () {
        setTimeout(evaluateSplitScreenWatchdog, 160);
      });
    }
    ["fullscreenchange", "webkitfullscreenchange"].forEach(function (evName) {
      document.addEventListener(evName, function () {
        setTimeout(evaluateSplitScreenWatchdog, 150);
      });
    });
    setInterval(evaluateSplitScreenWatchdog, 1000);

    // =========================================================================
    // 6) محرك التصحيح المقالي المرن (مرادفات + تسامح إملائي) + تعديل الأسئلة والخلط الشامل (V6)
    // =========================================================================
    function normEssayArabic(str) {
      var arNums = "٠١٢٣٤٥٦٧٨٩";
      return String(str || "")
        .replace(/[٠-٩]/g, function (d) { return String(arNums.indexOf(d)); })
        .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
        .replace(/[أإآٱ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/[ىئ]/g, "ي")
        .replace(/ؤ/g, "و")
        .replace(/[.,،؛:;!?؟()\[\]{}"'«»\-_/\\+=*#@~`^|<>]+/g, " ")
        .replace(/(.)\1{2,}/g, "$1")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase();
    }

    function stripArabicPrefixes(word) {
      var w = String(word || "").trim();
      if (w.length >= 5 && /^(وال|بال|كال|فال|لل)/.test(w)) return w.slice(3);
      if (w.length >= 4 && /^ال/.test(w)) return w.slice(2);
      if (w.length >= 5 && /^[وبكفل]/.test(w)) return w.slice(1);
      return w;
    }

    function editDistanceMax(a, b, maxAllowed) {
      if (a === b) return 0;
      var la = a.length, lb = b.length;
      if (Math.abs(la - lb) > maxAllowed) return maxAllowed + 1;
      var prev = [];
      for (var j = 0; j <= lb; j++) prev[j] = j;
      for (var i = 1; i <= la; i++) {
        var cur = [i];
        var rowMin = i;
        var ca = a.charCodeAt(i - 1);
        for (var j2 = 1; j2 <= lb; j2++) {
          var cost = ca === b.charCodeAt(j2 - 1) ? 0 : 1;
          var v = Math.min(prev[j2] + 1, cur[j2 - 1] + 1, prev[j2 - 1] + cost);
          cur[j2] = v;
          if (v < rowMin) rowMin = v;
        }
        if (rowMin > maxAllowed) return maxAllowed + 1;
        prev = cur;
      }
      return prev[lb];
    }

    function fuzzyWordMatchesAnswer(kwWord, ansWords, allowFuzzy) {
      var kw = normEssayArabic(kwWord);
      if (!kw) return false;
      var kwStem = stripArabicPrefixes(kw);
      for (var i = 0; i < ansWords.length; i++) {
        var aw = ansWords[i];
        if (!aw) continue;
        var awStem = stripArabicPrefixes(aw);
        if (aw === kw || awStem === kwStem) return true;
        if (kwStem.length >= 3 && (aw.indexOf(kwStem) !== -1 || (awStem.length >= 3 && kwStem.indexOf(awStem) !== -1 && Math.abs(awStem.length - kwStem.length) <= 2))) {
          return true;
        }
        if (allowFuzzy && kwStem.length >= 4 && awStem.length >= 4) {
          var tol = kwStem.length >= 7 ? 2 : 1;
          if (editDistanceMax(kwStem, awStem, tol) <= tol) return true;
        }
      }
      return false;
    }

    function synonymMatchesAnswer(synonymRaw, ansNorm, ansWords, allowFuzzy) {
      var synNorm = normEssayArabic(synonymRaw);
      if (!synNorm) return false;
      if (ansNorm.indexOf(synNorm) !== -1) return true;
      var synWords = synNorm.split(" ").filter(function (w) { return w.length >= 2; });
      if (!synWords.length) return false;
      if (synWords.length === 1) {
        return fuzzyWordMatchesAnswer(synWords[0], ansWords, allowFuzzy);
      }
      // لعبارة من عدة كلمات: يكفي مطابقة جميع كلماتها المهمة بمرونة (أو نسبة >= 75%)
      var stopSet = { "في": 1, "من": 1, "علي": 1, "الي": 1, "عن": 1, "ان": 1, "مع": 1, "او": 1, "بين": 1, "الي": 1, "كل": 1, "عند": 1, "لانه": 1, "لان": 1, "بسبب": 1 };
      var keyTokens = synWords.filter(function (w) { return !stopSet[w]; });
      if (!keyTokens.length) keyTokens = synWords;
      var hit = 0;
      for (var k = 0; k < keyTokens.length; k++) {
        if (fuzzyWordMatchesAnswer(keyTokens[k], ansWords, allowFuzzy)) hit++;
      }
      return hit >= Math.ceil(keyTokens.length * 0.75);
    }

    function normalizeKeywordGroupsFromQuestion(q) {
      var groups = [];
      var src = (q && Array.isArray(q.keywordGroups) && q.keywordGroups.length)
        ? q.keywordGroups
        : ((q && Array.isArray(q.keywords) && q.keywords.length) ? q.keywords : []);

      src.forEach(function (item) {
        if (Array.isArray(item)) {
          var cleanArr = item.map(function (s) { return String(s || "").trim(); }).filter(Boolean);
          if (cleanArr.length) groups.push(cleanArr);
        } else if (typeof item === "string" && item.trim()) {
          var splitSyns = item.split(/\s*[|\/،,؛;]\s*/).map(function (s) { return s.trim(); }).filter(Boolean);
          if (splitSyns.length) groups.push(splitSyns);
        }
      });

      if (!groups.length && q && q.modelAnswer) {
        var stopWords = { "في": 1, "من": 1, "علي": 1, "الي": 1, "عن": 1, "ان": 1, "او": 1, "هذا": 1, "هذه": 1, "التي": 1, "الذي": 1, "هو": 1, "هي": 1, "مع": 1, "بين": 1, "عند": 1, "كل": 1, "لان": 1, "لانه": 1, "لانها": 1, "بسبب": 1, "تكون": 1, "يكون": 1, "حيث": 1, "كما": 1, "ذلك": 1 };
        var words = normEssayArabic(q.modelAnswer).split(" ").filter(function (w) { return w.length >= 3 && !stopWords[w]; });
        var uniq = [];
        words.forEach(function (w) { if (uniq.indexOf(w) === -1) uniq.push(w); });
        uniq.slice(0, 6).forEach(function (w) { groups.push([w]); });
      }
      return groups;
    }

    function gradeFlexibleEssay(studentAnswer, q) {
      var maxScore = Math.max(0.5, Number(q && q.maxScore) || 1);
      var ansNorm = normEssayArabic(studentAnswer);
      var allowFuzzy = !(q && q.fuzzyTolerance === false);
      var groups = normalizeKeywordGroupsFromQuestion(q);

      if (!ansNorm) {
        return { score: 0, maxScore: maxScore, pct: 0, isCorrect: false, isPartial: false, matchedGroups: [], missingGroups: groups.map(function (g) { return g[0]; }) };
      }

      // مطابقة كاملة للإجابة النموذجية مباشرة
      var modelNorm = normEssayArabic(q && q.modelAnswer);
      if (modelNorm && (ansNorm === modelNorm || ansNorm.indexOf(modelNorm) !== -1)) {
        return { score: maxScore, maxScore: maxScore, pct: 100, isCorrect: true, isPartial: false, matchedGroups: groups.map(function (g) { return g[0]; }), missingGroups: [] };
      }

      if (!groups.length) {
        return { score: maxScore, maxScore: maxScore, pct: 100, isCorrect: true, isPartial: false, matchedGroups: [], missingGroups: [] };
      }

      var ansWords = ansNorm.split(" ").filter(Boolean);
      var matchedGroups = [];
      var missingGroups = [];

      groups.forEach(function (syns) {
        var hitSyn = "";
        for (var i = 0; i < syns.length; i++) {
          if (synonymMatchesAnswer(syns[i], ansNorm, ansWords, allowFuzzy)) {
            hitSyn = syns[i];
            break;
          }
        }
        if (hitSyn) matchedGroups.push(hitSyn);
        else missingGroups.push(syns[0]);
      });

      var needed = (q && Number(q.minGroupsRequired) > 0) ? Math.min(groups.length, Number(q.minGroupsRequired)) : groups.length;
      var ratio = needed > 0 ? Math.min(1, matchedGroups.length / needed) : 0;
      var rawEarned = ratio * maxScore;
      var earned = Math.min(maxScore, Math.round(rawEarned * 2) / 2);
      if (earned === 0 && matchedGroups.length > 0 && ratio >= 0.25) earned = 0.5;
      var pct = Math.round((earned / maxScore) * 100);
      return {
        score: earned,
        maxScore: maxScore,
        pct: pct,
        isCorrect: earned >= maxScore,
        isPartial: earned > 0 && earned < maxScore,
        matchedGroups: matchedGroups,
        missingGroups: missingGroups
      };
    }

    window.FAYROZ_GRADE_ESSAY = gradeFlexibleEssay;

    // اكتشاف جميع مصفوفات الأسئلة الممكنة في أي ملف امتحان (قديم أو حديث)
    function getAllQuestionArraysOnPage() {
      var found = [];
      function addArr(name, arr) {
        if (!Array.isArray(arr) || !arr.length) return;
        for (var i = 0; i < found.length; i++) {
          if (found[i].arr === arr) return;
        }
        var sample = arr[0];
        if (!sample || typeof sample !== "object") return;
        if (sample.text === undefined && sample.q === undefined && sample.question === undefined && sample.options === undefined && sample.opts === undefined) return;
        found.push({ name: name, arr: arr });
      }
      // الأولوية للمصفوفة النشطة فعلياً في الامتحان (المخلوطة أو المختارة من بنك الأسئلة) قبل بنك الأسئلة الأصلي!
      try { if (typeof state !== "undefined" && state && Array.isArray(state.questions)) addArr("state.questions", state.questions); } catch (e) {}
      try { if (typeof activeQuestions !== "undefined") addArr("activeQuestions", activeQuestions); } catch (e) {}
      try { if (typeof currentQuestions !== "undefined") addArr("currentQuestions", currentQuestions); } catch (e) {}
      try { if (typeof examQuestions !== "undefined") addArr("examQuestions", examQuestions); } catch (e) {}
      try { if (typeof questions !== "undefined") addArr("questions", questions); } catch (e) {}
      try { if (typeof RAW_QUESTIONS !== "undefined") addArr("RAW_QUESTIONS", RAW_QUESTIONS); } catch (e) {}
      try { if (typeof QUESTIONS !== "undefined") addArr("QUESTIONS", QUESTIONS); } catch (e) {}
      try { if (typeof EXAM_QUESTIONS !== "undefined") addArr("EXAM_QUESTIONS", EXAM_QUESTIONS); } catch (e) {}
      try { if (typeof ALL_QUESTIONS !== "undefined") addArr("ALL_QUESTIONS", ALL_QUESTIONS); } catch (e) {}
      try { if (typeof BASE_QUESTIONS !== "undefined") addArr("BASE_QUESTIONS", BASE_QUESTIONS); } catch (e) {}
      ["activeQuestions", "currentQuestions", "examQuestions", "questions", "RAW_QUESTIONS", "QUESTIONS", "EXAM_QUESTIONS", "ALL_QUESTIONS", "Q_BANK", "QUIZ_QUESTIONS", "quizData", "examData"].forEach(function (k) {
        try { if (window[k]) addArr("window." + k, window[k]); } catch (e) {}
      });
      return found;
    }

    function getQText(q) { return String((q && (q.text || q.q || q.question)) || ""); }
    function setQText(q, val) {
      if ("text" in q || (!("q" in q) && !("question" in q))) q.text = val;
      if ("q" in q) q.q = val;
      if ("question" in q) q.question = val;
    }
    function setQOptions(q, opts, corr) {
      var curOpts = (q && (q.options || q.opts || q.choices)) || [];
      var usesObjOpts = Array.isArray(curOpts) && curOpts.length > 0 && typeof curOpts[0] === "object" && curOpts[0] !== null && ("text" in curOpts[0]);
      var finalOpts = opts.map(function (o, idx) {
        var oTxt = getOptionTextCfg(o);
        if (usesObjOpts) return { text: oTxt, isCorrect: idx === corr };
        return oTxt;
      });
      if ("options" in q || (!("opts" in q) && !("choices" in q))) q.options = finalOpts.slice();
      if ("opts" in q) q.opts = finalOpts.slice();
      if ("choices" in q) q.choices = finalOpts.slice();
      if (usesObjOpts && finalOpts[corr]) q.correctAnswer = finalOpts[corr].text;
      if ("correct" in q || (!("ans" in q) && !("answer" in q))) q.correct = corr;
      if ("ans" in q) q.ans = corr;
      if ("answer" in q && typeof q.answer === "number") q.answer = corr;
    }

    function refreshExamUiAfterQuestionPatch() {
      try { if (typeof refreshStartMetaDisplay === "function") refreshStartMetaDisplay(); } catch (e) {}
      try {
        var arrs = getAllQuestionArraysOnPage();
        var primaryLen = arrs.length ? arrs[0].arr.length : 0;
        var mc = document.getElementById("metaCount");
        if (mc && primaryLen) mc.textContent = primaryLen + " سؤالاً";
      } catch (e) {}
      // لو الامتحان مفتوح بالفعل (مثل وضع المعاينة السريعة) نعيد رسم السؤال الحالي فوراً
      var es = document.getElementById("examScreen");
      if (es && !es.classList.contains("hidden")) {
        try { if (typeof renderQuestion === "function") renderQuestion(); } catch (e) {}
        try { if (typeof renderCurrentQuestion === "function") renderCurrentQuestion(); } catch (e) {}
        try { if (typeof showQuestion === "function") showQuestion(typeof currentIdx === "number" ? currentIdx : 0); } catch (e) {}
        try { if (typeof renderAllQuestions === "function") renderAllQuestions(); } catch (e) {}
        setTimeout(scanAndMountUniversalEssayBox, 120);
      }
    }

    function applyQuestionOverridesToArray(arr, overrides, alreadyPatchedTag) {
      if (!Array.isArray(arr) || !overrides) return { edited: 0, added: 0, deleted: 0 };
      if (arr.__fzOverriddenTag === alreadyPatchedTag) return { edited: 0, added: 0, deleted: 0 };
      arr.__fzOverriddenTag = alreadyPatchedTag;

      var deletedSet = {};
      (Array.isArray(overrides.deletedIds) ? overrides.deletedIds : []).forEach(function (id) {
        deletedSet[String(id)] = true;
      });
      var editedMap = overrides.edited || {};
      var addedList = Array.isArray(overrides.added) ? overrides.added : [];

      var edCount = 0, delCount = 0, addCount = 0;

      // خريطة احتياطية بالمطابقة النصية لو اختلف رقم id
      var editedByOrigText = {};
      Object.keys(editedMap).forEach(function (k) {
        var edObj = editedMap[k];
        if (edObj && edObj.originalText) {
          editedByOrigText[normAr(edObj.originalText)] = { key: k, ed: edObj };
        }
      });

      for (var i = arr.length - 1; i >= 0; i--) {
        var q = arr[i];
        if (!q || typeof q !== "object") continue;
        var sid = String((q.id !== undefined && q.id !== null && String(q.id).trim() !== "") ? q.id : (i + 1));
        var idxSid = String(i + 1);
        if (deletedSet[sid] || deletedSet[idxSid]) {
          arr.splice(i, 1);
          delCount++;
          continue;
        }
        var ed = editedMap[sid] || editedMap[idxSid] || null;
        if (!ed) {
          var normOrig = normAr(getQText(q));
          if (normOrig && editedByOrigText[normOrig]) ed = editedByOrigText[normOrig].ed;
        }
        if (ed) {
          edCount++;
          q.__fzEdited = true;
          if (ed.text) setQText(q, ed.text);
          if (ed.lessonName) q.lessonName = ed.lessonName;
          var targetType = ed.type || (q.type || "mcq");
          if (targetType === "essay") {
            q.type = "essay";
            q.isTrueFalse = false;
            q.options = [];
            if ("opts" in q) q.opts = [];
            if ("choices" in q) q.choices = [];
            q.modelAnswer = ed.modelAnswer || "";
            var kGroups = normalizeKeywordGroupsFromQuestion(ed);
            q.keywordGroups = kGroups;
            q.keywords = kGroups;
            q.maxScore = Math.max(0.5, Number(ed.maxScore) || Number(q.maxScore) || 1);
            q.fuzzyTolerance = (ed.fuzzyTolerance !== false);
            if (Number(ed.minGroupsRequired) > 0) q.minGroupsRequired = Number(ed.minGroupsRequired);
            runtimeState.essayOverridesById[sid] = q;
          } else if (Array.isArray(ed.options) && ed.options.length >= 2) {
            q.type = "mcq";
            var useOpts = ed.options.slice();
            var origOpts = q.options || q.opts || q.choices || [];
            if (ed.isTrueFalse && Array.isArray(origOpts) && origOpts.length === 2 && isTrueFalseQuestion(q)) {
              var o0T = /صح|صواب|صحيح|true/.test(normAr(getOptionTextCfg(origOpts[0]))) && !/خطا|خطأ|غلط|false/.test(normAr(getOptionTextCfg(origOpts[0])));
              var e0T = /صح|صواب|صحيح|true/.test(normAr(getOptionTextCfg(useOpts[0]))) && !/خطا|خطأ|غلط|false/.test(normAr(getOptionTextCfg(useOpts[0])));
              if (o0T === e0T) useOpts = origOpts.slice();
            }
            setQOptions(q, useOpts, Number(ed.correct) || 0);
            q.isTrueFalse = (typeof ed.isTrueFalse === "boolean") ? ed.isTrueFalse : isTrueFalseQuestion(q);
          }
        }
      }

      addedList.forEach(function (nq) {
        if (!nq || !nq.text || deletedSet[String(nq.id)]) return;
        var dupExists = arr.some(function (x) { return x && String(x.id) === String(nq.id); });
        if (dupExists) return;
        var isEss = (nq.type === "essay");
        var kGroupsAdd = isEss ? normalizeKeywordGroupsFromQuestion(nq) : [];
        var newObj = {
          id: nq.id,
          type: isEss ? "essay" : "mcq",
          lesson: Number(nq.lesson) || 1,
          lessonName: nq.lessonName || "أسئلة إضافية",
          maxScore: Math.max(0.5, Number(nq.maxScore) || 1),
          svg: nq.svg || "",
          text: nq.text,
          q: nq.text,
          options: isEss ? [] : (Array.isArray(nq.options) ? nq.options.slice() : []),
          correct: isEss ? 0 : (Number(nq.correct) || 0),
          isTrueFalse: !isEss && (!!nq.isTrueFalse),
          modelAnswer: nq.modelAnswer || "",
          keywordGroups: kGroupsAdd,
          keywords: kGroupsAdd,
          fuzzyTolerance: (nq.fuzzyTolerance !== false),
          minGroupsRequired: Number(nq.minGroupsRequired) || 0,
          __fzAdded: true
        };
        arr.push(newObj);
        addCount++;
        if (isEss) runtimeState.essayOverridesById[String(nq.id)] = newObj;
      });

      return { edited: edCount, added: addCount, deleted: delCount };
    }

    function applyQuestionOverrides(overrides) {
      if (!overrides) return;
      var hasAny = (Array.isArray(overrides.deletedIds) && overrides.deletedIds.length > 0) ||
                   (overrides.edited && Object.keys(overrides.edited).length > 0) ||
                   (Array.isArray(overrides.added) && overrides.added.length > 0);
      if (!hasAny) return;

      var tag = JSON.stringify(overrides).length + "_" + (overrides.added ? overrides.added.length : 0) + "_" + (overrides.edited ? Object.keys(overrides.edited).length : 0);
      var arrays = getAllQuestionArraysOnPage();
      var totalStats = { edited: 0, added: 0, deleted: 0 };

      if (arrays.length) {
        arrays.forEach(function (entry, idx) {
          var st = applyQuestionOverridesToArray(entry.arr, overrides, tag);
          if (idx === 0) totalStats = st;
        });
        runtimeState.lastOverridesStats = totalStats;
        window.__fzQOverridesApplied = true;
        refreshExamUiAfterQuestionPatch();
        ensureUniversalEssayBridgeInstalled();

        // إشعار واضح للمعلم في وضع التجربة أو المعاينة ليطمئن فوراً أن تعديلاته وصلت!
        var isTeacherMode = isTeacherStudentSim || (function () { try { return typeof isTeacherPreview !== "undefined" && !!isTeacherPreview; } catch (e) { return false; } })();
        if (isTeacherMode && (totalStats.edited || totalStats.added || totalStats.deleted)) {
          showSoftWarningToast(
            "✅ تم تحميل تعديلات الأسئلة من السحابة بنجاح (معدّل: " + totalStats.edited + " • مُضاف: " + totalStats.added + " • محذوف: " + totalStats.deleted + ")",
            4500
          );
        }
      } else {
        // تنبيه احتياطي لو ملف امتحان قديم جداً يخفي مصفوفة الأسئلة داخل دالة مغلقة
        var isTMode = isTeacherStudentSim || (function () { try { return typeof isTeacherPreview !== "undefined" && !!isTeacherPreview; } catch (e) { return false; } })();
        if (isTMode) {
          showSoftWarningToast("⚠️ تنبيه: هذا الملف القديم لا يكشف مصفوفة الأسئلة عالمياً — يُنصح بتحديث ملف HTML لهذا الاختبار.", 5500);
        }
      }
    }

    // =========================================================================
    // 6.5) الجسر الذكي الشامل للأسئلة المقالية (يعمل حتى في الامتحانات التي كانت أختر فقط!)
    // =========================================================================
    var essayBridgeInstalled = false;
    function scanAndMountUniversalEssayBox() {
      var essayKeys = Object.keys(runtimeState.essayOverridesById || {});
      if (!essayKeys.length) return;
      var es = document.getElementById("examScreen");
      if (!es || es.classList.contains("hidden")) return;

      var qTextEl = es.querySelector("#questionText, #qText, .question-text, .q-text, h2, h3");
      if (!qTextEl) return;
      var curNorm = normAr(qTextEl.textContent || "");
      if (!curNorm) return;

      var matchedQ = null;
      for (var i = 0; i < essayKeys.length; i++) {
        var eq = runtimeState.essayOverridesById[essayKeys[i]];
        var eqNorm = normAr(getQText(eq));
        if (eqNorm && (curNorm === eqNorm || curNorm.indexOf(eqNorm) !== -1 || eqNorm.indexOf(curNorm) !== -1)) {
          matchedQ = eq;
          break;
        }
      }

      var oldInjected = document.getElementById("fzUniversalEssayWrap");
      if (!matchedQ) {
        if (oldInjected && oldInjected.parentNode) oldInjected.parentNode.removeChild(oldInjected);
        return;
      }

      // لو صفحة الامتحان نفسها رسمت textarea مقالي أصلي، نربط فقط تصحيحه المرن دون تكرار
      var nativeTa = es.querySelector("textarea:not(#fzUniversalEssayInput)");
      if (nativeTa) {
        if (oldInjected && oldInjected.parentNode) oldInjected.parentNode.removeChild(oldInjected);
        if (!nativeTa.__fzEssaySynced) {
          nativeTa.__fzEssaySynced = true;
          nativeTa.addEventListener("input", function () {
            runtimeState.essayResponses[String(matchedQ.id)] = nativeTa.value;
          });
        }
        return;
      }

      // في الامتحانات التي كانت «أختر فقط» نحقن مربع الإجابة المقالية الذكي تلقائياً!
      var sid = String(matchedQ.id);
      if (oldInjected && oldInjected.getAttribute("data-qid") === sid) return;
      if (oldInjected && oldInjected.parentNode) oldInjected.parentNode.removeChild(oldInjected);

      var optsWrap = es.querySelector("#optionsContainer, #optionsList, .options-grid, .options, .choices");
      var wrap = document.createElement("div");
      wrap.id = "fzUniversalEssayWrap";
      wrap.setAttribute("data-qid", sid);
      wrap.style.cssText = "margin:12px 0; padding:12px; background:#f0fdfa; border:2px solid #0d9488; border-radius:14px;";
      wrap.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;font-size:0.82rem;font-weight:900;color:#0f766e;">' +
          '<span>✍️ سؤال مقالي (اكتب إجابتك بحرية — يُصحَّح تلقائياً حسب المعنى والمرادفات)</span>' +
          '<span style="background:#ccfbf1;color:#115e59;padding:2px 8px;border-radius:999px;">' + (matchedQ.maxScore || 1) + ' درجة</span>' +
        '</div>' +
        '<textarea id="fzUniversalEssayInput" rows="4" style="width:100%;padding:10px 12px;border:1.5px solid #99f6e4;border-radius:11px;font-family:inherit;font-size:0.95rem;font-weight:700;outline:none;resize:vertical;background:#fff;color:#0f172a;" placeholder="اكتب إجابتك هنا بأسلوبك الواضح..."></textarea>';

      if (optsWrap && optsWrap.parentNode) {
        optsWrap.parentNode.insertBefore(wrap, optsWrap.nextSibling);
      } else if (qTextEl.parentNode) {
        qTextEl.parentNode.appendChild(wrap);
      }
      var ta = document.getElementById("fzUniversalEssayInput");
      if (ta) {
        ta.value = runtimeState.essayResponses[sid] || "";
        ta.addEventListener("input", function () {
          runtimeState.essayResponses[sid] = ta.value;
        });
      }
    }

    function patchSubmissionWithSmartEssaysOnResult() {
      var essayKeys = Object.keys(runtimeState.essayOverridesById || {});
      if (!essayKeys.length) return;
      if (window.__fzEssayResultPatched) return;
      window.__fzEssayResultPatched = true;

      try {
        captureActiveStudentIdentity();
        var sKey = runtimeState.activeStudentKey;
        if (!sKey || !examId || typeof firebase === "undefined" || !firebase.apps.length) return;
        var fdb = firebase.firestore();
        var docRef = fdb.collection(cols.submissions).doc(examId + "__" + sKey);
        setTimeout(function () {
          docRef.get().then(function (doc) {
            if (!doc.exists) return;
            var d = doc.data() || {};
            var rev = Array.isArray(d.reviewItems) ? d.reviewItems.slice() : [];
            var essArr = Array.isArray(d.essayAnswers) ? d.essayAnswers.slice() : [];
            var changed = false;

            essayKeys.forEach(function (sid) {
              var q = runtimeState.essayOverridesById[sid];
              if (!q) return;
              var stuTxt = (runtimeState.essayResponses[sid] !== undefined)
                ? runtimeState.essayResponses[sid]
                : ((essArr.find(function (e) { return String(e.id) === sid; }) || {}).userAnswer || "");
              var res = gradeFlexibleEssay(stuTxt, q);
              changed = true;

              var eIdx = essArr.findIndex(function (e) { return String(e.id) === sid; });
              var essEntry = {
                id: q.id,
                text: getQText(q),
                userAnswer: stuTxt || "لم يُجب",
                modelAnswer: q.modelAnswer || "",
                autoScore: res.score,
                score: res.score,
                maxScore: res.maxScore,
                matchedKeywords: res.matchedGroups,
                missingKeywords: res.missingGroups,
                isCorrect: res.isCorrect
              };
              if (eIdx >= 0) essArr[eIdx] = essEntry;
              else essArr.push(essEntry);

              var rIdx = rev.findIndex(function (it) { return String(it.id) === sid; });
              var revEntry = {
                id: q.id,
                type: "essay",
                lessonName: q.lessonName || "",
                text: getQText(q),
                userAnswer: stuTxt || "لم يُجب",
                correctAnswer: q.modelAnswer || "",
                score: res.score,
                maxScore: res.maxScore,
                isCorrect: res.isCorrect
              };
              if (rIdx >= 0) rev[rIdx] = revEntry;
              else rev.push(revEntry);
            });

            if (changed && rev.length) {
              var newScore = 0, newTotal = 0;
              var newWrong = [];
              rev.forEach(function (it) {
                var mx = Number(it.maxScore) || 1;
                var sc = (it.type === "essay") ? (Number(it.score) || 0) : (it.isCorrect ? mx : 0);
                newTotal += mx;
                newScore += sc;
                if (sc < mx) newWrong.push(it.id);
              });
              newScore = Math.round(newScore * 2) / 2;
              var newPct = newTotal > 0 ? Math.round((newScore / newTotal) * 100) : 0;
              var hist = Array.isArray(d.attemptsHistory) ? d.attemptsHistory.slice() : [];
              if (hist.length) {
                var lastH = hist[hist.length - 1];
                lastH.score = newScore; lastH.total = newTotal; lastH.percentage = newPct;
              }
              docRef.set({
                score: newScore,
                total: newTotal,
                percentage: newPct,
                essayAnswers: essArr,
                reviewItems: rev,
                wrongQuestionIds: newWrong,
                attemptsHistory: hist,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
              }, { merge: true }).catch(function () {});

              // تحديث العرض الظاهر للطالب على شاشة النتيجة
              var scEl = document.querySelector("#finalScore, #scoreDisplay, #resScore, .score-big");
              if (scEl && /\d+\s*\/\s*\d+/.test(scEl.textContent || "")) {
                scEl.textContent = newScore + " / " + newTotal;
              }
            }
          }).catch(function () {});
        }, 1600);
      } catch (e) {}
    }

    function ensureUniversalEssayBridgeInstalled() {
      if (essayBridgeInstalled) { scanAndMountUniversalEssayBox(); return; }
      essayBridgeInstalled = true;
      var es = document.getElementById("examScreen");
      if (es && typeof MutationObserver !== "undefined") {
        var eObs = new MutationObserver(function () {
          if (!es.classList.contains("hidden")) {
            setTimeout(scanAndMountUniversalEssayBox, 40);
          }
        });
        eObs.observe(es, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
      }
      var rs = document.getElementById("resultScreen");
      if (rs && typeof MutationObserver !== "undefined") {
        var rObs = new MutationObserver(function () {
          if (!rs.classList.contains("hidden")) {
            patchSubmissionWithSmartEssaysOnResult();
          }
        });
        rObs.observe(rs, { attributes: true, attributeFilter: ["class"] });
      }
      scanAndMountUniversalEssayBox();
    }

    function fisherYatesShuffle(arr) {
      var a = arr.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
      }
      return a;
    }

    function isTrueFalseQuestion(q) {
      var opts = (q && (q.options || q.opts || q.choices)) || [];
      if (!q || !Array.isArray(opts) || opts.length !== 2) return false;
      if (q.isTrueFalse === true) return true;
      var a = normAr(getOptionTextCfg(opts[0]));
      var b = normAr(getOptionTextCfg(opts[1]));
      var hasT = /صح|صواب|صحيح|true/.test(a) || /صح|صواب|صحيح|true/.test(b);
      var hasF = /خطا|خطأ|غلط|false/.test(a) || /خطا|خطأ|غلط|false/.test(b);
      return hasT && hasF;
    }

    function drawSmartBankSubset(pool, limit, seenSet, balancedByLesson) {
      if (!limit || limit <= 0 || pool.length <= limit) return pool;

      // الأسئلة المعدّلة أو المضافة حديثاً لها أولوية قصوى كي لا تُقصّ أبداً!
      var priorityCustom = [];
      var normalPool = [];
      pool.forEach(function (q) {
        if (q && (q.__fzEdited || q.__fzAdded)) priorityCustom.push(q);
        else normalPool.push(q);
      });

      function prioritizeUnseen(list) {
        var unseen = [];
        var seen = [];
        list.forEach(function (q) {
          if (seenSet && seenSet[String(q.id)]) seen.push(q);
          else unseen.push(q);
        });
        return fisherYatesShuffle(unseen).concat(fisherYatesShuffle(seen));
      }

      var remLimit = Math.max(0, limit - priorityCustom.length);
      var pickedRest = [];

      if (remLimit > 0 && normalPool.length > 0) {
        if (balancedByLesson !== false) {
          var byLesson = {};
          normalPool.forEach(function (q) {
            var lk = String((q && (q.lessonName || q.lesson)) || "عام").trim() || "عام";
            if (!byLesson[lk]) byLesson[lk] = [];
            byLesson[lk].push(q);
          });
          var lessonKeys = fisherYatesShuffle(Object.keys(byLesson));
          if (lessonKeys.length >= 2) {
            var queues = lessonKeys.map(function (k) { return prioritizeUnseen(byLesson[k]); });
            var progress = true;
            while (pickedRest.length < remLimit && progress) {
              progress = false;
              for (var qi = 0; qi < queues.length && pickedRest.length < remLimit; qi++) {
                if (queues[qi].length > 0) {
                  pickedRest.push(queues[qi].shift());
                  progress = true;
                }
              }
            }
          } else {
            pickedRest = prioritizeUnseen(normalPool).slice(0, remLimit);
          }
        } else {
          pickedRest = prioritizeUnseen(normalPool).slice(0, remLimit);
        }
      }

      return fisherYatesShuffle(priorityCustom.slice(0, limit).concat(pickedRest));
    }

    function applyShuffleOverrides(shuffleQs, shuffleOpts, bankOpts) {
      var arrays = getAllQuestionArraysOnPage();
      if (!arrays.length) return;
      if (window.__fzShuffleApplied) return;
      window.__fzShuffleApplied = true;

      var primaryArr = arrays[0].arr;
      var bo = bankOpts || {};
      var mcqLimit = Math.max(0, Number(bo.mcqLimit) || 0);
      var essayLimit = Math.max(0, Number(bo.essayLimit) || 0);
      var isTeacherMode = isTeacherStudentSim || (function () { try { return typeof isTeacherPreview !== "undefined" && !!isTeacherPreview; } catch (e) { return false; } })();
      var avoidRepeat = (!isTeacherMode) && (bo.avoidRepeatQuestions !== false);
      var balancedByLesson = (bo.balancedByLesson !== false);

      var mcqs = [];
      var essays = [];
      primaryArr.forEach(function (q) {
        if (q && q.type === "essay") essays.push(q);
        else mcqs.push(q);
      });

      var hasBankTrim = (mcqLimit > 0 && mcqs.length > mcqLimit) || (essayLimit > 0 && essays.length > essayLimit);
      var seenStorageKey = "fayroz_seen_qids_" + (examId || "default");
      var seenSet = {};
      var prevSeenArr = [];
      if (hasBankTrim && avoidRepeat) {
        try {
          var rawSeen = JSON.parse(localStorage.getItem(seenStorageKey) || "[]");
          if (Array.isArray(rawSeen)) {
            prevSeenArr = rawSeen.map(String);
            prevSeenArr.forEach(function (id) { seenSet[id] = true; });
          }
        } catch (e) {}
      }

      if (mcqLimit > 0 && mcqs.length > mcqLimit) {
        mcqs = drawSmartBankSubset(mcqs, mcqLimit, avoidRepeat ? seenSet : null, balancedByLesson);
      } else if (shuffleQs) {
        mcqs = fisherYatesShuffle(mcqs);
      }

      if (essayLimit > 0 && essays.length > essayLimit) {
        essays = drawSmartBankSubset(essays, essayLimit, avoidRepeat ? seenSet : null, balancedByLesson);
      } else if (shuffleQs) {
        essays = fisherYatesShuffle(essays);
      }

      var finalQs = mcqs.concat(essays);
      if (shuffleOpts) {
        finalQs.forEach(function (q) {
          var opts = q && (q.options || q.opts || q.choices);
          if (!q || q.type === "essay" || !Array.isArray(opts) || opts.length < 2) return;
          if (isTrueFalseQuestion(q)) return;
          var hasObjOptsShuf = opts.length > 0 && typeof opts[0] === "object" && opts[0] !== null && ("text" in opts[0]);
          var curCorr = Number(q.correct !== undefined ? q.correct : (q.ans !== undefined ? q.ans : -1));
          var pairs = opts.map(function (opt, idx) {
            var isOkOpt = hasObjOptsShuf && typeof opt.isCorrect === "boolean" ? opt.isCorrect : (idx === (curCorr >= 0 ? curCorr : 0));
            return { text: getOptionTextCfg(opt), isCorrect: isOkOpt };
          });
          pairs = fisherYatesShuffle(pairs);
          var newOpts = pairs.map(function (p) { return p.text; });
          var newIdx = pairs.findIndex(function (p) { return p.isCorrect; });
          setQOptions(q, newOpts, newIdx >= 0 ? newIdx : 0);
        });
      }

      if (hasBankTrim && avoidRepeat) {
        try {
          var newIds = finalQs.map(function (q) { return String(q.id); });
          var mergedSeen = prevSeenArr.concat(newIds);
          if (mergedSeen.length >= primaryArr.length) mergedSeen = newIds;
          localStorage.setItem(seenStorageKey, JSON.stringify(mergedSeen));
        } catch (e) {}
      }

      arrays.forEach(function (entry) {
        entry.arr.length = 0;
        finalQs.forEach(function (q) { entry.arr.push(q); });
      });

      refreshExamUiAfterQuestionPatch();
    }

    // =========================================================================
    // 7) تطبيق تعديلات واجهة الامتحان الكاملة (بما فيها عدد الأسئلة والوقت والشارات)
    // =========================================================================
    function applyUiOverrides(ui) {
      if (!ui || typeof ui !== "object") return;

      if (ui.heroSubtitle && ui.heroSubtitle.trim()) {
        var hEl = document.getElementById("heroSubtitleEl");
        if (hEl) hEl.innerHTML = renderColoredMarkup(ui.heroSubtitle.trim());
      }
      if (ui.startInstruction && ui.startInstruction.trim()) {
        var iEl = document.getElementById("startInstructionText");
        if (iEl) iEl.innerHTML = renderColoredMarkup(ui.startInstruction.trim());
      }

      var rulesBox = document.querySelector(".rules-box");
      if (rulesBox) {
        if (ui.showRulesBox === false) {
          rulesBox.style.display = "none";
        } else {
          rulesBox.style.display = "";
          if (ui.rulesTitle && ui.rulesTitle.trim()) {
            var rt = rulesBox.querySelector("h3");
            if (rt) rt.innerHTML = renderColoredMarkup(ui.rulesTitle.trim());
          }
          if (Array.isArray(ui.rulesItems) && ui.rulesItems.length > 0) {
            var ul = rulesBox.querySelector("ul");
            if (ul) {
              ul.innerHTML = ui.rulesItems
                .filter(function (line) { return String(line || "").trim().length > 0; })
                .map(function (line) { return "<li>" + renderColoredMarkup(line) + "</li>"; })
                .join("");
            }
          }
        }
      }

      var mcEl = document.getElementById("metaCount");
      if (mcEl) {
        var mcWrap = mcEl.closest(".meta-item, .meta-pill, .info-chip, .stat-box, .pill") || mcEl;
        if (ui.showMetaCount === false) {
          mcWrap.style.display = "none";
        } else {
          mcWrap.style.display = "";
          if (ui.customMetaCountText && ui.customMetaCountText.trim()) {
            mcEl.innerHTML = renderColoredMarkup(ui.customMetaCountText.trim());
          }
        }
      }

      var mtEl = document.getElementById("metaTime") || document.getElementById("metaDuration");
      if (mtEl) {
        var mtWrap = mtEl.closest(".meta-item, .meta-pill, .info-chip, .stat-box, .pill") || mtEl;
        if (ui.showMetaTime === false) {
          mtWrap.style.display = "none";
        } else {
          mtWrap.style.display = "";
          if (ui.customMetaTimeText && ui.customMetaTimeText.trim()) {
            mtEl.innerHTML = renderColoredMarkup(ui.customMetaTimeText.trim());
          }
        }
      }

      var gradeBox = document.querySelector(".grade-banner, .auto-grade-box, .start-grade-box, #autoGradeBox");
      if (gradeBox) {
        if (ui.showMetaGradeBox === false) {
          gradeBox.style.display = "none";
        } else {
          gradeBox.style.display = "";
          if (ui.customMetaGradeText && ui.customMetaGradeText.trim()) {
            var gbVal = gradeBox.querySelector(".grade-pill, .badge-grade, strong, span:last-child") || gradeBox;
            gbVal.innerHTML = renderColoredMarkup(ui.customMetaGradeText.trim());
          }
        }
      }

      if (ui.startBtnText && ui.startBtnText.trim()) {
        var sb = document.getElementById("startBtn");
        if (sb) sb.textContent = ui.startBtnText.trim();
      }
    }

    // =========================================================================
    // 7.5) وضع تجربة المعلم كطالب حقيقي (دخول متكرر لا نهائي + تسجيل فعلي كامل)
    // =========================================================================
    function generateFreshSimIdentity() {
      var seq = 1;
      try {
        seq = (parseInt(localStorage.getItem("fayroz_teacher_sim_seq"), 10) || 0) + 1;
        localStorage.setItem("fayroz_teacher_sim_seq", String(seq));
      } catch (e) {}
      var randPart = String(1000 + Math.floor(Math.random() * 8999));
      return {
        seq: seq,
        code: "TEST" + seq + randPart.slice(-2),
        name: "تجربة المعلم #" + seq
      };
    }

    function fillSimIdentityInForm() {
      var inputs = findStudentInputs();
      var fresh = generateFreshSimIdentity();
      if (inputs.nameEl) {
        inputs.nameEl.value = fresh.name;
        inputs.nameEl.dispatchEvent(new Event("input", { bubbles: true }));
      }
      if (inputs.codeEl) {
        inputs.codeEl.value = fresh.code;
        inputs.codeEl.classList.remove("fz-code-error-ring");
        inputs.codeEl.dispatchEvent(new Event("input", { bubbles: true }));
      }
      var gSel = findGroupSelectEl();
      if (gSel && gSel.options && gSel.options.length > 1) {
        if (runtimeState.lockedGroup) {
          var lgSim = String(runtimeState.lockedGroup).trim();
          var matchedSim = false;
          for (var j = 0; j < gSel.options.length; j++) {
            if (gSel.options[j].value === lgSim || normAr(gSel.options[j].value) === normAr(lgSim)) {
              gSel.value = gSel.options[j].value;
              matchedSim = true;
              break;
            }
          }
          if (!matchedSim) {
            var optSim = document.createElement("option");
            optSim.value = lgSim; optSim.textContent = lgSim;
            gSel.appendChild(optSim);
            gSel.value = lgSim;
          }
          gSel.disabled = true;
        } else if (!gSel.value) {
          for (var i = 0; i < gSel.options.length; i++) {
            if (gSel.options[i].value && gSel.options[i].value !== "__other__") {
              gSel.value = gSel.options[i].value;
              gSel.dispatchEvent(new Event("change", { bubbles: true }));
              break;
            }
          }
        }
      }
      runtimeState.activeStudentKey = normCodeKey(fresh.code);
      runtimeState.activeStudentName = fresh.name;
      return fresh;
    }

    function tagActiveSubmissionAsTeacherTest() {
      if (!isTeacherStudentSim) return;
      try {
        captureActiveStudentIdentity();
        var sKey = runtimeState.activeStudentKey;
        if (!sKey || !examId || typeof firebase === "undefined" || !firebase.apps.length) return;
        firebase.firestore().collection(cols.submissions).doc(examId + "__" + sKey).set({
          isTeacherTest: true,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true }).catch(function () {});
      } catch (e) {}
    }

    // حجب الكتابة لـ Firestore تلقائياً في وضع المعلم «التجربة الصامتة بدون حفظ»
    function collectAllQuestionMetaMapCfg() {
      var arrays = getAllQuestionArraysOnPage();
      var primaryArr = arrays.length ? arrays[0].arr : [];
      var qById = {};
      var qOrderById = {};
      primaryArr.forEach(function (q, idx) {
        if (q && q.id !== undefined) {
          qById[String(q.id)] = q;
          qOrderById[String(q.id)] = idx + 1;
        }
      });
      var catKeyArr = (runtimeState.catalogDoc && Array.isArray(runtimeState.catalogDoc.answerKey)) ? runtimeState.catalogDoc.answerKey : [];
      catKeyArr.forEach(function (q, idx) {
        if (q && q.id !== undefined) {
          var sK = String(q.id);
          if (!qById[sK]) qById[sK] = q;
          if (!qOrderById[sK]) qOrderById[sK] = idx + 1;
        }
      });
      var vMap = runtimeState.viewedQuestionSnapshots || {};
      Object.keys(vMap).forEach(function (sK) {
        if (!qById[sK] && vMap[sK]) qById[sK] = vMap[sK];
        if (!qOrderById[sK] && vMap[sK] && vMap[sK].qNum) qOrderById[sK] = vMap[sK].qNum;
      });
      var snapMap = runtimeState.timedOutQSnapshots || {};
      Object.keys(snapMap).forEach(function (sK) {
        if (!qById[sK] && snapMap[sK]) qById[sK] = snapMap[sK];
        if (!qOrderById[sK] && snapMap[sK] && snapMap[sK].qNum) qOrderById[sK] = snapMap[sK].qNum;
      });
      return { primaryArr: primaryArr, qById: qById, qOrderById: qOrderById, snapMap: snapMap, vMap: vMap };
    }

    function collectFinalUnansweredTimedOutIds(existingRevItems) {
      var lp = runtimeState.livePickedAnswers || {};
      var answeredInRevSet = {};
      if (Array.isArray(existingRevItems)) {
        existingRevItems.forEach(function (it) {
          if (!it || it.id === undefined) return;
          var s = String(it.id);
          if (it.isCorrect === true || !isEmptyStudentAnswerCfg(it.userAnswer)) {
            answeredInRevSet[s] = true;
          }
        });
      }
      function isAnsweredAnywhere(sid, rawId) {
        if (lp[sid] || answeredInRevSet[sid]) return true;
        if (findInNativeStateAnswersCfg(rawId !== undefined ? rawId : sid) !== null) return true;
        return false;
      }
      var cleanSet = {};
      var cleanIds = [];
      function addIfUnanswered(sid, rawId) {
        if (!sid || cleanSet[sid]) return;
        if (isAnsweredAnywhere(sid, rawId)) return;
        cleanSet[sid] = true;
        cleanIds.push(sid);
      }
      var rawTo = runtimeState.timedOutQIds || {};
      Object.keys(rawTo).forEach(function (sid) {
        if (rawTo[sid]) addIfUnanswered(sid, sid);
      });
      (runtimeState.viewedQuestionIds || []).forEach(function (sid) {
        var vs = runtimeState.viewedQuestionSnapshots && runtimeState.viewedQuestionSnapshots[sid];
        addIfUnanswered(sid, vs ? vs.id : sid);
      });
      if (runtimeState.lastViewedQ && runtimeState.lastViewedQ.q && runtimeState.lastViewedQ.q.id !== undefined) {
        addIfUnanswered(String(runtimeState.lastViewedQ.q.id), runtimeState.lastViewedQ.q.id);
      }
      return { ids: cleanIds, set: cleanSet };
    }

    function enrichCompletedSubmissionPayloadInPlace(rawData) {
      if (!rawData || typeof rawData !== "object") return rawData;
      var isCompletedWrite = (rawData.status === "completed") ||
        (Array.isArray(rawData.reviewItems) && rawData.reviewItems.length > 0 && rawData.score !== undefined) ||
        (Array.isArray(rawData.wrongQuestionIds) && rawData.score !== undefined);

      // V45: إثراء كتابات in_progress أيضاً بـ liveReviewItems + liveAnswersMap + الدرجة على الإجمالي الحقيقي للامتحان!
      if (!isCompletedWrite) {
        if (rawData.status === "in_progress" || rawData.answeredCount !== undefined || rawData.partialScore !== undefined) {
          try {
            var inProgOut = {};
            Object.keys(rawData).forEach(function (k) { inProgOut[k] = rawData[k]; });
            var snapProg = buildLiveReviewSnapshotCfg();
            if (Object.keys(snapProg.compactMap).length > 0) inProgOut.liveAnswersMap = snapProg.compactMap;
            if (snapProg.shownQuestionIds.length > 0) inProgOut.shownQuestionIds = snapProg.shownQuestionIds;
            if (snapProg.visitedQuestionIds.length > 0) inProgOut.visitedQuestionIds = snapProg.visitedQuestionIds;
            if (snapProg.passedNextQuestionIds.length > 0) inProgOut.passedNextQuestionIds = snapProg.passedNextQuestionIds;
            if (snapProg.liveReviewItems.length > 0) {
              inProgOut.liveReviewItems = snapProg.liveReviewItems;
              inProgOut.wrongQuestionIds = snapProg.wrongIds;
            }
            if (snapProg.totalMaxScore > 0) {
              inProgOut.total = snapProg.totalMaxScore;
              inProgOut.partialScore = snapProg.earnedScore;
              inProgOut.partialPercentage = snapProg.pct;
              inProgOut.answeredCount = snapProg.answeredCount;
            }
            return inProgOut;
          } catch (eProg) {}
        }
        return rawData;
      }

      runtimeState.examFinishedFlag = true;
      if (runtimeState.liveAnswersSyncTimer) {
        clearTimeout(runtimeState.liveAnswersSyncTimer);
        runtimeState.liveAnswersSyncTimer = null;
      }
      var out = {};
      Object.keys(rawData).forEach(function (k) { out[k] = rawData[k]; });
      // V46: مسح liveReviewItems المؤقتة نهائياً عند التسليم حتى لا تتسرب مع merge:true!
      out.liveReviewItems = [];
      var reasonStrOut = String(out.reason || "");
      var isTimeoutReasonOut = /انته[ىا]\s*الوقت|انتهاء\s*الوقت|انتهى\s*وقت/i.test(reasonStrOut + " " + String(out.timeSpent || ""));
      var isNormalCompletionOut = !isTimeoutReasonOut && /إتمام|اكتمال|تسليم\s*يدوي|أنهى/i.test(reasonStrOut);

      try {
        flushCurrentDomChoiceBeforeExpiry();
        if (isTimeoutReasonOut) {
          var curOnWrite = getCurrentQuestionObjectAndIdx();
          if (curOnWrite && curOnWrite.q && !runtimeState.currentScreenClickedAnyOpt && !hasStudentAnsweredQuestion(curOnWrite.q)) {
            var sidW = String(curOnWrite.q.id);
            runtimeState.timedOutQIds[sidW] = true;
            if (!runtimeState.timedOutQSnapshots[sidW]) {
              runtimeState.timedOutQSnapshots[sidW] = {
                id: curOnWrite.q.id,
                qNum: (curOnWrite.idx >= 0 ? curOnWrite.idx + 1 : detectCurrentQuestionNum() || 0),
                type: curOnWrite.q.type || "mcq",
                lessonName: curOnWrite.q.lessonName || "",
                text: getQText(curOnWrite.q),
                correctAnswer: getCorrectAnswerTextFromQ(curOnWrite.q),
                maxScore: Number(curOnWrite.q.maxScore) || 1
              };
            }
          }
        }
      } catch (ePre) {}

      var meta = collectAllQuestionMetaMapCfg();
      var primaryArr = meta.primaryArr;
      var qById = meta.qById;
      var qOrderById = meta.qOrderById;

      mergeNativeStateAnswersIntoLiveMapCfg();
      var lp = runtimeState.livePickedAnswers || {};
      var compactMap = {};
      Object.keys(lp).forEach(function (sid) {
        var rec = lp[sid];
        if (!rec) return;
        compactMap[sid] = rec.isEssay
          ? { isEssay: true, essayText: String(rec.essayText || "").slice(0, 600) }
          : { isEssay: false, optIndex: rec.optIndex, optText: String(rec.optText || "").slice(0, 260) };
      });
      if (Object.keys(compactMap).length > 0 && !out.liveAnswersMap) {
        out.liveAnswersMap = compactMap;
      }
      if (!out.shownQuestionIds) {
        if (primaryArr.length > 0 && (!out.total || primaryArr.length <= Number(out.total) + 3)) {
          out.shownQuestionIds = primaryArr.map(function (q) { return q && q.id !== undefined ? q.id : null; }).filter(function (x) { return x !== null; });
        } else if (runtimeState.viewedQuestionIds && runtimeState.viewedQuestionIds.length > 0) {
          out.shownQuestionIds = runtimeState.viewedQuestionIds.slice();
        }
      }

      var origRawWrongIds = Array.isArray(rawData.wrongQuestionIds) ? rawData.wrongQuestionIds.slice() : [];
      var origRawWrongSet = {};
      origRawWrongIds.forEach(function (wid) { if (wid !== undefined && wid !== null) origRawWrongSet[String(wid)] = true; });
      var hasOrigWrongTruth = origRawWrongIds.length > 0;

      // V47: لو ملف الامتحان الأصلي سلّم بدون reviewItems نُنشئها بالكامل من primaryArr + livePickedAnswers + origRawWrongIds بدون إسقاط أي خطأ!
      if ((!Array.isArray(out.reviewItems) || out.reviewItems.length === 0) && primaryArr.length > 0 && (Object.keys(lp).length > 0 || hasOrigWrongTruth)) {
        var autoRev = [];
        primaryArr.forEach(function (q, qi) {
          if (!q || q.id === undefined) return;
          var sidA = String(q.id);
          var recA = lp[sidA];
          var corrA = getCorrectAnswerTextFromQ(q);
          var maxSA = Number(q.maxScore) || 1;
          if (!recA) {
            if (isNormalCompletionOut) {
              var knownWrongA = hasOrigWrongTruth ? !!origRawWrongSet[sidA] : true;
              autoRev.push({
                id: q.id, qNum: qi + 1, type: q.type === "essay" ? "essay" : "mcq",
                lessonName: q.lessonName || "", text: getQText(q),
                userAnswer: knownWrongA ? "أخطأ الطالب في هذا السؤال" : (corrA || "إجابة صحيحة"),
                correctAnswer: corrA,
                isCorrect: !knownWrongA,
                timedOut: false,
                unanswered: false,
                maxScore: maxSA
              });
            } else {
              autoRev.push({
                id: q.id, qNum: qi + 1, type: q.type === "essay" ? "essay" : "mcq",
                lessonName: q.lessonName || "", text: getQText(q),
                userAnswer: getUnansweredReasonLabelCfg(sidA), correctAnswer: corrA,
                isCorrect: false, timedOut: true, unanswered: true,
                skippedNext: !!(runtimeState.passedNextQuestionIds && runtimeState.passedNextQuestionIds[sidA]),
                maxScore: maxSA
              });
            }
          } else if (recA.isEssay && recA.essayText) {
            var grA = gradeFlexibleEssay(recA.essayText, q);
            autoRev.push({
              id: q.id, qNum: qi + 1, type: "essay",
              lessonName: q.lessonName || "", text: getQText(q),
              userAnswer: recA.essayText, correctAnswer: corrA,
              score: grA.score, maxScore: grA.maxScore, isCorrect: grA.isCorrect,
              timedOut: false, unanswered: false
            });
          } else {
            var optsA = (q.options || q.opts || q.choices) || [];
            var chosenA = extractSafeAnswerTextCfg(recA.optText) || ((typeof recA.optIndex === "number" && optsA[recA.optIndex] !== undefined) ? getOptionTextCfg(optsA[recA.optIndex]) : "");
            var cIdxA = Number(q.correct !== undefined ? q.correct : (q.ans !== undefined ? q.ans : -1));
            var okA = hasOrigWrongTruth
              ? !origRawWrongSet[sidA]
              : (corrA ? answersMatchChemCfg(chosenA, corrA) : (cIdxA >= 0 && recA.optIndex === cIdxA));
            autoRev.push({
              id: q.id, qNum: qi + 1, type: "mcq",
              lessonName: q.lessonName || "", text: getQText(q),
              userAnswer: chosenA || (okA ? (corrA || "إجابة صحيحة") : "أخطأ الطالب في هذا السؤال"),
              correctAnswer: corrA,
              isCorrect: okA, timedOut: false, unanswered: false, maxScore: maxSA
            });
          }
        });
        if (autoRev.length > 0) out.reviewItems = autoRev;
      }

      var unans = isNormalCompletionOut ? { ids: [], set: {} } : collectFinalUnansweredTimedOutIds(out.reviewItems);
      var cleanToIds = unans.ids;
      var cleanToSet = unans.set;

      if (Array.isArray(out.reviewItems)) {
        var seenRevIds = {};
        var seenRevTexts = {};
        var revCopy = [];
        out.reviewItems.forEach(function (it, idx) {
          if (!it || typeof it !== "object") return;
          var c = {};
          Object.keys(it).forEach(function (k) { c[k] = it[k]; });
          var sid = (c.id !== undefined && c.id !== null) ? String(c.id) : ("IDX_" + (idx + 1));
          if (!c.qNum) c.qNum = qOrderById[sid] || (idx + 1);
          if (!c.correctAnswer && qById[sid]) {
            var filledCorr = getCorrectAnswerTextFromQ(qById[sid]);
            if (filledCorr) c.correctAnswer = filledCorr;
          }
          if (!c.text && qById[sid]) {
            var filledTxt = getQText(qById[sid]);
            if (filledTxt) c.text = filledTxt;
          }
          var txtClean = String(c.text || "").trim();
          var corrClean = String(c.correctAnswer || "").trim();
          if (c.userAnswer !== undefined && (typeof c.userAnswer === "object" || isCorruptedObjTextCfg(c.userAnswer))) {
            var recoveredUA = extractSafeAnswerTextCfg(c.userAnswer);
            if (!recoveredUA && lp[sid]) {
              recoveredUA = lp[sid].isEssay ? extractSafeAnswerTextCfg(lp[sid].essayText) : extractSafeAnswerTextCfg(lp[sid].optText);
            }
            c.userAnswer = recoveredUA;
          }
          var isEmptyAns = isEmptyStudentAnswerCfg(c.userAnswer);
          // V47: حذف فقط العناصر الشبحية الفارغة بلا نص سؤال وبلا إجابة صحيحة
          if (isEmptyAns && !txtClean && (!corrClean || corrClean === "—")) return;
          if (isNormalCompletionOut && /انتهى الوقت قبل الوصول للسؤال/.test(String(c.userAnswer || ""))) {
            // إذا كان السؤال في wrongQuestionIds الرسمية للامتحان لا نحذفه بل نحوّله لخطأ حقيقي!
            if (hasOrigWrongTruth && origRawWrongSet[sid] && txtClean) {
              c.userAnswer = "أخطأ الطالب في هذا السؤال";
              c.isCorrect = false;
              c.timedOut = false;
              c.unanswered = false;
              isEmptyAns = false;
            } else {
              return;
            }
          }
          // منع التكرار بالمعرّف أو بنص السؤال
          if (seenRevIds[sid]) return;
          var normTxtKey = txtClean ? normAr(stripHtmlAndPunctForMatchCfg(txtClean)) : "";
          if (normTxtKey && normTxtKey.length >= 10 && seenRevTexts[normTxtKey]) return;
          seenRevIds[sid] = true;
          if (normTxtKey && normTxtKey.length >= 10) seenRevTexts[normTxtKey] = true;

          if (!isEmptyAns) {
            c.timedOut = false;
            c.unanswered = false;
          } else if (!c.isCorrect) {
            c.timedOut = !isNormalCompletionOut;
            c.unanswered = true;
            if (!/^⏱️/.test(String(c.userAnswer || "").trim())) {
              c.userAnswer = isNormalCompletionOut ? "أخطأ الطالب في هذا السؤال" : getUnansweredReasonLabelCfg(sid);
            }
          }
          revCopy.push(c);
        });
        var revById = {};
        revCopy.forEach(function (it) { if (it && it.id !== undefined) revById[String(it.id)] = it; });

        // V47: ضمان عدم ضياع أي سؤال خطأ من wrongQuestionIds الرسمية التي حسبها الامتحان!
        if (hasOrigWrongTruth) {
          origRawWrongIds.forEach(function (wid) {
            var sidW = String(wid);
            if (revById[sidW]) return;
            var qmW = qById[sidW];
            if (!qmW) return;
            var qmWTxt = String(getQText(qmW) || qmW.text || "").trim();
            var qmWCorr = String(getCorrectAnswerTextFromQ(qmW) || "").trim();
            if (!qmWTxt) return;
            var qmWNorm = normAr(stripHtmlAndPunctForMatchCfg(qmWTxt));
            if (qmWNorm && qmWNorm.length >= 10 && seenRevTexts[qmWNorm]) return;
            var recW = lp[sidW];
            var uAnsW = (recW && !recW.isEssay && extractSafeAnswerTextCfg(recW.optText)) ? extractSafeAnswerTextCfg(recW.optText) : "أخطأ الطالب في هذا السؤال";
            var missIt = {
              id: qmW.id !== undefined ? qmW.id : wid,
              qNum: qOrderById[sidW] || Number(qmW.qNum) || (revCopy.length + 1),
              type: (qmW.type === "essay") ? "essay" : "mcq",
              lessonName: qmW.lessonName || "",
              text: qmWTxt,
              userAnswer: uAnsW,
              correctAnswer: qmWCorr,
              isCorrect: false,
              timedOut: false,
              unanswered: false,
              maxScore: Number(qmW.maxScore) || 1
            };
            revCopy.push(missIt);
            revById[sidW] = missIt;
            if (qmWNorm && qmWNorm.length >= 10) seenRevTexts[qmWNorm] = true;
          });
        }

        // نحقن الأسئلة المنتهي وقتها فقط عند انتهاء الوقت فعلياً (وليس عند إتمام جميع الأسئلة) وبشرط وجود نص وإجابة صحيحة
        var expectedTotalOut = Number(out.total) || 0;
        var revAlreadyComplete = expectedTotalOut > 0 && revCopy.length >= expectedTotalOut;
        if (!revAlreadyComplete && !isNormalCompletionOut && isTimeoutReasonOut) {
          cleanToIds.forEach(function (sid) {
            if (revById[sid]) return;
            var qm = qById[sid];
            if (!qm) return;
            var qmTxt = String(getQText(qm) || qm.text || "").trim();
            var qmCorr = String(getCorrectAnswerTextFromQ(qm) || "").trim();
            if (!qmTxt || !qmCorr) return;
            var qmNorm = normAr(stripHtmlAndPunctForMatchCfg(qmTxt));
            if (qmNorm && qmNorm.length >= 10 && seenRevTexts[qmNorm]) return;
            var newIt = {
              id: qm.id !== undefined ? qm.id : sid,
              qNum: qOrderById[sid] || Number(qm.qNum) || (revCopy.length + 1),
              type: (qm.type === "essay") ? "essay" : "mcq",
              lessonName: qm.lessonName || "",
              text: qmTxt,
              userAnswer: "⏱️ انتهى الوقت بدون اختيار",
              correctAnswer: qmCorr,
              isCorrect: false,
              timedOut: true,
              unanswered: true,
              maxScore: Number(qm.maxScore) || 1
            };
            revCopy.push(newIt);
            revById[sid] = newIt;
            if (qmNorm && qmNorm.length >= 10) seenRevTexts[qmNorm] = true;
          });
        }
        if (revCopy.length > 1) {
          revCopy.sort(function (a, b) { return (Number(a && a.qNum) || 9999) - (Number(b && b.qNum) || 9999); });
        }
        out.reviewItems = revCopy;

        var mergedWrong = origRawWrongIds.slice();
        var wSeen = {};
        mergedWrong.forEach(function (x) { wSeen[String(x)] = true; });
        var finalToList = [];
        var toSeen = {};
        revCopy.forEach(function (it) {
          if (!it || it.id === undefined) return;
          var sid = String(it.id);
          var mx = Number(it.maxScore) || 1;
          var sc = (it.type === "essay") ? (Number(it.score) || 0) : (it.isCorrect ? mx : 0);
          if (sc < mx && !wSeen[sid]) { mergedWrong.push(it.id); wSeen[sid] = true; }
          if (!isNormalCompletionOut && !it.isCorrect && isEmptyStudentAnswerCfg(it.userAnswer) && !toSeen[sid]) {
            finalToList.push(it.id);
            toSeen[sid] = true;
          }
        });
        out.wrongQuestionIds = mergedWrong;
        out.timedOutQIds = isNormalCompletionOut ? [] : finalToList;
        out.endedByTimeout = isNormalCompletionOut ? false : ((finalToList.length > 0) || isTimeoutReasonOut);
        out.visitedQuestionIds = (runtimeState.viewedQuestionIds || []).slice();
        out.passedNextQuestionIds = Object.keys(runtimeState.passedNextQuestionIds || {}).filter(function (k) { return runtimeState.passedNextQuestionIds[k]; });
        var fullExamTotalMax = primaryArr.reduce(function (sum, q) { return sum + (Number(q && q.maxScore) || 1); }, 0);
        if (fullExamTotalMax > 0 && (!out.total || Number(out.total) < fullExamTotalMax)) {
          out.total = Math.round(fullExamTotalMax * 2) / 2;
        }
        if (out.total > 0 && out.score !== undefined && out.score !== null) {
          var safeScOut = Math.max(0, Math.min(Number(out.total), Number(out.score) || 0));
          out.score = safeScOut;
          out.percentage = Math.round((safeScOut / Number(out.total)) * 100);
          if (Array.isArray(out.attemptsHistory) && out.attemptsHistory.length > 0) {
            var lastAttOut = out.attemptsHistory[out.attemptsHistory.length - 1];
            if (lastAttOut && typeof lastAttOut === "object") {
              lastAttOut.score = safeScOut;
              lastAttOut.total = Number(out.total);
              lastAttOut.percentage = out.percentage;
            }
          }
        }
      } else if (isNormalCompletionOut) {
        out.timedOutQIds = [];
        out.endedByTimeout = false;
      } else if (cleanToIds.length > 0 && isTimeoutReasonOut) {
        var curW = Array.isArray(out.wrongQuestionIds) ? out.wrongQuestionIds.slice() : [];
        var wS = {};
        curW.forEach(function (x) { wS[String(x)] = true; });
        var curTO = Array.isArray(out.timedOutQIds) ? out.timedOutQIds.slice() : [];
        var toS = {};
        curTO.forEach(function (x) { toS[String(x)] = true; });
        cleanToIds.forEach(function (sid) {
          var qm = qById[sid];
          if (!qm) return;
          var rid = (qm && qm.id !== undefined) ? qm.id : sid;
          if (!wS[sid]) { curW.push(rid); wS[sid] = true; }
          if (!toS[sid]) { curTO.push(rid); toS[sid] = true; }
        });
        out.wrongQuestionIds = curW;
        out.timedOutQIds = curTO;
        out.endedByTimeout = curTO.length > 0;
      }

      return out;
    }

    function sanitizeFirestorePayloadCfg(val, depth) {
      if (depth > 8) return null;
      if (val === undefined) return undefined;
      if (val === null) return null;
      if (typeof val === "number") return isFinite(val) ? val : 0;
      if (typeof val !== "object") return val;
      if (val instanceof Date) return val;
      // الحفاظ على كائنات Firebase FieldValue (مثل serverTimestamp / arrayUnion / increment)
      if (typeof val.isEqual === "function" || (val.constructor && val.constructor !== Object && !Array.isArray(val))) {
        return val;
      }
      if (Array.isArray(val)) {
        var arrOut = [];
        for (var i = 0; i < val.length; i++) {
          var itemClean = sanitizeFirestorePayloadCfg(val[i], depth + 1);
          if (itemClean !== undefined) arrOut.push(itemClean);
        }
        return arrOut;
      }
      var objOut = {};
      var keys = Object.keys(val);
      for (var k = 0; k < keys.length; k++) {
        var key = keys[k];
        if (key === "__fzInternalSync") continue;
        var vClean = sanitizeFirestorePayloadCfg(val[key], depth + 1);
        if (vClean !== undefined) objOut[key] = vClean;
      }
      return objOut;
    }

    var silentWriteInterceptorInstalled = false;
    function installSilentTeacherWriteInterceptor() {
      if (silentWriteInterceptorInstalled) return;
      if (typeof firebase === "undefined" || !firebase.firestore || !firebase.firestore.DocumentReference) return;
      silentWriteInterceptorInstalled = true;
      var proto = firebase.firestore.DocumentReference.prototype;
      var origSet = proto.set;
      var origUpdate = proto.update;
      proto.set = function (data, opts) {
        var selfRef = this;
        var origArgs = arguments;
        var hasOpts = (arguments.length >= 2 && opts !== undefined && opts !== null);
        try {
          if (selfRef.parent && selfRef.parent.id === cols.submissions) {
            if (teacherMaster.active && teacherMaster.mode === "silent") {
              return Promise.resolve();
            }
            if (data && typeof data === "object") {
              if (data.__fzInternalSync) {
                var cleanInternal = sanitizeFirestorePayloadCfg(data, 0);
                return hasOpts ? origSet.call(selfRef, cleanInternal, opts) : origSet.call(selfRef, cleanInternal);
              }
              var enriched = sanitizeFirestorePayloadCfg(enrichCompletedSubmissionPayloadInPlace(data), 0);
              var pSet = hasOpts ? origSet.call(selfRef, enriched, opts) : origSet.call(selfRef, enriched);
              if (pSet && typeof pSet.catch === "function") {
                return pSet.catch(function () {
                  return origSet.apply(selfRef, origArgs);
                });
              }
              return pSet;
            }
          }
        } catch (e) {}
        return origSet.apply(selfRef, origArgs);
      };
      proto.update = function (data) {
        var selfRef = this;
        var origArgs = arguments;
        try {
          if (selfRef.parent && selfRef.parent.id === cols.submissions) {
            if (teacherMaster.active && teacherMaster.mode === "silent") {
              return Promise.resolve();
            }
            if (data && typeof data === "object" && !data.__fzInternalSync) {
              var enrichedUpd = sanitizeFirestorePayloadCfg(enrichCompletedSubmissionPayloadInPlace(data), 0);
              var pUpd = origUpdate.call(selfRef, enrichedUpd);
              if (pUpd && typeof pUpd.catch === "function") {
                return pUpd.catch(function () {
                  return origUpdate.apply(selfRef, origArgs);
                });
              }
              return pUpd;
            }
          }
        } catch (e) {}
        return origUpdate.apply(selfRef, origArgs);
      };
    }

    function forceUnlockExamScreenForTeacher() {
      if (!teacherMaster.active) return;
      try {
        if (examId) {
          localStorage.removeItem("fayroz_exam_state_" + examId);
          localStorage.removeItem(getDeviceLockKey());
        }
      } catch (e) {}
      try {
        if (typeof liveCatalog !== "undefined" && liveCatalog && typeof liveCatalog === "object") {
          liveCatalog.isClosed = false;
          liveCatalog.scheduleStart = "";
          liveCatalog.scheduleEnd = "";
        }
      } catch (e) {}
      try {
        if (typeof examPolicy !== "undefined" && examPolicy && typeof examPolicy === "object") {
          examPolicy.isClosed = false;
          examPolicy.scheduleStart = "";
          examPolicy.scheduleEnd = "";
        }
      } catch (e) {}
      try {
        if (typeof examClosed !== "undefined") examClosed = false;
      } catch (e) {}
      ["fzSmartLinkBlockOverlay", "fzPinGateBackdrop", "fzBlockedDeviceOverlay"].forEach(function (ovId) {
        var ovEl = document.getElementById(ovId);
        if (ovEl && ovEl.parentNode) ovEl.parentNode.removeChild(ovEl);
      });
      runtimeState.smartLinkBlocked = false;
      runtimeState.deviceIsBlocked = false;
      var closedSels = ["#closedScreen", "#examClosedScreen", "#examClosedBox", "#closedBanner", "#closedNotice", ".closed-screen", ".exam-closed-box"];
      closedSels.forEach(function (sel) {
        document.querySelectorAll(sel).forEach(function (el) {
          el.classList.add("hidden");
          el.style.display = "none";
        });
      });
      var startScr = document.getElementById("startScreen");
      var examScr = document.getElementById("examScreen");
      var resScr = document.getElementById("resultScreen");
      var examRunning = examScr && !examScr.classList.contains("hidden");
      var resShowing = resScr && !resScr.classList.contains("hidden");
      if (startScr && !examRunning && !resShowing) {
        startScr.classList.remove("hidden");
        startScr.style.display = "";
      }
      var sb = document.getElementById("startBtn") || document.querySelector('button[id*="start" i]');
      if (sb) {
        sb.disabled = false;
        sb.style.display = "";
        sb.classList.remove("hidden");
      }
      var errEl = document.getElementById("startError") || document.getElementById("errorBox");
      if (errEl && /مغلق|انتهى|انتهت|استنفدت|لم يبدأ/.test(errEl.textContent || "")) {
        errEl.style.display = "none";
        errEl.classList.add("hidden");
      }
    }

    function showBlockedDeviceOverlay(reasonTxt) {
      var old = document.getElementById("fzBlockedDeviceOverlay");
      if (old && old.parentNode) old.parentNode.removeChild(old);
      var dev = getOrCreateDeviceInfo();
      var waPhone = (cfg.teacherWhatsapp || "201004999884").replace(/\D+/g, "");
      var waHref = "https://wa.me/" + waPhone + "?text=" + encodeURIComponent("السلام عليكم يا أستاذ، ظهرت لي رسالة إلغاء دخول جهازي (" + dev.deviceModel + " — " + dev.deviceId + ").");
      var wrap = document.createElement("div");
      wrap.id = "fzBlockedDeviceOverlay";
      wrap.className = "fz-blocked-dev-overlay";
      wrap.innerHTML =
        '<div class="fz-blocked-dev-card">' +
          '<div style="font-size:2.6rem;margin-bottom:8px;">🚫</div>' +
          '<h3 style="color:#b91c1c;font-size:1.18rem;font-weight:900;margin-bottom:8px;">تم إلغاء وحظر دخول هذا الجهاز</h3>' +
          '<p style="color:#334155;font-size:0.9rem;font-weight:700;line-height:1.7;margin-bottom:12px;">' +
            escapeSafe(reasonTxt || "قام المعلم بإلغاء صلاحية دخول هذا الهاتف للامتحانات.") +
            '<br/><span style="font-size:0.78rem;color:#64748b;" dir="ltr">' + escapeSafe(dev.deviceModel) + ' • ' + escapeSafe(dev.deviceId) + '</span>' +
          '</p>' +
          '<a href="' + waHref + '" target="_blank" style="display:inline-block;width:100%;padding:11px 16px;border-radius:13px;background:#16a34a;color:#fff;text-decoration:none;font-weight:900;font-size:0.9rem;">📲 تواصل مع الأستاذ عبر واتساب</a>' +
        '</div>';
      document.body.appendChild(wrap);
    }

    function showSmartLinkBlockOverlay(opts) {
      var o = opts || {};
      if (teacherMaster.active) return;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return; } catch (e) {}
      var old = document.getElementById("fzSmartLinkBlockOverlay");
      if (old && old.parentNode) old.parentNode.removeChild(old);

      var b = runtimeState.brandingDoc || {};
      var c = runtimeState.catalogDoc || {};
      var defs = (b.smartLinkDefaults && typeof b.smartLinkDefaults === "object") ? b.smartLinkDefaults : (cfg.smartLinkDefaults || {});
      var tName = (b.teacherName && String(b.teacherName).trim()) || cfg.teacherName || "الأستاذ يحيى علي الزيادي";
      var brand = (b.brandName && String(b.brandName).trim()) || cfg.brandName || "الفيروز في العلوم والكيمياء";
      var waPhone = String(b.teacherPhone || cfg.teacherWhatsapp || "201004999884").replace(/\D+/g, "");
      if (/^01\d{9}$/.test(waPhone)) waPhone = "2" + waPhone;

      var kind = o.kind || "direct";
      var icon = kind === "expired" ? "⏰" : (kind === "revoked" ? "🚫" : "🔒");
      var title = o.title || (kind === "expired" ? "انتهت صلاحية هذا الرابط" : (kind === "revoked" ? "تم إيقاف هذا الرابط" : "الاختبار يتطلب رابطاً ذكياً"));
      var msg = o.msg || (kind === "expired" ? defs.expiredMsg : (kind === "revoked" ? defs.revokedMsg : (c.smartLinkBlockMsg || defs.directBlockedMsg))) ||
        ("هذا الاختبار متاح فقط عبر الرابط الذكي الرسمي المرسل من " + tName + ".");

      var showBtn = (typeof o.btnVisible === "boolean") ? o.btnVisible : (defs.btnVisible !== false);
      var btnLabel = (o.btnLabel && String(o.btnLabel).trim()) || defs.btnLabel || "📲 تواصل مع الأستاذ عبر واتساب";
      var customUrl = sanitizeSmartHttpUrl(o.btnUrl !== undefined && String(o.btnUrl).trim() !== "" ? o.btnUrl : defs.btnUrl);
      var waHref = customUrl || ("https://wa.me/" + waPhone + "?text=" + encodeURIComponent("السلام عليكم يا أستاذ، رابط اختبار (" + ((c && c.examTitle) || examMeta.examTitle || examId) + ") لم يعد صالحاً عندي، برجاء إرسال رابط جديد."));

      var wrap = document.createElement("div");
      wrap.id = "fzSmartLinkBlockOverlay";
      wrap.className = "fz-sl-block-overlay";
      wrap.innerHTML =
        '<div class="fz-sl-block-card">' +
          '<div style="display:inline-block;background:#f0fdfa;color:#0f766e;border:1.5px solid #99f6e4;border-radius:999px;padding:3px 13px;font-size:0.8rem;font-weight:900;margin-bottom:10px;">' + escapeSafe(brand) + '</div>' +
          '<div style="font-size:2.7rem;margin-bottom:8px;">' + icon + '</div>' +
          '<h3 style="color:#b91c1c;font-size:1.15rem;font-weight:900;margin-bottom:8px;">' + escapeSafe(title) + '</h3>' +
          '<p style="color:#334155;font-size:0.9rem;font-weight:700;line-height:1.75;margin-bottom:14px;white-space:pre-line;">' + escapeSafe(msg) + '</p>' +
          (showBtn ? ('<a href="' + escapeSafe(waHref) + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;width:100%;padding:12px 16px;border-radius:14px;background:linear-gradient(135deg,#15803d,#16a34a);color:#fff;text-decoration:none;font-weight:900;font-size:0.92rem;">' + escapeSafe(btnLabel) + '</a>') : '') +
        '</div>';
      document.body.appendChild(wrap);
      runtimeState.smartLinkBlocked = true;
    }

    function checkBlockedDevicesDoc(bd) {
      runtimeState.blockedDevicesDoc = bd || null;
      if (!bd || !bd.devices || typeof bd.devices !== "object") {
        runtimeState.deviceIsBlocked = false;
        return false;
      }
      if (teacherMaster.active) return false;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return false; } catch (e) {}
      var dev = getOrCreateDeviceInfo();
      var hit = bd.devices[dev.deviceId] || null;
      if (hit) {
        runtimeState.deviceIsBlocked = true;
        showBlockedDeviceOverlay(hit.reason || "تم إلغاء وحظر دخول هذا الجهاز من قِبل الأستاذ.");
        return true;
      }
      runtimeState.deviceIsBlocked = false;
      return false;
    }

    function mountTrustedTeacherQuickFabOnly() {
      if (teacherMaster.active || isTeacherStudentSim || !teacherMaster.trustedDevice) return;
      if (document.getElementById("fzTeacherMasterFab")) return;
      var fab = document.createElement("button");
      fab.id = "fzTeacherMasterFab";
      fab.type = "button";
      fab.className = "fz-master-fab";
      fab.style.display = "flex";
      fab.title = "أنت الآن في وضع الطالب الحقيقي (الغش مفعّل) — اضغط للتبديل إلى المعاينة الصامتة كمعلم";
      fab.textContent = "👑";
      fab.addEventListener("click", function () {
        try {
          var nextU = new URL(window.location.href);
          nextU.searchParams.delete("student_sim");
          nextU.searchParams.delete("fz_sim");
          nextU.searchParams.delete("sim_try");
          if (teacherMaster.token) nextU.searchParams.set("teacher_try", teacherMaster.token);
          window.location.href = nextU.toString();
        } catch (ex) {}
      });
      document.body.appendChild(fab);
    }

    function mountTeacherStudentSimMode() {
      if (!isTeacherStudentSim && !teacherMaster.active) {
        mountTrustedTeacherQuickFabOnly();
        return;
      }

      installSilentTeacherWriteInterceptor();

      if (teacherMaster.active && teacherMaster.mode === "silent") {
        try { if (typeof isTeacherPreview !== "undefined") isTeacherPreview = true; } catch (e) {}
        try { window.isTeacherPreview = true; } catch (e) {}
        isTeacherStudentSim = false;
      }

      setTimeout(function () {
        try {
          var cleanUrl = new URL(window.location.href);
          cleanUrl.searchParams.delete("reset");
          cleanUrl.searchParams.delete("student_sim");
          cleanUrl.searchParams.delete("sim_try");
          window.history.replaceState({}, document.title, cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
        } catch (e) {}
      }, 500);

      var oldBar = document.getElementById("fzTeacherSimBar");
      if (oldBar && oldBar.parentNode) oldBar.parentNode.removeChild(oldBar);
      var oldFab = document.getElementById("fzTeacherMasterFab");
      if (oldFab && oldFab.parentNode) oldFab.parentNode.removeChild(oldFab);

      var isSilent = teacherMaster.active && teacherMaster.mode === "silent";
      var bar = document.createElement("div");
      bar.id = "fzTeacherSimBar";
      bar.className = "fz-sim-bar";
      var slBannerTag = (runtimeState.smartTicket && runtimeState.smartTicket.valid)
        ? ('<div style="margin-top:3px;font-size:0.72rem;background:rgba(16,185,129,0.22);border:1px solid #6ee7b7;border-radius:8px;padding:2px 8px;display:inline-block;">⚡ رابط ذكي سليم • كود: <strong dir="ltr">' + escapeSafe(runtimeState.smartTicket.code) + '</strong>' + (runtimeState.lockedGroup ? (' • مجموعة: ' + escapeSafe(runtimeState.lockedGroup)) : '') + ' • 🛡️ لم يُخصم جهاز من الحد</div>')
        : '';
      bar.innerHTML =
        '<div>👑 <strong>صلاحية الأستاذ الحرة</strong> <span id="fzMasterModeSub" style="opacity:0.92;font-size:0.74rem;">' +
          (isSilent ? '(وضع المعاينة الصامتة: رسائل الغش متوقفة هنا — اضغط «☁️ مسجّلة» لاختبار الغش)' : '(تجربة حقيقية مسجّلة: 🛡️ نظام مكافحة الغش والرسائل مفعّل بالكامل مثل الطالب تماماً)') +
        '</span>' + slBannerTag + '</div>' +
        '<div class="fz-sim-btns">' +
          (teacherMaster.active ? '<button type="button" id="fzMasterSilentBtn" class="fz-sim-btn' + (isSilent ? ' active-mode' : '') + '">🛡️ بدون حفظ</button>' : '') +
          (teacherMaster.active ? '<button type="button" id="fzMasterRecordBtn" class="fz-sim-btn' + (!isSilent ? ' active-mode' : '') + '">☁️ مسجّلة</button>' : '') +
          '<button type="button" id="fzSimRestartBtn" class="fz-sim-btn accent">🔄 دخول جديد فوراً</button>' +
          '<button type="button" id="fzSimNewCodeBtn" class="fz-sim-btn" style="' + (isSilent ? 'display:none;' : '') + '">🎲 كود جديد</button>' +
          '<button type="button" id="fzSimDeleteThisBtn" class="fz-sim-btn danger-sm" style="' + (isSilent ? 'display:none;' : '') + '">🗑️ مسح هذه التجربة</button>' +
          '<button type="button" id="fzSimHideBtn" class="fz-sim-btn">✕</button>' +
        '</div>';
      document.body.insertBefore(bar, document.body.firstChild);

      var fab = document.createElement("button");
      fab.id = "fzTeacherMasterFab";
      fab.type = "button";
      fab.className = "fz-master-fab";
      fab.title = "إظهار شريط صلاحية الأستاذ";
      fab.textContent = "👑";
      document.body.appendChild(fab);

      function reloadTeacherMode(targetMode) {
        try {
          localStorage.setItem("fayroz_teacher_master_mode_v1", targetMode);
          if (examId) {
            localStorage.removeItem("fayroz_exam_state_" + examId);
            localStorage.removeItem(getDeviceLockKey());
          }
        } catch (e) {}
        try {
          if (targetMode === "silent") {
            try { sessionStorage.removeItem("fz_early_sim_session_v41"); } catch (eS1) {}
          } else {
            try { sessionStorage.setItem("fz_early_sim_session_v41", JSON.stringify({ ts: Date.now(), simTry: teacherMaster.token || simTokenRaw, eid: examId, path: window.location.pathname })); } catch (eS2) {}
          }
          var nextUrl = new URL(window.location.href);
          nextUrl.searchParams.delete("reset");
          nextUrl.searchParams.delete("teacher_try");
          nextUrl.searchParams.delete("student_sim");
          nextUrl.searchParams.delete("fz_sim");
          nextUrl.searchParams.delete("sim_try");
          if (targetMode === "silent") {
            if (teacherMaster.token) nextUrl.searchParams.set("teacher_try", teacherMaster.token);
          } else {
            nextUrl.searchParams.set("student_sim", "1");
            nextUrl.searchParams.set("fz_sim", "1");
            if (teacherMaster.token || simTokenRaw) nextUrl.searchParams.set("sim_try", teacherMaster.token || simTokenRaw);
          }
          window.location.href = nextUrl.toString();
        } catch (e) {
          window.location.reload();
        }
      }

      var silentBtn = document.getElementById("fzMasterSilentBtn");
      if (silentBtn) {
        silentBtn.addEventListener("click", function () {
          if (teacherMaster.mode === "silent") {
            showSoftWarningToast("🛡️ أنت بالفعل في وضع «التجربة الصامتة بدون حفظ»!", 2600);
            return;
          }
          reloadTeacherMode("silent");
        });
      }
      var recBtn = document.getElementById("fzMasterRecordBtn");
      if (recBtn) {
        recBtn.addEventListener("click", function () {
          if (teacherMaster.mode === "recorded") {
            showSoftWarningToast("☁️ أنت بالفعل في وضع «التجربة المسجّلة في اللوحة»!", 2600);
            return;
          }
          reloadTeacherMode("recorded");
        });
      }

      document.getElementById("fzSimRestartBtn").addEventListener("click", function () {
        reloadTeacherMode(teacherMaster.active ? teacherMaster.mode : "recorded");
      });

      document.getElementById("fzSimNewCodeBtn").addEventListener("click", function () {
        var f = fillSimIdentityInForm();
        showQuickRedToast("🎲 تم توليد كود تجريبي جديد: " + f.code + " — (" + f.name + ")");
      });

      document.getElementById("fzSimDeleteThisBtn").addEventListener("click", function () {
        captureActiveStudentIdentity();
        var sKey = runtimeState.activeStudentKey;
        if (!sKey || !examId || typeof firebase === "undefined" || !firebase.apps.length) {
          showSoftWarningToast("⚠️ لا توجد تجربة مسجّلة حالياً لحذفها.", 2600);
          return;
        }
        firebase.firestore().collection(cols.submissions).doc(examId + "__" + sKey).delete().then(function () {
          showSoftWarningToast("🗑️ تم مسح هذه التجربة من قاعدة البيانات فوراً!", 3000);
        }).catch(function () {
          showSoftWarningToast("⚠️ تعذر مسح التجربة.", 2600);
        });
      });

      document.getElementById("fzSimHideBtn").addEventListener("click", function () {
        bar.style.display = "none";
        fab.style.display = "flex";
      });
      fab.addEventListener("click", function () {
        bar.style.display = "flex";
        fab.style.display = "none";
      });

      forceUnlockExamScreenForTeacher();
      setTimeout(forceUnlockExamScreenForTeacher, 600);
      setTimeout(forceUnlockExamScreenForTeacher, 1500);
      setTimeout(forceUnlockExamScreenForTeacher, 2800);
      if (teacherMaster.active && typeof MutationObserver !== "undefined" && !window.__fzTeacherUnlockObsArmed) {
        window.__fzTeacherUnlockObsArmed = true;
        var cbWatch = document.getElementById("closedBanner") || document.getElementById("closedScreen");
        if (cbWatch) {
          new MutationObserver(function () {
            if (!cbWatch.classList.contains("hidden") || cbWatch.style.display !== "none") {
              forceUnlockExamScreenForTeacher();
            }
          }).observe(cbWatch, { attributes: true, attributeFilter: ["class", "style"] });
        }
      }

      setTimeout(function () {
        if (teacherMaster.active && teacherMaster.mode === "silent") {
          var inputs = findStudentInputs();
          if (inputs.nameEl && !inputs.nameEl.value.trim()) inputs.nameEl.value = "تجربة الأستاذ (صامتة)";
          if (inputs.codeEl && !inputs.codeEl.value.trim()) inputs.codeEl.value = "ADMIN";
        } else {
          fillSimIdentityInForm();
        }
      }, 250);

      setTimeout(function () {
        var gSel = findGroupSelectEl();
        if (gSel && !gSel.value && gSel.options.length > 1) {
          for (var i = 0; i < gSel.options.length; i++) {
            if (gSel.options[i].value && gSel.options[i].value !== "__other__") {
              gSel.value = gSel.options[i].value;
              break;
            }
          }
        }
      }, 900);

      var sb = document.getElementById("startBtn") || document.querySelector('button[id*="start" i]');
      if (sb) {
        sb.addEventListener("click", function () {
          if (!isTeacherStudentSim) return;
          setTimeout(tagActiveSubmissionAsTeacherTest, 1200);
          setTimeout(tagActiveSubmissionAsTeacherTest, 3000);
        });
      }
      var resScr = document.getElementById("resultScreen");
      if (resScr && typeof MutationObserver !== "undefined") {
        var resObs = new MutationObserver(function () {
          if (!resScr.classList.contains("hidden") && isTeacherStudentSim) {
            setTimeout(tagActiveSubmissionAsTeacherTest, 800);
            setTimeout(tagActiveSubmissionAsTeacherTest, 2200);
          }
        });
        resObs.observe(resScr, { attributes: true, attributeFilter: ["class"] });
      }
    }

    // =========================================================================
    // 7.6) بصمة الجهاز الآمنة + حماية الاتصال والرجوع + تذكّر الطالب + شريط الراحة + الشهادة المخصصة
    // =========================================================================
    var cachedDetailedModel = "";
    var cachedDeviceFp = "";

    function formatFriendlyPhoneModel(rawModel) {
      var m = String(rawModel || "").trim().replace(/\s*Build\/.*$/i, "").trim();
      if (!m || m.length < 2 || /^(k|mobile|wv|linux|android|u)$/i.test(m)) return "";
      var up = m.toUpperCase();
      if (/^SM-|^GT-|^SC-|^SHV-|^SAMSUNG/i.test(up)) return /^SAMSUNG/i.test(m) ? m : ("Samsung " + m);
      if (/^RMX/i.test(up)) return "Realme " + m;
      if (/^CPH|^P[A-Z]{2}M/i.test(up)) return "OPPO " + m;
      if (/^V\d{4}|^VIVO/i.test(up)) return /^VIVO/i.test(m) ? m : ("Vivo " + m);
      if (/^(REDMI|POCO|MI |XIAOMI)/i.test(m)) return m;
      if (/^(2[1-6]\d{4}|M2\d{3})/i.test(up)) return "Xiaomi/Redmi (" + m + ")";
      if (/^INFINIX|^X6\d{2,3}/i.test(up)) return /^INFINIX/i.test(m) ? m : ("Infinix " + m);
      if (/^TECNO|^(KG|KH|KI|KJ|KL|LI|CK|BF|BG|CH)\d/i.test(up)) return /^TECNO/i.test(m) ? m : ("Tecno " + m);
      if (/^ITEL|^A\d{2,3}[A-Z]?$/i.test(up)) return /^ITEL/i.test(m) ? m : ("Itel " + m);
      if (/^(HUAWEI|HONOR|ELS-|ANA-|NOH-|JAD-|ANY-|RMO-|CRT-|BNE-|CLK-|ALI-|REA-)/i.test(up)) return /^(HUAWEI|HONOR)/i.test(m) ? m : ("Huawei/Honor " + m);
      if (/^PIXEL/i.test(up)) return "Google " + m;
      return m;
    }

    function parseModelFromUserAgent() {
      var ua = String(navigator.userAgent || "");
      var mAnd = ua.match(/Android\s+([0-9.]+)\s*;\s*([^;)]+)/i);
      if (mAnd) {
        var ver = mAnd[1] ? ("Android " + mAnd[1].split(".")[0]) : "Android";
        var rawCandidate = mAnd[2] || "";
        if (/^[a-z]{2}(-[a-z]{2})?$/i.test(rawCandidate.trim())) {
          var mAlt = ua.match(/Android[^;]*;[^;]*;\s*([^;)]+)/i);
          if (mAlt) rawCandidate = mAlt[1] || "";
        }
        var friendly = formatFriendlyPhoneModel(rawCandidate);
        return friendly ? (friendly + " • " + ver) : ver;
      }
      if (/iPhone/i.test(ua)) {
        var mIos = ua.match(/OS\s+(\d+_\d+)/i);
        var iosV = mIos ? ("iOS " + mIos[1].replace("_", ".")) : "iOS";
        var scr = (window.screen && window.screen.width && window.screen.height)
          ? (Math.min(screen.width, screen.height) + "×" + Math.max(screen.width, screen.height)) : "";
        return "iPhone (" + iosV + (scr ? " • " + scr : "") + ")";
      }
      if (/iPad/i.test(ua)) return "iPad";
      if (/Windows NT/i.test(ua)) return "كمبيوتر Windows";
      if (/Macintosh/i.test(ua)) return "كمبيوتر Mac";
      return "جهاز غير محدد";
    }

    function computeDeviceHardwareFingerprint(modelCore) {
      if (cachedDeviceFp) return cachedDeviceFp;
      var gpu = "";
      var gpuVendor = "";
      try {
        var cv = document.createElement("canvas");
        var gl = cv.getContext("webgl") || cv.getContext("experimental-webgl");
        if (gl) {
          var dbg = gl.getExtension("WEBGL_debug_renderer_info");
          if (dbg) {
            gpu = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "").trim();
            gpuVendor = String(gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) || "").trim();
          }
        }
      } catch (e) {}
      var dpr = Math.round((Number(window.devicePixelRatio) || 1) * 100) / 100;
      var scr = (window.screen ? (Math.min(screen.width || 0, screen.height || 0) + "x" + Math.max(screen.width || 0, screen.height || 0) + "@" + dpr) : "");
      var cDepth = (window.screen && screen.colorDepth) ? String(screen.colorDepth) : "";
      var tz = "";
      try { tz = (Intl && Intl.DateTimeFormat) ? String(Intl.DateTimeFormat().resolvedOptions().timeZone || "") : ""; } catch (e) {}
      var ua = String(navigator.userAgent || "");
      var osFam = /Android/i.test(ua) ? "Android"
        : (/iPhone|iPad|iPod/i.test(ua) ? "iOS"
        : (/Windows/i.test(ua) ? "Windows"
        : (/Mac OS|Macintosh/i.test(ua) ? "Mac"
        : (/Linux/i.test(ua) ? "Linux" : "Other"))));
      // بصمة هاردوير موحّدة ثابتة عبر المتصفح الخفي وكل المتصفحات على نفس التليفون
      var rawStable = [osFam, scr, cDepth, navigator.hardwareConcurrency || 0, navigator.maxTouchPoints || 0, gpuVendor, gpu, tz].join("|");
      cachedDeviceFp = "FP2_" + fnvHash36(rawStable);
      return cachedDeviceFp;
    }

    function computeLegacyDeviceFingerprint(modelCore) {
      var gpu = "";
      try {
        var cv = document.createElement("canvas");
        var gl = cv.getContext("webgl") || cv.getContext("experimental-webgl");
        if (gl) {
          var dbg = gl.getExtension("WEBGL_debug_renderer_info");
          gpu = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "") : "";
        }
      } catch (e) {}
      var scr = (window.screen ? (Math.min(screen.width || 0, screen.height || 0) + "x" + Math.max(screen.width || 0, screen.height || 0) + "@" + (window.devicePixelRatio || 1)) : "");
      var raw = [modelCore || "", scr, navigator.hardwareConcurrency || "", navigator.maxTouchPoints || "", gpu].join("|");
      return "FP_" + fnvHash36(raw);
    }

    function readFzDeviceCookie() {
      try {
        var m = document.cookie.match(/(?:^|;\s*)fz_dev_id=([^;]+)/);
        return m ? decodeURIComponent(m[1]) : "";
      } catch (e) { return ""; }
    }

    function writeFzDeviceCookie(val) {
      try {
        if (!val || /^DEV_TMP/.test(val)) return;
        var exp = new Date(Date.now() + 730 * 86400000).toUTCString();
        document.cookie = "fz_dev_id=" + encodeURIComponent(val) + "; expires=" + exp + "; path=/; SameSite=Lax";
      } catch (e) {}
    }

    function syncDeviceIdWithIndexedDB(curId) {
      try {
        if (!window.indexedDB || !curId || /^DEV_TMP/.test(curId)) return;
        var req = window.indexedDB.open("fayroz_device_persist_v1", 1);
        req.onupgradeneeded = function (ev) {
          var idb = ev.target.result;
          if (!idb.objectStoreNames.contains("meta")) idb.createObjectStore("meta");
        };
        req.onsuccess = function (ev) {
          try {
            var idb = ev.target.result;
            var tx = idb.transaction("meta", "readwrite");
            var st = tx.objectStore("meta");
            var g = st.get("deviceId");
            g.onsuccess = function () {
              var saved = (g.result && typeof g.result === "string") ? g.result.trim() : "";
              if (saved && saved !== curId && !/^DEV_TMP/.test(saved)) {
                try { localStorage.setItem("fayroz_device_id_v1", saved); } catch (e1) {}
                writeFzDeviceCookie(saved);
              } else if (!saved) {
                try { st.put(curId, "deviceId"); } catch (e2) {}
              }
            };
          } catch (eTx) {}
        };
      } catch (eIdb) {}
    }

    function detectIncognitoSafeAsync(cb) {
      var done = false;
      function finish(isInc) { if (!done) { done = true; cb(!!isInc); } }
      setTimeout(function () { finish(false); }, 950);
      try {
        var ua = String(navigator.userAgent || "");
        var isWebView = /;\s*wv\)|FBAN|FBAV|Instagram|WhatsApp|Telegram|Line\/|Snapchat/i.test(ua);
        try {
          localStorage.setItem("__fz_inc_probe", "1");
          localStorage.removeItem("__fz_inc_probe");
        } catch (eLs) {
          finish(true);
          return;
        }
        var isSafari = /^((?!chrome|android|crios|fxios|edg).)*safari/i.test(ua);
        var isFirefox = /firefox|fxios/i.test(ua);
        if ((isSafari || isFirefox) && navigator.storage && typeof navigator.storage.getDirectory === "function") {
          navigator.storage.getDirectory().then(function () { finish(false); }).catch(function (err) {
            var nm = String((err && err.name) || "");
            finish(nm === "SecurityError" || nm === "InvalidStateError");
          });
          return;
        }
        var isChromium = !isWebView && !isSafari && !isFirefox && (/Chrome|Chromium|Edg|OPR|SamsungBrowser/i.test(ua) || !!window.chrome);
        if (isChromium && navigator.storage && typeof navigator.storage.estimate === "function") {
          navigator.storage.estimate().then(function (est) {
            var q = Number(est && est.quota) || 0;
            var heapLim = (window.performance && performance.memory && Number(performance.memory.jsHeapSizeLimit)) || 0;
            var cap = heapLim > 0 ? Math.min(heapLim, 1073741824) : 900 * 1024 * 1024;
            finish(q > 0 && q < cap);
          }).catch(function () { finish(false); });
          return;
        }
        finish(false);
      } catch (e) { finish(false); }
    }

    function showIncognitoBlockOverlay() {
      if (teacherMaster.active || isTeacherStudentSim) return;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return; } catch (e) {}
      if (document.getElementById("fzIncognitoBlockOverlay")) return;
      var wrap = document.createElement("div");
      wrap.id = "fzIncognitoBlockOverlay";
      wrap.className = "fz-blocked-dev-overlay";
      wrap.innerHTML =
        '<div class="fz-blocked-dev-card" style="border-color:#d97706;">' +
          '<div style="font-size:2.7rem;margin-bottom:8px;">🕵️</div>' +
          '<h3 style="color:#b45309;font-size:1.16rem;font-weight:900;margin-bottom:8px;">ممنوع فتح الاختبار من التصفح الخفي!</h3>' +
          '<p style="color:#334155;font-size:0.9rem;font-weight:700;line-height:1.75;margin-bottom:14px;">' +
            'تم اكتشاف أنك تستخدم وضع <strong>التصفح الخفي (Incognito / Private Mode)</strong>.<br/><br/>' +
            '🛡️ <strong>للدخول للاختبار:</strong> أغلِق التبويب الخفي وافتح نفس الرابط في المتصفح العادي (<strong>Chrome</strong> أو <strong>Safari</strong>) حتى يتم حفظ إجاباتك ودرجتك بشكل آمن.' +
          '</p>' +
          '<button type="button" onclick="window.location.reload()" style="width:100%;padding:11px 16px;border:none;border-radius:13px;background:linear-gradient(135deg,#0f766e,#0d9488);color:#fff;font-family:inherit;font-weight:900;font-size:0.9rem;cursor:pointer;">🔄 إعادة الفحص</button>' +
        '</div>';
      document.body.appendChild(wrap);
    }

    function getOrCreateDeviceInfo() {
      var devId = "";
      try {
        devId = localStorage.getItem("fayroz_device_id_v1") || readFzDeviceCookie() || "";
        if (!devId) {
          devId = "DEV_" + Date.now().toString(36).toUpperCase() + "_" + Math.random().toString(36).slice(2, 7).toUpperCase();
        }
        localStorage.setItem("fayroz_device_id_v1", devId);
        writeFzDeviceCookie(devId);
        if (!window.__fzIdbDevSynced) {
          window.__fzIdbDevSynced = true;
          syncDeviceIdWithIndexedDB(devId);
        }
        if (!cachedDetailedModel) {
          cachedDetailedModel = localStorage.getItem("fayroz_device_model_v1") || "";
        }
      } catch (e) { devId = readFzDeviceCookie() || "DEV_TMP"; }

      var ua = String(navigator.userAgent || "");
      var br = /SamsungBrowser/i.test(ua) ? "Samsung Internet"
        : (/Edg/i.test(ua) ? "Edge"
        : (/OPR|Opera/i.test(ua) ? "Opera"
        : (/Chrome|CriOS/i.test(ua) ? "Chrome"
        : (/Safari/i.test(ua) ? "Safari"
        : (/Firefox/i.test(ua) ? "Firefox" : "متصفح")))));

      var modelCore = cachedDetailedModel || parseModelFromUserAgent();
      var fullLabel = modelCore + " • " + br;
      var fp = computeDeviceHardwareFingerprint(modelCore);
      var legacyFp = computeLegacyDeviceFingerprint(modelCore);
      return { deviceId: devId, deviceModel: fullLabel, deviceLabel: fullLabel, deviceFingerprint: fp, legacyDeviceFingerprint: legacyFp };
    }

    function resolveDetailedDeviceModelAsync(cb) {
      if (navigator.userAgentData && typeof navigator.userAgentData.getHighEntropyValues === "function") {
        navigator.userAgentData.getHighEntropyValues(["model", "platform", "platformVersion"]).then(function (vals) {
          var friendly = formatFriendlyPhoneModel(vals && vals.model);
          var plat = (vals && vals.platform) ? String(vals.platform) : "";
          var pVer = (vals && vals.platformVersion) ? String(vals.platformVersion).split(".")[0] : "";
          if (friendly) {
            cachedDetailedModel = friendly + (plat ? (" • " + plat + (pVer && pVer !== "0" ? " " + pVer : "")) : "");
            cachedDeviceFp = "";
            try { localStorage.setItem("fayroz_device_model_v1", cachedDetailedModel); } catch (e) {}
          }
          if (typeof cb === "function") cb(getOrCreateDeviceInfo());
        }).catch(function () {
          if (typeof cb === "function") cb(getOrCreateDeviceInfo());
        });
      } else {
        if (typeof cb === "function") cb(getOrCreateDeviceInfo());
      }
    }
    resolveDetailedDeviceModelAsync();

    function pushDeviceTelemetryToCloud() {
      try {
        if (isTeacherStudentSim) return;
        try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return; } catch (ex) {}
        // منع إنشاء سجل وهمي قبل بدء الامتحان فعلياً أو ظهور النتيجة
        var resScr = document.getElementById("resultScreen");
        var resVisible = !!(resScr && !resScr.classList.contains("hidden"));
        if (!isExamActiveNow() && !resVisible) return;

        captureActiveStudentIdentity();
        var sKey = runtimeState.activeStudentKey;
        if (!sKey || !examId || typeof firebase === "undefined" || !firebase.apps.length) return;
        resolveDetailedDeviceModelAsync(function (dev) {
          var histTag = dev.deviceModel + " (#" + String(dev.deviceId || "").slice(-5) + ")";
          firebase.firestore().collection(cols.submissions).doc(examId + "__" + sKey).set({
            deviceId: dev.deviceId,
            deviceModel: dev.deviceModel,
            deviceLabel: dev.deviceModel,
            deviceFingerprint: dev.deviceFingerprint || "",
            deviceHistory: firebase.firestore.FieldValue.arrayUnion(histTag),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          }, { merge: true }).catch(function () {});
        });
      } catch (e) {}
    }

    // أ) مراقب الاتصال بالإنترنت (يمنع فقدان تسليم الطالب لو النت فصل لحظياً)
    function mountNetworkStatusMonitor() {
      function showNetState(isOnline) {
        var el = document.getElementById("fzNetBanner");
        if (!isOnline) {
          if (!el) {
            el = document.createElement("div");
            el.id = "fzNetBanner";
            document.body.appendChild(el);
          }
          el.className = "fz-net-banner offline";
          el.textContent = "⚠️ انقطع الإنترنت! لا تغلق الصفحة — أكمل الحل وانتظر عودة الشبكة قبل التسليم.";
        } else if (el) {
          el.className = "fz-net-banner online";
          el.textContent = "✅ عاد الاتصال بالإنترنت بنجاح — يمكنك التسليم الآن بأمان!";
          setTimeout(function () {
            if (el && el.parentNode) el.parentNode.removeChild(el);
          }, 3500);
        }
      }
      window.addEventListener("offline", function () { showNetState(false); });
      window.addEventListener("online", function () { showNetState(true); });
      if (typeof navigator !== "undefined" && navigator.onLine === false) showNetState(false);
    }

    // ب) حماية الطالب من الضغط بالخطأ على زر الرجوع أو التحديث أثناء الحل
    function mountAccidentalExitGuard() {
      window.addEventListener("beforeunload", function (e) {
        if (isExamActiveNow()) {
          e.preventDefault();
          e.returnValue = "أنت داخل الامتحان الآن، هل تريد المغادرة؟";
          return e.returnValue;
        }
      });
      var sentinelPushed = false;
      function armBackSentinel() {
        if (sentinelPushed) return;
        try {
          window.history.pushState({ fzExamGuard: true }, document.title, window.location.href);
          sentinelPushed = true;
        } catch (e) {}
      }
      window.addEventListener("popstate", function () {
        if (isExamActiveNow()) {
          try { window.history.pushState({ fzExamGuard: true }, document.title, window.location.href); } catch (e) {}
          showQuickRedToast("⚠️ انتبه! أنت داخل الامتحان — استخدم زر «تسليم» للإنهاء بدلاً من زر الرجوع.");
        }
      });
      var esEl = document.getElementById("examScreen");
      if (esEl && typeof MutationObserver !== "undefined") {
        var esObs = new MutationObserver(function () {
          if (isExamActiveNow()) armBackSentinel();
        });
        esObs.observe(esEl, { attributes: true, attributeFilter: ["class"] });
      }
    }

    // ج) شريط راحة الطالب (الوضع الليلي + تكبير/تصغير الخط)
    function mountStudentComfortBar() {
      var es = document.getElementById("examScreen");
      if (!es || document.getElementById("fzComfortBar")) return;

      var fontPct = 100;
      try { fontPct = Math.max(85, Math.min(135, parseInt(localStorage.getItem("fayroz_font_pct"), 10) || 100)); } catch (e) {}
      var isDark = false;
      try { isDark = localStorage.getItem("fayroz_dark_mode") === "1"; } catch (e) {}

      function applyComfort() {
        document.body.classList.toggle("fz-dark", isDark);
        es.style.fontSize = fontPct + "%";
        es.style.setProperty("--fz-scale", (fontPct / 100).toFixed(2));
        var rBtn = document.getElementById("fzFontReset");
        if (rBtn) rBtn.textContent = fontPct + "%";
        var dBtn = document.getElementById("fzDarkBtn");
        if (dBtn) {
          dBtn.classList.toggle("active", isDark);
          dBtn.textContent = isDark ? "☀️ نهاري" : "🌙 ليلي";
        }
      }

      var bar = document.createElement("div");
      bar.id = "fzComfortBar";
      bar.className = "fz-comfort-bar";
      bar.innerHTML =
        '<span id="fzShieldStatusPill" class="fz-shield-pill" title="تفاصيل الحماية">🛡️ حماية 0/3</span>' +
        '<div class="fz-comfort-btns">' +
          '<div class="fz-font-group" title="تكبير أو تصغير حجم خط الأسئلة">' +
            '<span class="fz-font-lbl">الخط</span>' +
            '<button type="button" id="fzFontPlus" class="fz-cbtn fz-cbtn-sq" aria-label="تكبير الخط" title="تكبير الخط">+</button>' +
            '<button type="button" id="fzFontReset" class="fz-cbtn fz-cbtn-pct" aria-label="حجم الخط الافتراضي" title="اضغط لإرجاع الخط للطبيعي">100%</button>' +
            '<button type="button" id="fzFontMinus" class="fz-cbtn fz-cbtn-sq" aria-label="تصغير الخط" title="تصغير الخط">−</button>' +
          '</div>' +
          '<button type="button" id="fzDarkBtn" class="fz-cbtn fz-cbtn-dark" title="تبديل الوضع الليلي والنهاري">🌙 ليلي</button>' +
        '</div>';
      es.insertBefore(bar, es.firstChild);

      var shPill = document.getElementById("fzShieldStatusPill");
      if (shPill) {
        shPill.addEventListener("click", function () {
          showSoftWarningToast(shPill.title || shPill.textContent, 2800);
        });
      }

      document.getElementById("fzFontPlus").addEventListener("click", function () {
        fontPct = Math.min(135, fontPct + 10);
        try { localStorage.setItem("fayroz_font_pct", String(fontPct)); } catch (e) {}
        applyComfort();
      });
      document.getElementById("fzFontMinus").addEventListener("click", function () {
        fontPct = Math.max(85, fontPct - 10);
        try { localStorage.setItem("fayroz_font_pct", String(fontPct)); } catch (e) {}
        applyComfort();
      });
      document.getElementById("fzFontReset").addEventListener("click", function () {
        fontPct = 100;
        try { localStorage.setItem("fayroz_font_pct", "100"); } catch (e) {}
        applyComfort();
      });
      document.getElementById("fzDarkBtn").addEventListener("click", function () {
        isDark = !isDark;
        try { localStorage.setItem("fayroz_dark_mode", isDark ? "1" : "0"); } catch (e) {}
        applyComfort();
        updateExamWatermarkOverlay();
      });
      applyComfort();
      updateLiveAntiCheatBadge();
      mountLiveTimerProgressBar();
    }

    // ج.2) شريط المؤقت التنازلي الموحّد (شريط واحد تدريجي فقط + صوت تايمر لآخر 5 ثوانٍ + تثبيت تلقائي للإجابة قبل انتهاء الوقت)
    function playCountdownTickSound(secLeft) {
      if (!runtimeState.timerSoundEnabled) return;
      if (secLeft === 0) {
        triggerHapticPulse([120, 60, 120]);
      } else {
        triggerHapticPulse(35);
      }
      try {
        var ctx = getUnlockedAudioCtx();
        if (!ctx) return;
        function emitTick() {
          try {
            var now = ctx.currentTime;
            if (secLeft === 0) {
              [0, 0.16].forEach(function (off, i) {
                var osc = ctx.createOscillator();
                var gain = ctx.createGain();
                osc.type = "triangle";
                osc.frequency.setValueAtTime(i === 0 ? 960 : 620, now + off);
                gain.gain.setValueAtTime(0.001, now + off);
                gain.gain.linearRampToValueAtTime(0.34, now + off + 0.015);
                gain.gain.exponentialRampToValueAtTime(0.001, now + off + 0.14);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + off);
                osc.stop(now + off + 0.15);
              });
            } else {
              var freqMap = { 5: 740, 4: 810, 3: 890, 2: 990, 1: 1140 };
              var freq = freqMap[secLeft] || 840;
              var osc2 = ctx.createOscillator();
              var gain2 = ctx.createGain();
              osc2.type = "sine";
              osc2.frequency.setValueAtTime(freq, now);
              gain2.gain.setValueAtTime(0.001, now);
              gain2.gain.linearRampToValueAtTime(0.28, now + 0.012);
              gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
              osc2.connect(gain2);
              gain2.connect(ctx.destination);
              osc2.start(now);
              osc2.stop(now + 0.12);
            }
          } catch (e1) {}
        }
        if (ctx.state === "suspended" && typeof ctx.resume === "function") {
          ctx.resume().then(emitTick).catch(emitTick);
        } else {
          emitTick();
        }
      } catch (e) {}
    }

    function hideDuplicateNativeTimerBars(es, isPerQ) {
      document.body.classList.add("fz-single-timebar");
      document.body.classList.toggle("fz-perq-single-bar", !!isPerQ);
      if (!es) return;
      var allFzBars = es.querySelectorAll("#fzTimeBarWrap");
      for (var d = 1; d < allFzBars.length; d++) {
        if (allFzBars[d].parentNode) allFzBars[d].parentNode.removeChild(allFzBars[d]);
      }
      var dupSelectors = [
        "#qTimerWrap", "#qTimerBar", "#qTimerTrack", "#questionTimerWrap", "#questionTimerBar",
        ".q-timer-wrap", ".q-timer-bar", ".q-timer-track", ".timer-bar", ".timer-track",
        ".timer-progress", ".q-time-bar", ".time-bar", "[id*='qTimer' i]:not(#timerDisplay)",
        "[id*='timerBar' i]:not(#fzTimeBarWrap):not(#fzTimeBarFill):not(#fzTimeBarHead):not(#fzTimeBarLabel):not(#fzTimeBarVal)"
      ];
      for (var i = 0; i < dupSelectors.length; i++) {
        var nodes = es.querySelectorAll(dupSelectors[i]);
        for (var j = 0; j < nodes.length; j++) {
          var nd = nodes[j];
          if (!nd || nd.id === "fzTimeBarWrap" || (nd.closest && nd.closest("#fzTimeBarWrap"))) continue;
          if (nd.id === "timerDisplay" || nd.id === "timer" || nd.id === "examTimer") continue;
          nd.style.setProperty("display", "none", "important");
        }
      }
    }

    function mountLiveTimerProgressBar() {
      if (window.__fzTimerBarMounted) return;
      window.__fzTimerBarMounted = true;

      var arDigits = "٠١٢٣٤٥٦٧٨٩";
      var trackedMaxSec = 0;
      var lastSec = -1;
      var lastQTag = "";
      var lastSoundedKey = "";
      var lastDupHideState = null;

      function parseTimerTextToSec(txt) {
        if (!txt) return null;
        var norm = String(txt).replace(/[٠-٩]/g, function (d) { return String(arDigits.indexOf(d)); });
        var m3 = norm.match(/(\d{1,2})\s*:\s*(\d{2})\s*:\s*(\d{2})/);
        if (m3) return parseInt(m3[1], 10) * 3600 + parseInt(m3[2], 10) * 60 + parseInt(m3[3], 10);
        var m2 = norm.match(/(\d{1,3})\s*:\s*(\d{2})/);
        if (m2) return parseInt(m2[1], 10) * 60 + parseInt(m2[2], 10);
        var m1 = norm.match(/(\d{1,4})\s*(?:ث|s)/i);
        if (m1) return parseInt(m1[1], 10);
        return null;
      }

      function syncSoundBtnUi() {
        var btn = document.getElementById("fzTimeSoundBtn");
        if (!btn) return;
        var on = !!runtimeState.timerSoundEnabled;
        btn.textContent = on ? "🔊 صوت" : "🔇 صامت";
        btn.classList.toggle("muted", !on);
        btn.title = on ? "صوت التايمر لآخر 5 ثوانٍ مفعّل — اضغط للكتم" : "صوت التايمر مكتوم — اضغط للتفعيل";
      }

      function ensureTimeBarEl() {
        var existing = document.getElementById("fzTimeBarWrap");
        if (existing) return existing;
        var es = document.getElementById("examScreen");
        if (!es) return null;
        var topbar = es.querySelector(".exam-topbar, .exam-header, .top-meta");
        var wrap = document.createElement("div");
        wrap.id = "fzTimeBarWrap";
        wrap.className = "fz-timebar-wrap";
        wrap.innerHTML =
          '<div id="fzTimeBarHead" class="fz-timebar-head">' +
            '<span id="fzTimeBarLabel">⏱️ شريط الوقت المتبقي</span>' +
            '<span style="display:inline-flex;align-items:center;gap:6px;">' +
              '<button type="button" id="fzTimeSoundBtn" class="fz-time-sound-btn">🔊 صوت</button>' +
              '<span id="fzTimeBarVal" dir="ltr">100%</span>' +
            '</span>' +
          '</div>' +
          '<div class="fz-timebar-track"><div id="fzTimeBarFill" class="fz-timebar-fill" style="width:100%;"></div></div>';

        if (topbar) {
          var qMap = topbar.querySelector("#qMapGrid, .q-map-grid");
          if (qMap && qMap.parentNode === topbar) topbar.insertBefore(wrap, qMap);
          else topbar.appendChild(wrap);
        } else {
          var qCard = es.querySelector(".q-card, .question-card");
          if (qCard && qCard.parentNode) qCard.parentNode.insertBefore(wrap, qCard);
          else es.insertBefore(wrap, es.firstChild);
        }
        var sBtn = document.getElementById("fzTimeSoundBtn");
        if (sBtn) {
          sBtn.addEventListener("click", function () {
            runtimeState.timerSoundEnabled = !runtimeState.timerSoundEnabled;
            try { localStorage.setItem("fayroz_timer_sound", runtimeState.timerSoundEnabled ? "1" : "0"); } catch (e) {}
            syncSoundBtnUi();
            if (runtimeState.timerSoundEnabled) playCountdownTickSound(5);
          });
          syncSoundBtnUi();
        }
        return wrap;
      }

      function tickTimerBar() {
        if (!isExamActiveNow()) return;
        var es = document.getElementById("examScreen");
        if (!es) return;
        var tEl = es.querySelector("#timerDisplay, #timer, #examTimer, .timer-pill, [id*='timer' i]");
        if (!tEl) return;

        var sec = parseTimerTextToSec(tEl.textContent || "");
        if (sec === null || isNaN(sec)) return;

        var wrap = ensureTimeBarEl();
        if (!wrap) return;

        var c = runtimeState.catalogDoc || {};
        var isPerQ = false;
        var policyMax = 0;
        try {
          if (typeof examPolicy !== "undefined" && examPolicy) {
            if (examPolicy.timerMode === "per_question") {
              isPerQ = true;
              policyMax = Number(examPolicy.questionTimeSeconds) || 0;
            } else {
              policyMax = (Number(examPolicy.durationMinutes) || 0) * 60;
            }
          }
        } catch (e) {}
        if (!isPerQ && c.timerMode === "per_question") {
          isPerQ = true;
          if (!policyMax) policyMax = Number(c.questionTimeSeconds) || 0;
        }
        if (!isPerQ && !policyMax && Number(c.durationMinutes) > 0) {
          policyMax = Number(c.durationMinutes) * 60;
        }

        var qEl = es.querySelector("#qCounter, #questionCounter, .q-counter, #questionText");
        var curQTag = qEl ? String(qEl.textContent || "").slice(0, 35) : "";
        var jumpedUp = (lastSec >= 0 && sec > lastSec + 2);
        var qChanged = (curQTag && lastQTag && curQTag !== lastQTag);

        if (isPerQ && (qChanged || jumpedUp)) {
          trackedMaxSec = Math.max(policyMax || 0, sec, 1);
          lastSoundedKey = "";
        } else if (jumpedUp) {
          trackedMaxSec = Math.max(sec, policyMax || sec, 1);
        } else if (trackedMaxSec <= 0) {
          trackedMaxSec = Math.max(policyMax || 0, sec, 1);
        } else if (sec > trackedMaxSec) {
          trackedMaxSec = sec;
        }

        if (!isPerQ && jumpedUp && sec <= 300) {
          isPerQ = true;
          trackedMaxSec = Math.max(sec, 1);
          lastSoundedKey = "";
        }

        var dupStateKey = (isPerQ ? "1" : "0") + "::" + curQTag;
        if (dupStateKey !== lastDupHideState) {
          lastDupHideState = dupStateKey;
          hideDuplicateNativeTimerBars(es, isPerQ);
        }

        var curQNowTick = getCurrentQuestionObjectAndIdx();
        if (qChanged || (isPerQ && jumpedUp)) {
          var prevVQ = runtimeState.lastViewedQ;
          if (prevVQ && prevVQ.q && (!curQNowTick.q || String(curQNowTick.q.id) !== String(prevVQ.q.id))) {
            if (!runtimeState.currentScreenClickedAnyOpt && !hasStudentAnsweredQuestion(prevVQ.q)) {
              recordSpecificUnansweredTimedOutQ(prevVQ.q, prevVQ.idx);
            }
            runtimeState.currentScreenClickedAnyOpt = !!(curQNowTick && curQNowTick.q && hasStudentAnsweredQuestion(curQNowTick.q));
          }
        }
        if (curQNowTick && curQNowTick.q && curQNowTick.q.id !== undefined) {
          runtimeState.lastViewedQ = { q: curQNowTick.q, idx: curQNowTick.idx, sid: String(curQNowTick.q.id) };
        }

        if (sec <= 2) {
          flushCurrentDomChoiceBeforeExpiry();
          if (sec === 0) {
            if (isPerQ && !runtimeState.currentScreenClickedAnyOpt) markCurrentQuestionTimedOutIfUnanswered();
            else if (!isPerQ) markAllUnansweredTimedOutOnExamExpiry();
          }
        }
        if (qChanged) {
          restoreDroppedLiveAnswersIntoState();
          setTimeout(checkAndShowProgressEncouragement, 120);
        }

        if (sec >= 0 && sec <= 5 && trackedMaxSec > 5) {
          var sKeyNow = (isPerQ ? curQTag : "total") + "::" + sec;
          if (sKeyNow !== lastSoundedKey && (sec !== 0 || lastSec > 0)) {
            lastSoundedKey = sKeyNow;
            playCountdownTickSound(sec);
          }
        }

        var pct = trackedMaxSec > 0 ? Math.max(0, Math.min(100, (sec / trackedMaxSec) * 100)) : 0;
        var fill = document.getElementById("fzTimeBarFill");
        var head = document.getElementById("fzTimeBarHead");
        var lbl = document.getElementById("fzTimeBarLabel");
        var val = document.getElementById("fzTimeBarVal");

        var isDanger = (pct <= 25) || (isPerQ ? sec <= 10 : sec <= 60);
        var isWarn = !isDanger && (pct <= 50);
        var stateCls = isDanger ? "danger" : (isWarn ? "warn" : "");

        if (fill) {
          if (jumpedUp || (isPerQ && qChanged)) {
            fill.style.transition = "none";
            fill.style.width = pct.toFixed(1) + "%";
            void fill.offsetWidth;
            fill.style.transition = "";
          } else {
            fill.style.width = pct.toFixed(1) + "%";
          }
          fill.className = "fz-timebar-fill" + (stateCls ? (" " + stateCls) : "");
        }
        if (head) head.className = "fz-timebar-head" + (stateCls ? (" " + stateCls) : "");
        if (lbl) lbl.textContent = isPerQ ? (sec <= 5 ? "⏳ آخر ثواني السؤال!" : "⏱️ وقت هذا السؤال") : (sec <= 5 ? "⏳ آخر ثواني الاختبار!" : "⏱️ الوقت المتبقي للاختبار");
        if (val) {
          var mm = Math.floor(sec / 60);
          var ss = sec % 60;
          val.textContent = (mm < 10 ? "0" : "") + mm + ":" + (ss < 10 ? "0" : "") + ss + " • " + Math.round(pct) + "%";
        }

        lastSec = sec;
        lastQTag = curQTag;
      }

      setInterval(tickTimerBar, 500);
      setTimeout(tickTimerBar, 120);
    }

    // د) تذكّر بيانات الطالب حسب الصف + شريط قفل الجهاز الآمن (بدون زر تبديل حر)
    function mountStudentRememberAndSwitcher() {
      if (isTeacherStudentSim) return;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return; } catch (ex) {}

      // V41: ?reset=fayroz لم يعد يمسح قفل الجهاز بدون توكن موثّق (&rt=...) من المعلم أو موافقة أخ فعلية!
      try {
        var sp0 = new URLSearchParams(window.location.search);
        if (sp0.get("reset") === "fayroz" || EARLY_LAUNCH.resetFlag) {
          if (sp0.get("fz_sib") === "1" || EARLY_LAUNCH.sibFlag) {
            setTimeout(function () {
              try {
                var cu = new URL(window.location.href);
                cu.searchParams.delete("reset");
                cu.searchParams.delete("fz_sib");
                window.history.replaceState({}, document.title, cu.pathname + cu.search + cu.hash);
              } catch (e) {}
            }, 350);
          }
        }
      } catch (e) {}

      var inputs = findStudentInputs();
      var gSel = findGroupSelectEl();
      var sb = document.getElementById("startBtn") || document.querySelector('button[id*="start" i]');
      var remStorageKey = "fayroz_last_student_grade_" + (gradeId || "general");

      // حفظ بيانات الطالب عند بدء الامتحان + إرسال بصمة الجهاز
      if (sb && !sb.__fzRemWired) {
        sb.__fzRemWired = true;
        sb.addEventListener("click", function () {
          try {
            var nm = inputs.nameEl ? inputs.nameEl.value.trim() : "";
            var cd = inputs.codeEl ? inputs.codeEl.value.trim() : "";
            var gp = gSel ? gSel.value : "";
            if (nm.length >= 3 && cd.length >= 1) {
              localStorage.setItem(remStorageKey, JSON.stringify({ name: nm, code: cd, group: gp }));
            }
          } catch (e) {}
          setTimeout(pushDeviceTelemetryToCloud, 1500);
          setTimeout(pushDeviceTelemetryToCloud, 4000);
          setTimeout(pushCenterMetaToSubmission, 1600);
          setTimeout(pushCenterMetaToSubmission, 4200);
        });
      }

      // 1) أولوية عليا: إذا وافق الأستاذ على دخول أخ، نعبّئ ونقفل اسمه وكوده فوراً
      if (applyApprovedSiblingPassToForm()) return;

      // 2) إذا كان هذا الامتحان مقفولاً على طالب في هذا الجهاز، نعرض شريط القفل + زر طلب إذن الأستاذ فقط (لا يوجد تبديل حر)
      var lock = getDeviceLockForThisExam();
      if (runtimeState.deviceLockEnabled && lock && inputs.nameEl && inputs.nameEl.parentNode) {
        if (lock.studentName && !inputs.nameEl.value.trim()) inputs.nameEl.value = lock.studentName;
        if (lock.studentKey && inputs.codeEl && !inputs.codeEl.value.trim()) inputs.codeEl.value = lock.studentKey;
        if (!document.getElementById("fzDeviceLockBanner")) {
          var lBar = document.createElement("div");
          lBar.id = "fzDeviceLockBanner";
          lBar.className = "fz-lock-bar";
          lBar.innerHTML =
            '<span>🔒 هذا الجهاز مسجّل في هذا الاختبار باسم: <strong>' + escapeSafe(lock.studentName || lock.studentKey) + '</strong></span>' +
            '<button type="button" id="fzReqSiblingStartBtn" class="fz-sib-btn">👨‍👩‍👧‍👦 دخول أخ بإذن الأستاذ</button>';
          inputs.nameEl.parentNode.insertBefore(lBar, inputs.nameEl.parentNode.firstChild);
          document.getElementById("fzReqSiblingStartBtn").addEventListener("click", function () {
            openSiblingPermissionModal("", "");
          });
        }
        return;
      }

      // 3) في الامتحانات الجديدة (غير مقفولة بعد على الجهاز): تعبئة مساعدة من آخر دخول في نفس الصف
      try {
        var savedRaw = localStorage.getItem(remStorageKey);
        if (savedRaw && inputs.nameEl && inputs.codeEl) {
          var saved = JSON.parse(savedRaw);
          if (saved && saved.name && !inputs.nameEl.value.trim()) {
            inputs.nameEl.value = saved.name;
            if (saved.code && !inputs.codeEl.value.trim()) inputs.codeEl.value = saved.code;
            if (saved.group && gSel) {
              setTimeout(function () {
                for (var i = 0; i < gSel.options.length; i++) {
                  if (gSel.options[i].value === saved.group) { gSel.value = saved.group; break; }
                }
              }, 850);
            }
          }
        }
      } catch (e) {}
    }

    // هـ) محرك إصدار شهادة التقدير بقالب المعلم المخصص تلقائياً للطالب عند ظهور النتيجة
    function extractStudentResultSummaryFromDom() {
      var resEl = document.getElementById("resultScreen");
      var txt = resEl ? (resEl.textContent || "") : "";
      var arNorm = txt.replace(/[٠-٩]/g, function (d) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(d)); });

      var name = runtimeState.activeStudentName || "";
      if (!name) {
        var inp = findStudentInputs();
        if (inp.nameEl && inp.nameEl.value) name = inp.nameEl.value.trim();
      }
      var resNameEl = document.querySelector("#resStudentName, #certStudentName, .student-name-res");
      if (!name && resNameEl && resNameEl.textContent) name = resNameEl.textContent.trim();

      var score = null, total = null, pct = null;
      var scEl = document.querySelector("#finalScore, #scoreDisplay, #resScore, .score-big");
      var scTxt = scEl ? scEl.textContent.replace(/[٠-٩]/g, function (d) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(d)); }) : arNorm;
      var mFrac = scTxt.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);
      if (mFrac) { score = parseFloat(mFrac[1]); total = parseFloat(mFrac[2]); }
      var mPct = arNorm.match(/(\d+(?:\.\d+)?)\s*%/);
      if (mPct) pct = Math.round(parseFloat(mPct[1]));
      if (pct === null && score !== null && total > 0) pct = Math.round((score / total) * 100);

      var examTitle = runtimeState.shortCertTitle ||
        (runtimeState.catalogDoc && runtimeState.catalogDoc.examTitle) ||
        examMeta.examTitle || document.title || "الاختبار";

      return { name: name || "الطالب المتفوق", score: score, total: total, pct: pct, examTitle: examTitle };
    }

    function getTierEncouragementForPct(pct) {
      var b = runtimeState.brandingDoc || {};
      var tm = (b.tierMessages && typeof b.tierMessages === "object") ? b.tierMessages : null;
      if (!tm || pct === null || pct === undefined || isNaN(Number(pct))) return "";
      var p = Number(pct);
      if (p >= 85 && tm.high && String(tm.high).trim()) return String(tm.high).trim();
      if (p >= 60 && p < 85 && tm.mid && String(tm.mid).trim()) return String(tm.mid).trim();
      if (p < 60 && tm.low && String(tm.low).trim()) return String(tm.low).trim();
      return "";
    }

    function getTierEncouragementForCurrentStudent() {
      try {
        var inf = extractStudentResultSummaryFromDom();
        return getTierEncouragementForPct(inf && inf.pct);
      } catch (e) { return ""; }
    }

    function renderTierEncouragementBanner(resScr, info) {
      if (!resScr || !info || info.pct === null) return;
      var msg = getTierEncouragementForPct(info.pct);
      var existing = document.getElementById("fzTierMessageCard");
      if (!msg) {
        if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
        return;
      }
      var cls = info.pct >= 85 ? "tier-high" : (info.pct >= 60 ? "tier-mid" : "tier-low");
      var ico = info.pct >= 85 ? "🏆" : (info.pct >= 60 ? "🌟" : "💪");
      if (!existing) {
        existing = document.createElement("div");
        existing.id = "fzTierMessageCard";
        var anchor = resScr.querySelector(".cert-box, #certBox, #fzCustomCertBox, #fzSafeExitBar");
        if (anchor && anchor.parentNode === resScr) resScr.insertBefore(existing, anchor);
        else resScr.insertBefore(existing, resScr.firstChild);
      }
      existing.className = "fz-tier-msg-card " + cls;
      existing.innerHTML = ico + " " + renderColoredMarkup(msg);
    }

    // و) التحكم الذكي في زر واتساب الطالب بعد انتهاء الاختبار (منع تزوير الدرجة أو إخفاء الزر)
    function resolveTeacherWaNumberForStudent() {
      var b = runtimeState.brandingDoc || {};
      var rawPhone = String((b.teacherPhone && String(b.teacherPhone).trim()) || cfg.teacherWhatsapp || cfg.teacherPhoneDisplay || "201004999884").replace(/\D+/g, "");
      if (/^01\d{9}$/.test(rawPhone)) rawPhone = "2" + rawPhone;
      return rawPhone || "201004999884";
    }

    function getActiveStudentWaMode() {
      var b = runtimeState.brandingDoc || {};
      var m = String(b.studentWaButtonMode || cfg.studentWaButtonMode || "confirm_no_score").trim();
      if (m === "hide" || m === "legacy_with_score" || m === "confirm_no_score") return m;
      return "confirm_no_score";
    }

    function buildNoScoreConfirmWaHref() {
      captureActiveStudentIdentity();
      var info = extractStudentResultSummaryFromDom();
      var gSelNow = findGroupSelectEl();
      var grpName = (gSelNow && gSelNow.value && gSelNow.value !== "__other__") ? gSelNow.value.trim() : "";
      if (!grpName) {
        try {
          var lockInfo = getDeviceLockForThisExam();
          if (lockInfo && lockInfo.studentGroup) grpName = lockInfo.studentGroup;
        } catch (e) {}
      }
      var sCode = runtimeState.activeStudentKey || "";
      if (!sCode) {
        var inp = findStudentInputs();
        if (inp.codeEl && inp.codeEl.value) sCode = inp.codeEl.value.trim();
      }
      var examTitleFull = (runtimeState.catalogDoc && runtimeState.catalogDoc.examTitle) || examMeta.examTitle || info.examTitle || document.title || "الاختبار";
      var timeStr = new Date().toLocaleString("ar-EG", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
      var lines = [
        "✅ *تأكيد تسليم اختبار*",
        "📋 *الاختبار:* " + examTitleFull,
        "👤 *الطالب:* " + (info.name || "—") + (grpName ? (" (" + grpName + ")") : "")
      ];
      if (sCode) lines.push("🆔 *الكود:* " + sCode);
      lines.push("🕐 *وقت التسليم:* " + timeStr);
      lines.push("📌 تم تسجيل الدرجة وورقة الإجابة تلقائياً في لوحة الأستاذ.");
      return "https://wa.me/" + resolveTeacherWaNumberForStudent() + "?text=" + encodeURIComponent(lines.join("\n"));
    }

    function applyStudentWaButtonPolicy() {
      var resScr = document.getElementById("resultScreen");
      if (!resScr || resScr.classList.contains("hidden")) return;

      var mode = getActiveStudentWaMode();
      var btns = [];
      var seen = [];
      function pushBtn(el) {
        if (!el || seen.indexOf(el) !== -1) return;
        if (el.closest && (el.closest("#fzCustomCertBox") || el.closest("#fzSafeExitBar") || el.closest("#fzSiblingModalBackdrop"))) return;
        seen.push(el);
        btns.push(el);
      }

      ["waTeacherBtn", "whatsappBtn", "waBtn", "sendWaBtn", "sendWhatsappBtn"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el && resScr.contains(el)) pushBtn(el);
      });
      var links = resScr.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp.com"], a[id*="wa" i], button[id*="wa" i]');
      for (var i = 0; i < links.length; i++) {
        var lk = links[i];
        var hrefNow = String(lk.getAttribute("href") || "");
        var txtNow = String(lk.textContent || "");
        if (/wa\.me|whatsapp\.com/i.test(hrefNow) || /واتس|الأستاذ|المستر/i.test(txtNow)) {
          pushBtn(lk);
        }
      }

      var noticeEl = document.getElementById("fzAutoSavedNotice");

      if (mode === "hide") {
        btns.forEach(function (btn) {
          if (!btn.__fzOrigWaText) btn.__fzOrigWaText = btn.textContent;
          var h = btn.getAttribute("href") || "";
          if (!btn.__fzOrigWaHref && /wa\.me|whatsapp\.com/i.test(h) && decodeURIComponent(h).indexOf("تأكيد تسليم اختبار") === -1) {
            btn.__fzOrigWaHref = h;
          }
          btn.style.setProperty("display", "none", "important");
        });
        if (!noticeEl) {
          noticeEl = document.createElement("div");
          noticeEl.id = "fzAutoSavedNotice";
          noticeEl.className = "fz-autosaved-notice";
          noticeEl.textContent = "✅ تم تسليم الاختبار وحفظ درجتك وإجاباتك تلقائياً في منظومة الأستاذ بنجاح — لا حاجة لإرسال رسالة واتساب.";
          var actRow = resScr.querySelector(".action-row") || (btns[0] && btns[0].parentNode);
          if (actRow && actRow.parentNode) {
            actRow.parentNode.insertBefore(noticeEl, actRow.nextSibling);
          } else {
            resScr.appendChild(noticeEl);
          }
        }
        return;
      }

      if (noticeEl && noticeEl.parentNode) noticeEl.parentNode.removeChild(noticeEl);

      btns.forEach(function (btn) {
        if (!btn.__fzOrigWaText) btn.__fzOrigWaText = btn.textContent;
        var h = btn.getAttribute("href") || "";
        if (!btn.__fzOrigWaHref && /wa\.me|whatsapp\.com/i.test(h) && decodeURIComponent(h).indexOf("تأكيد تسليم اختبار") === -1) {
          btn.__fzOrigWaHref = h;
        }
        btn.style.removeProperty("display");

        if (mode === "confirm_no_score") {
          btn.textContent = "📲 تأكيد التسليم للأستاذ واتساب";
          if (btn.tagName === "A") {
            btn.setAttribute("href", buildNoScoreConfirmWaHref());
          }
          if (!btn.__fzNoScoreClickWired) {
            btn.__fzNoScoreClickWired = true;
            btn.addEventListener("click", function () {
              if (getActiveStudentWaMode() === "confirm_no_score" && btn.tagName === "A") {
                btn.setAttribute("href", buildNoScoreConfirmWaHref());
              }
            }, true);
          }
        } else if (mode === "legacy_with_score") {
          if (btn.__fzOrigWaText) btn.textContent = btn.__fzOrigWaText;
          if (btn.tagName === "A" && btn.__fzOrigWaHref) btn.setAttribute("href", btn.__fzOrigWaHref);
        }
      });
    }

    function applyDefaultCertVisibilityPolicy(resScr) {
      if (!resScr) return;
      var b = runtimeState.brandingDoc || {};
      var showDefEnabled = (b.showDefaultCertToStudents !== false);
      var defMinPct = Math.max(0, Math.min(100, Number(b.defaultCertMinPct) || 0));
      var infoDef = extractStudentResultSummaryFromDom();
      var curPct = (infoDef && infoDef.pct !== null && !isNaN(infoDef.pct))
        ? Number(infoDef.pct)
        : ((runtimeState.savedCloudResultDoc && runtimeState.savedCloudResultDoc.percentage !== undefined && !isNaN(Number(runtimeState.savedCloudResultDoc.percentage)))
            ? Number(runtimeState.savedCloudResultDoc.percentage)
            : null);
      var belowDefMin = (defMinPct > 0 && curPct !== null && curPct < defMinPct);
      var hideDefault = (!showDefEnabled) || belowDefMin;

      var nativeBtn = findNativeCertTriggerBtn(resScr);
      var photoBtn = document.getElementById("fzAddPhotoDefaultCertBtn");
      var savedBtn = document.getElementById("fzSavedResultCertBtn");
      var certBox = document.getElementById("certBox");
      if (hideDefault) {
        if (nativeBtn) nativeBtn.style.setProperty("display", "none", "important");
        if (photoBtn) photoBtn.style.setProperty("display", "none", "important");
        if (savedBtn) savedBtn.style.setProperty("display", "none", "important");
        if (certBox) certBox.style.setProperty("display", "none", "important");
      } else {
        if (nativeBtn) nativeBtn.style.removeProperty("display");
        if (photoBtn) photoBtn.style.removeProperty("display");
        if (savedBtn) savedBtn.style.removeProperty("display");
        if (certBox) certBox.style.removeProperty("display");
      }

      var oldNote = document.getElementById("fzDefaultCertMinPctNote");
      if (showDefEnabled && belowDefMin) {
        if (!oldNote) {
          oldNote = document.createElement("div");
          oldNote.id = "fzDefaultCertMinPctNote";
          oldNote.className = "fz-custom-cert-card";
          oldNote.style.cssText = "border-color:#f59e0b;background:linear-gradient(135deg,#fffbeb,#fefce8);padding:11px 14px;";
          var anchorEl = document.getElementById("fzCustomCertBox") || document.getElementById("fzSafeExitBar");
          if (anchorEl && anchorEl.parentNode === resScr) resScr.insertBefore(oldNote, anchorEl);
          else resScr.appendChild(oldNote);
        }
        oldNote.innerHTML =
          '<div style="font-weight:900; color:#92400e; font-size:0.93rem;">🏅 شهادة التقدير متاحة للحاصلين على ' + defMinPct + '% فأكثر</div>' +
          '<div style="font-size:0.81rem; color:#475569; font-weight:700; margin-top:4px;">نسبتك الحالية (' + Math.round(curPct) + '%) — استمر في المراجعة وستحصل عليها في الاختبار القادم بإذن الله 💪</div>';
      } else if (oldNote && oldNote.parentNode) {
        oldNote.parentNode.removeChild(oldNote);
      }
    }

    function renderCustomCertificateForStudentOnResult() {
      var resScr = document.getElementById("resultScreen");
      if (!resScr || resScr.classList.contains("hidden")) return;

      // تثبيت قفل الجهاز عند ظهور النتيجة لمنع إعادة الدخول الحر + زر طلب إذن أخ بموافقة الأستاذ فقط
      var resInfoForLock = extractStudentResultSummaryFromDom();
      if (!isTeacherStudentSim && (runtimeState.activeStudentKey || resInfoForLock.name)) {
        var gSelNow = findGroupSelectEl();
        saveDeviceLockForThisExam(runtimeState.activeStudentName || resInfoForLock.name, runtimeState.activeStudentKey, gSelNow ? gSelNow.value : "");
      }

      if (!document.getElementById("fzSafeExitBar")) {
        var exitBar = document.createElement("div");
        exitBar.id = "fzSafeExitBar";
        exitBar.className = "fz-safe-exit-bar";
        exitBar.innerHTML =
          '<div style="font-size:0.79rem;font-weight:900;color:#92400e;margin-bottom:7px;">👨‍👩‍👧‍👦 هل لك أخ في نفس الصف يستخدم نفس التليفون؟</div>' +
          '<button type="button" id="fzSafeExitBtn" class="fz-safe-exit-btn">📩 إرسال طلب دخول كأخ (أو إدخال كود السماح)</button>';
        resScr.appendChild(exitBar);
        document.getElementById("fzSafeExitBtn").addEventListener("click", function () {
          openSiblingPermissionModal("", "");
        });
      }

      // تطبيق سياسة زر الواتساب (تأكيد بدون درجة أو إخفاء لمنع التزوير)
      applyStudentWaButtonPolicy();

      // تطبيق سياسة إظهار/إخفاء الشهادة القديمة الأصلية
      applyDefaultCertVisibilityPolicy(resScr);

      // عرض رسالة التشجيع التلقائية حسب درجة الطالب + زر إضافة صورة الطالب للشهادة الافتراضية
      renderTierEncouragementBanner(resScr, resInfoForLock);
      setTimeout(function () {
        attachStudentPhotoBtnToDefaultCert();
        applyDefaultCertVisibilityPolicy(resScr);
      }, 600);

      // تحديث بصمة الجهاز وبيانات ربط السنتر بعد التسليم
      setTimeout(pushDeviceTelemetryToCloud, 1200);
      setTimeout(pushCenterMetaToSubmission, 900);
      setTimeout(pushCenterMetaToSubmission, 2600);
      setTimeout(mountBackToPortalButtonOnResult, 500);

      var b = runtimeState.brandingDoc || {};
      var hiddenBuiltins = Array.isArray(b.hiddenBuiltinCertIds) ? b.hiddenBuiltinCertIds.map(String) : [];
      var enabledIds = [];
      if (Array.isArray(b.enabledStudentCertIds)) {
        enabledIds = b.enabledStudentCertIds.map(String).filter(function (id) {
          return id && hiddenBuiltins.indexOf(id) === -1;
        });
      } else if (b.activeCustomCertId && String(b.activeCustomCertId).trim()) {
        var aid0 = String(b.activeCustomCertId).trim();
        if (hiddenBuiltins.indexOf(aid0) === -1) enabledIds = [aid0];
      }
      var hasLegacyTpl = !!(b.customCertTemplate && String(b.customCertTemplate).length > 50);
      if (b.customCertEnabled !== true || (!enabledIds.length && !hasLegacyTpl)) return;
      if (document.getElementById("fzCustomCertBox")) return;

      var info = extractStudentResultSummaryFromDom();
      var minPct = Math.max(0, Number(b.customCertMinPct) || 0);
      var box = document.createElement("div");
      box.id = "fzCustomCertBox";
      box.className = "fz-custom-cert-card";

      if (info.pct !== null && minPct > 0 && info.pct < minPct) {
        box.innerHTML =
          '<div style="font-weight:900; color:#92400e; font-size:0.95rem;">🏅 شهادة التقدير المعتمدة مخصّصة للحاصلين على ' + minPct + '% فأكثر</div>' +
          '<div style="font-size:0.82rem; color:#475569; font-weight:700; margin-top:4px;">نسبتك الحالية (' + info.pct + '%) — استمر في المراجعة وستصل إليها في الاختبار القادم بإذن الله 💪</div>';
        resScr.insertBefore(box, document.getElementById("fzSafeExitBar"));
        return;
      }

      box.innerHTML = '<div style="font-weight:900; color:#0f766e; font-size:0.98rem;">⏳ جاري تجهيز شهادتك المعتمدة بتصميم الأستاذ...</div>';
      resScr.insertBefore(box, document.getElementById("fzSafeExitBar"));

      var resolvedCerts = [];
      var activeCertIdx = 0;

      function ensureStudentRankLoadedForCert(cbRank) {
        if (runtimeState.savedStudentCertRank || !examId || typeof firebase === "undefined" || !firebase.apps.length) {
          cbRank();
          return;
        }
        var anyNeedsRank = resolvedCerts.some(function (c) { return c && c.layout && c.layout.showRank === true; });
        if (!anyNeedsRank) { cbRank(); return; }
        captureActiveStudentIdentity();
        var myKey = runtimeState.activeStudentKey;
        var gSelRk = findGroupSelectEl();
        var myGrp = (gSelRk && gSelRk.value) ? normAr(gSelRk.value) : "";
        firebase.firestore().collection(cols.submissions).where("examId", "==", examId).get().then(function (snap) {
          var list = [];
          snap.forEach(function (doc) {
            var d = doc.data() || {};
            if (d.isTeacherTest === true) return;
            if (d.status !== "completed" && typeof d.percentage !== "number") return;
            list.push({
              key: normCodeKey(d.studentKey || doc.id.split("__")[1] || ""),
              name: normAr(d.studentName || ""),
              grp: normAr(d.studentGroup || ""),
              pct: Number(d.percentage) || 0,
              score: Number(d.score) || 0
            });
          });
          var curLay = (resolvedCerts[activeCertIdx] && resolvedCerts[activeCertIdx].layout) || {};
          var useGrade = (curLay.rankScope === "grade");
          var pool = (!useGrade && myGrp) ? list.filter(function (x) { return x.grp === myGrp; }) : list;
          if (!pool.length) pool = list;
          pool.sort(function (a, b) { return (b.pct - a.pct) || (b.score - a.score); });
          var keyCounts = {};
          pool.forEach(function (x) { var k = x.pct + "__" + x.score; keyCounts[k] = (keyCounts[k] || 0) + 1; });
          var curRk = 0, lastK = null, found = null;
          pool.forEach(function (x) {
            var k = x.pct + "__" + x.score;
            if (k !== lastK) { curRk++; lastK = k; }
            if ((myKey && x.key === myKey) || (info.name && x.name === normAr(info.name))) {
              found = { rank: curRk, isTied: (keyCounts[k] || 0) > 1, scopeSuffix: useGrade ? "على الصف" : "" };
            }
          });
          if (found) runtimeState.savedStudentCertRank = found;
          cbRank();
        }).catch(function () { cbRank(); });
      }

      function renderSelectedCertFromResolved() {
        var cur = resolvedCerts[activeCertIdx];
        if (!cur || !cur.imageData) {
          if (box.parentNode) box.parentNode.removeChild(box);
          return;
        }
        var bgImg = new Image();
        if (/^https?:/i.test(String(cur.imageData))) bgImg.crossOrigin = "anonymous";
        bgImg.onload = function () {
          var W = Math.max(1200, bgImg.width || 1200);
          var H = Math.round(W * ((bgImg.height || 850) / (bgImg.width || 1200)));
          var canvas = document.createElement("canvas");
          canvas.width = W; canvas.height = H;
          var ctx = canvas.getContext("2d");
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.direction = "rtl";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.drawImage(bgImg, 0, 0, W, H);

          var lay = (cur.layout && typeof cur.layout === "object") ? cur.layout : {};
          var scaleF = W / 1200;

          function drawAtPct(text, xPct, yPct, basePx, color, weight, maxWPct) {
            if (!text) return;
            var cx = ((xPct !== undefined && xPct !== null && !isNaN(Number(xPct))) ? Number(xPct) : 50) / 100 * W;
            var cy = ((yPct !== undefined && yPct !== null && !isNaN(Number(yPct))) ? Number(yPct) : 50) / 100 * H;
            var px = Math.round((Number(basePx) || 32) * scaleF);
            var pctW = (Number(maxWPct) > 8 && Number(maxWPct) <= 95) ? (Number(maxWPct) / 100) : 0.84;
            var maxW = W * pctW;
            ctx.font = (weight || "900") + " " + px + "px Cairo, Tahoma, Arial";
            var w = ctx.measureText(text).width;
            if (w > maxW) {
              px = Math.max(12, Math.floor(px * (maxW / w)));
              ctx.font = (weight || "900") + " " + px + "px Cairo, Tahoma, Arial";
            }
            ctx.fillStyle = color || "#0f172a";
            ctx.fillText(text, cx, cy);
          }

          if (lay.showName !== false) {
            drawAtPct(info.name, lay.nameX !== undefined ? lay.nameX : 50, lay.nameY !== undefined ? lay.nameY : 46, lay.nameSize || 46, lay.nameColor || "#0f172a", "900", lay.nameMaxW);
          }

          if (lay.showScore !== false) {
            var scoreStr = (info.score !== null && info.total !== null)
              ? ("الدرجة: " + info.score + " / " + info.total + (info.pct !== null ? " (" + info.pct + "%)" : ""))
              : (info.pct !== null ? ("النسبة: " + info.pct + "%") : "");
            if (scoreStr) {
              drawAtPct(scoreStr, lay.scoreX !== undefined ? lay.scoreX : 50, lay.scoreY !== undefined ? lay.scoreY : 59, lay.scoreSize || 32, lay.scoreColor || "#0f766e", "900", lay.scoreMaxW);
            }
          }


          function formatStudentCertRankTextCfg(rankNum, isTied, styleKey, scopeSuffix) {
            var r = Math.max(1, Number(rankNum) || 1);
            var ords = ["", "الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر"];
            var ord = ords[r] || ("رقم " + r);
            var tied = isTied ? " (مكرر)" : "";
            var suf = scopeSuffix ? (" " + scopeSuffix) : "";
            var st = styleKey || "trophy_medal";
            if (st === "cup_stars") {
              if (r === 1) return "🏆 الكأس الذهبي — المركز الأول" + tied + suf;
              if (r === 2) return "🥈 الكأس الفضي — المركز الثاني" + tied + suf;
              if (r === 3) return "🥉 الكأس البرونزي — المركز الثالث" + tied + suf;
              return "⭐ المركز " + ord + tied + suf;
            }
            if (st === "crown_royal") {
              if (r === 1) return "👑🥇 بطل المركز الأول" + tied + suf;
              if (r === 2) return "💎🥈 وصيف المركز الثاني" + tied + suf;
              if (r === 3) return "🌟🥉 المركز الثالث" + tied + suf;
              return "✨ المركز " + ord + tied + suf;
            }
            if (st === "medal_compact") {
              if (r === 1) return "🥇 المركز الأول" + tied + suf;
              if (r === 2) return "🥈 المركز الثاني" + tied + suf;
              if (r === 3) return "🥉 المركز الثالث" + tied + suf;
              return "🎖️ المركز " + ord + tied + suf;
            }
            if (r === 1) return "🏆🥇 المركز الأول" + tied + suf;
            if (r === 2) return "🥈 المركز الثاني" + tied + suf;
            if (r === 3) return "🥉 المركز الثالث" + tied + suf;
            return "🏅 المركز " + ord + tied + suf;
          }

          function drawRankBadgeCfg(text, xPct, yPct, basePx, color, shape, rankNum) {
            if (!text) return;
            var cx = ((xPct !== undefined && xPct !== null && !isNaN(Number(xPct))) ? Number(xPct) : 50) / 100 * W;
            var cy = ((yPct !== undefined && yPct !== null && !isNaN(Number(yPct))) ? Number(yPct) : 34) / 100 * H;
            var px = Math.round((Number(basePx) || 30) * scaleF);
            var maxW = W * 0.78;
            ctx.save();
            ctx.font = "900 " + px + "px Cairo, Tahoma, Arial";
            var tw = ctx.measureText(text).width;
            if (tw > maxW) {
              px = Math.max(14, Math.floor(px * (maxW / tw)));
              ctx.font = "900 " + px + "px Cairo, Tahoma, Arial";
              tw = ctx.measureText(text).width;
            }
            var sh = shape || "ribbon";
            if (sh === "text_only") {
              ctx.fillStyle = color || "#b45309";
              ctx.fillText(text, cx, cy);
              ctx.restore();
              return;
            }
            var rN = Number(rankNum) || 1;
            var bg1 = rN === 1 ? "#fef9c3" : (rN === 2 ? "#f1f5f9" : (rN === 3 ? "#ffedd5" : "#f0fdfa"));
            var bg2 = rN === 1 ? "#fde047" : (rN === 2 ? "#e2e8f0" : (rN === 3 ? "#fed7aa" : "#ccfbf1"));
            var bd  = rN === 1 ? "#d97706" : (rN === 2 ? "#64748b" : (rN === 3 ? "#ea580c" : "#0f766e"));
            var fg  = rN === 1 ? "#78350f" : (rN === 2 ? "#1e293b" : (rN === 3 ? "#9a3412" : "#115e59"));
            var padX = Math.round(px * 0.85);
            var padY = Math.round(px * 0.42);
            var bw = tw + padX * 2;
            var bh = px + padY * 2;
            var bx = cx - bw / 2;
            var by = cy - bh / 2;
            var rad = (sh === "double_frame") ? Math.round(bh * 0.2) : Math.round(bh / 2);

            function traceRoundRect(x0, y0, w0, h0, r0) {
              ctx.beginPath();
              ctx.moveTo(x0 + r0, y0);
              ctx.arcTo(x0 + w0, y0, x0 + w0, y0 + h0, r0);
              ctx.arcTo(x0 + w0, y0 + h0, x0, y0 + h0, r0);
              ctx.arcTo(x0, y0 + h0, x0, y0, r0);
              ctx.arcTo(x0, y0, x0 + w0, y0, r0);
              ctx.closePath();
            }

            ctx.shadowColor = "rgba(15,23,42,0.18)";
            ctx.shadowBlur = Math.round(12 * scaleF);
            ctx.shadowOffsetY = Math.round(4 * scaleF);
            var grd = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
            grd.addColorStop(0, bg1);
            grd.addColorStop(1, sh === "gold_pill" ? bg1 : bg2);
            traceRoundRect(bx, by, bw, bh, rad);
            ctx.fillStyle = grd;
            ctx.fill();
            ctx.shadowColor = "transparent";
            ctx.lineWidth = Math.max(2.5, Math.round(3.5 * scaleF));
            ctx.strokeStyle = bd;
            ctx.stroke();

            if (sh === "double_frame") {
              var ins = Math.round(6 * scaleF);
              traceRoundRect(bx + ins, by + ins, bw - ins * 2, bh - ins * 2, Math.max(4, rad - ins));
              ctx.lineWidth = Math.max(1.5, Math.round(2 * scaleF));
              ctx.strokeStyle = bd;
              ctx.stroke();
            }
            ctx.fillStyle = (color && color !== "#b45309") ? color : fg;
            ctx.fillText(text, cx, cy + Math.round(1 * scaleF));
            ctx.restore();
          }

          if (lay.showExam !== false && info.examTitle) {
            drawAtPct(info.examTitle, lay.examX !== undefined ? lay.examX : 50, lay.examY !== undefined ? lay.examY : 69, lay.examSize || 24, lay.examColor || "#334155", "800", lay.examMaxW);
          }
          if (lay.showRank === true && runtimeState.savedStudentCertRank && runtimeState.savedStudentCertRank.rank > 0) {
            var rkCfg = runtimeState.savedStudentCertRank;
            var rkTxtCfg = formatStudentCertRankTextCfg(rkCfg.rank, rkCfg.isTied, lay.rankStyle || "trophy_medal", rkCfg.scopeSuffix || "");
            drawRankBadgeCfg(rkTxtCfg, lay.rankX !== undefined ? lay.rankX : 50, lay.rankY !== undefined ? lay.rankY : 34, lay.rankSize || 30, lay.rankColor || "#b45309", lay.rankShape || "ribbon", rkCfg.rank);
          }

          if (lay.showNote !== false || lay.showDate !== false) {
            var tierMsgCert = getTierEncouragementForPct(info.pct);
            var noteStr = (lay.showNote !== false) ? (runtimeState.certFooterNote || tierMsgCert || b.certFooterNote || "") : "";
            var datePart = (lay.showDate !== false) ? new Date().toLocaleDateString("ar-EG") : "";
            var bottomLine = [noteStr, datePart].filter(Boolean).join("  •  ");
            if (bottomLine) {
              drawAtPct(bottomLine, lay.noteX !== undefined ? lay.noteX : 50, lay.noteY !== undefined ? lay.noteY : 79, lay.noteSize || 20, lay.noteColor || "#475569", "700", lay.noteMaxW);
            }
          }

          function finalizeCertCard() {
            var dataUrl = canvas.toDataURL("image/png");
            var switcherHtml = "";
            if (resolvedCerts.length > 1) {
              switcherHtml =
                '<div style="font-size:0.76rem;font-weight:800;color:#475569;margin-top:4px;">🎨 اختر تصميم شهادتك المفضل:</div>' +
                '<div class="fz-cert-switcher">' +
                  resolvedCerts.map(function (cItem, cIdx) {
                    return '<button type="button" class="fz-cert-sw-pill' + (cIdx === activeCertIdx ? ' active' : '') + '" data-cidx="' + cIdx + '">' + escapeSafe(cItem.name || ('شهادة ' + (cIdx + 1))) + '</button>';
                  }).join("") +
                '</div>';
            }

            box.innerHTML =
              '<div style="font-weight:900; color:#0f766e; font-size:1.02rem;">🏅 ' + escapeSafe(cur.name || ("شهادتك المعتمدة — " + (b.brandName || cfg.brandName || "الفيروز"))) + '</div>' +
              switcherHtml +
              '<img src="' + dataUrl + '" alt="شهادة التقدير المعتمدة" />' +
              '<div class="fz-cert-actions">' +
                '<button type="button" id="fzAddPhotoCustomCertBtn" class="fz-cert-btn ph">📷 أضف صورتك</button>' +
                '<button type="button" id="fzDlCustomCertBtn" class="fz-cert-btn dl">💾 حفظ الشهادة HD</button>' +
                '<button type="button" id="fzPrCustomCertBtn" class="fz-cert-btn pr">🖨️ طباعة</button>' +
                '<button type="button" id="fzShCustomCertBtn" class="fz-cert-btn sh">📤 مشاركة واتساب</button>' +
              '</div>';

            box.querySelectorAll(".fz-cert-sw-pill").forEach(function (swBtn) {
              swBtn.addEventListener("click", function () {
                var ni = parseInt(swBtn.getAttribute("data-cidx"), 10) || 0;
                if (ni !== activeCertIdx) {
                  activeCertIdx = ni;
                  renderSelectedCertFromResolved();
                }
              });
            });

            var currentCertDataUrl = dataUrl;
            var baseCertDataUrl = dataUrl;
            var fname = "شهادة_" + info.name.replace(/\s+/g, "_") + ".png";
            var phBtn = document.getElementById("fzAddPhotoCustomCertBtn");
            if (phBtn) {
              phBtn.addEventListener("click", function () {
                openLocalStudentPhotoModal(baseCertDataUrl, lay, "شهادة_" + info.name, function (updatedUrl) {
                  currentCertDataUrl = updatedUrl;
                  var prevImg = box.querySelector("img");
                  if (prevImg) prevImg.src = updatedUrl;
                });
              });
            }
            document.getElementById("fzDlCustomCertBtn").addEventListener("click", function () {
              triggerDirectCertDownload(currentCertDataUrl, fname);
            });
            var prCustomBtn = document.getElementById("fzPrCustomCertBtn");
            if (prCustomBtn) {
              prCustomBtn.addEventListener("click", function () {
                printCertificateDataUrl(currentCertDataUrl, "شهادة تقدير — " + info.name);
              });
            }
            document.getElementById("fzShCustomCertBtn").addEventListener("click", function () {
              fetch(currentCertDataUrl).then(function (r) { return r.blob(); }).then(function (blob) {
                var file = new File([blob], fname, { type: "image/png" });
                if (navigator.canShare && navigator.canShare({ files: [file] })) {
                  return navigator.share({ files: [file], title: fname });
                }
                triggerDirectCertDownload(currentCertDataUrl, fname);
              }).catch(function () {
                triggerDirectCertDownload(currentCertDataUrl, fname);
              });
            });
          }

          if (lay.showStamp !== false) {
            var sScale0 = Math.max(40, Math.min(200, Number(lay.stampScale) || 100)) / 100;
            if (b.teacherSignature) {
              var sig = new Image();
              if (/^https?:/i.test(String(b.teacherSignature))) sig.crossOrigin = "anonymous";
              sig.onload = function () {
                var maxSW = W * 0.18 * sScale0, maxSH = H * 0.12 * sScale0;
                var ratio = Math.min(maxSW / sig.width, maxSH / sig.height, 1.5);
                var sw = sig.width * ratio, sh = sig.height * ratio;
                var sx = ((lay.stampX !== undefined ? Number(lay.stampX) : 18) / 100) * W;
                var sy = ((lay.stampY !== undefined ? Number(lay.stampY) : 82) / 100) * H;
                ctx.drawImage(sig, sx - sw / 2, sy - sh / 2, sw, sh);
                finalizeCertCard();
              };
              sig.onerror = finalizeCertCard;
              sig.src = b.teacherSignature;
            } else {
              var tNameStamp = (b.teacherName && String(b.teacherName).trim()) || cfg.teacherName || "الأستاذ يحيى علي الزيادي";
              drawAtPct("✍️ " + tNameStamp, lay.stampX !== undefined ? lay.stampX : 18, lay.stampY !== undefined ? lay.stampY : 82, Math.round(20 * sScale0), "#0f766e", "800", 35);
              finalizeCertCard();
            }
          } else {
            finalizeCertCard();
          }
        };
        bgImg.onerror = function () { if (box.parentNode) box.parentNode.removeChild(box); };
        bgImg.src = cur.imageData;
      }

      function resolveAllEnabledCertsAndDraw() {
        var bLayouts = (b.builtinCertLayouts && typeof b.builtinCertLayouts === "object") ? b.builtinCertLayouts : {};
        var builtinArr = Array.isArray(window.FAYROZ_BUILTIN_CERTS) ? window.FAYROZ_BUILTIN_CERTS : [];
        var builtinById = {};
        builtinArr.forEach(function (bt) { if (bt && bt.id) builtinById[bt.id] = bt; });

        var promises = enabledIds.map(function (cid) {
          if (hiddenBuiltins.indexOf(cid) !== -1) return Promise.resolve(null);
          if (builtinById[cid]) {
            var bt = builtinById[cid];
            var ov = bLayouts[cid] || null;
            return Promise.resolve({
              id: cid,
              name: (ov && ov.name) || bt.name || "شهادة تقدير",
              imageData: bt.imageData,
              layout: (ov && ov.layout) ? ov.layout : bt.layout
            });
          }
          if (cid && cid !== "__legacy_cert__" && typeof firebase !== "undefined" && firebase.apps.length) {
            return firebase.firestore().collection(cols.settings).doc(cid).get().then(function (doc) {
              if (doc.exists && doc.data() && doc.data().imageData) {
                var td = doc.data();
                return { id: cid, name: td.name || "شهادة مخصصة", imageData: td.imageData, layout: td.layout || b.customCertLayout || {} };
              }
              return null;
            }).catch(function () { return null; });
          }
          return Promise.resolve(null);
        });

        Promise.all(promises).then(function (arr) {
          resolvedCerts = arr.filter(Boolean);
          if (!resolvedCerts.length && hasLegacyTpl) {
            resolvedCerts.push({
              id: "__legacy_cert__",
              name: "شهادة التقدير",
              imageData: b.customCertTemplate,
              layout: b.customCertLayout || {}
            });
          }
          if (!resolvedCerts.length) {
            if (box.parentNode) box.parentNode.removeChild(box);
            return;
          }
          activeCertIdx = 0;
          ensureStudentRankLoadedForCert(renderSelectedCertFromResolved);
        });
      }

      var needsBuiltin = enabledIds.some(function (id) { return String(id).indexOf("builtin_cert_") === 0; });
      if (needsBuiltin) {
        ensureBuiltinCertsScriptLoaded(function () {
          resolveAllEnabledCertsAndDraw();
        });
      } else {
        resolveAllEnabledCertsAndDraw();
      }
    }

    // =========================================================================
    // 7.7) معاينة الشهادة + محرر دمج وتحريك صورة الطالب (محلي 100% — 0 بايت في Firebase)
    //      + اعتراض التحميل التلقائي للشهادة لفتح المعاينة وإضافة الصورة والطباعة قبل الحفظ!
    // =========================================================================
    function triggerDirectCertDownload(dataUrl, fileName) {
      if (!dataUrl) return;
      window.__fzAllowDirectDownload = true;
      try {
        var a = document.createElement("a");
        a.download = fileName || "شهادة_الفيروز.png";
        a.href = dataUrl;
        document.body.appendChild(a);
        a.click();
        if (a.parentNode) a.parentNode.removeChild(a);
      } finally {
        setTimeout(function () { window.__fzAllowDirectDownload = false; }, 120);
      }
    }

    function printCertificateDataUrl(dataUrl, titleStr) {
      if (!dataUrl) return;
      var safeTitle = escapeSafe(titleStr || "شهادة تقدير — الفيروز في العلوم والكيمياء");
      var docHtml =
        '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8" />' +
        '<title>' + safeTitle + '</title>' +
        '<style>' +
          '@page { size: landscape; margin: 6mm; }' +
          '* { box-sizing:border-box; margin:0; padding:0; }' +
          'html, body { width:100%; height:100%; background:#fff; display:flex; align-items:center; justify-content:center; }' +
          'img { max-width:100%; max-height:96vh; width:auto; height:auto; object-fit:contain; display:block; }' +
        '</style></head><body>' +
        '<img id="pImg" src="' + dataUrl + '" alt="' + safeTitle + '" />' +
        '<script>window.onload=function(){setTimeout(function(){window.focus();window.print();},260);};<\/script>' +
        '</body></html>';

      var win = null;
      try { win = window.open("", "_blank"); } catch (e) {}
      if (win && win.document) {
        try {
          win.document.open();
          win.document.write(docHtml);
          win.document.close();
          return;
        } catch (exW) {}
      }

      // بديل مضمون لو المتصفح على الموبايل حظر النوافذ المنبثقة (Iframe مخفي للطباعة النظيفة)
      try {
        var oldIf = document.getElementById("fzPrintCertIframe");
        if (oldIf && oldIf.parentNode) oldIf.parentNode.removeChild(oldIf);
        var ifr = document.createElement("iframe");
        ifr.id = "fzPrintCertIframe";
        ifr.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0;";
        document.body.appendChild(ifr);
        var idoc = ifr.contentWindow && ifr.contentWindow.document;
        if (idoc) {
          idoc.open();
          idoc.write(docHtml);
          idoc.close();
          setTimeout(function () {
            try { ifr.contentWindow.focus(); ifr.contentWindow.print(); } catch (eP) {}
          }, 350);
          return;
        }
      } catch (eIf) {}
      showSoftWarningToast("⚠️ تعذر فتح الطباعة مباشرةً — اضغط «حفظ الشهادة HD» واطبعها من معرض الصور.", 4200);
    }

    function isDrawableVisuallyEmpty(drawable, w, h) {
      try {
        if (!drawable || !w || !h || w < 40 || h < 40) return true;
        var probe = document.createElement("canvas");
        probe.width = 48;
        probe.height = 36;
        var pctx = probe.getContext("2d");
        if (!pctx) return false;
        pctx.clearRect(0, 0, 48, 36);
        pctx.drawImage(drawable, 0, 0, 48, 36);
        var data = pctx.getImageData(0, 0, 48, 36).data;
        var nonTransparent = 0;
        var firstR = -1, firstG = -1, firstB = -1, hasColorVariance = false;
        for (var i = 0; i < data.length; i += 4) {
          var a = data[i + 3];
          if (a > 20) {
            nonTransparent++;
            var r = data[i], g = data[i + 1], b = data[i + 2];
            if (firstR === -1) { firstR = r; firstG = g; firstB = b; }
            else if (Math.abs(r - firstR) + Math.abs(g - firstG) + Math.abs(b - firstB) > 24) {
              hasColorVariance = true;
            }
          }
        }
        // لو أقل من 2% من البكسل مرئي أو الشاشة كلها لون واحد مصمت بدون نصوص/حدود نعتبرها فارغة
        if (nonTransparent < 35) return true;
        if (!hasColorVariance) return true;
        return false;
      } catch (e) {
        return false;
      }
    }

    function buildFallbackHdCertificateDataUrl() {
      try {
        var info = extractStudentResultSummaryFromDom();
        var b = runtimeState.brandingDoc || {};
        var brand = (b.brandName && String(b.brandName).trim()) || cfg.brandName || "الفيروز في العلوم والكيمياء";
        var teacher = (b.teacherName && String(b.teacherName).trim()) || cfg.teacherName || "الأستاذ يحيى علي الزيادي";
        var phone = (b.teacherPhone && String(b.teacherPhone).trim()) || cfg.teacherPhoneDisplay || "01004999884";
        var note = (runtimeState.certFooterNote && runtimeState.certFooterNote.trim()) ||
          getTierEncouragementForPct(info.pct) ||
          (b.certFooterNote && String(b.certFooterNote).trim()) ||
          "مع أطيب التمنيات بدوام التفوق والنجاح";

        var W = 1400, H = 990;
        var cv = document.createElement("canvas");
        cv.width = W; cv.height = H;
        var ctx = cv.getContext("2d");
        ctx.direction = "rtl";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        var grad = ctx.createLinearGradient(0, 0, W, H);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.5, "#f0fdfa");
        grad.addColorStop(1, "#ecfdf5");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        ctx.strokeStyle = "#0f766e";
        ctx.lineWidth = 14;
        ctx.strokeRect(28, 28, W - 56, H - 56);
        ctx.strokeStyle = "#eab308";
        ctx.lineWidth = 4;
        ctx.strokeRect(48, 48, W - 96, H - 96);

        var ribGrad = ctx.createLinearGradient(200, 0, W - 200, 0);
        ribGrad.addColorStop(0, "#115e59");
        ribGrad.addColorStop(0.5, "#0f766e");
        ribGrad.addColorStop(1, "#0d9488");
        ctx.fillStyle = ribGrad;
        if (typeof ctx.roundRect === "function") {
          ctx.beginPath();
          ctx.roundRect(220, 82, W - 440, 84, 42);
          ctx.fill();
        } else {
          ctx.fillRect(220, 82, W - 440, 84);
        }

        ctx.fillStyle = "#ffffff";
        ctx.font = "900 34px Cairo, Tahoma, Arial";
        ctx.fillText(brand, W / 2, 124);

        ctx.fillStyle = "#b45309";
        ctx.font = "900 58px Cairo, Tahoma, Arial";
        ctx.fillText("شهادة تقدير وتفوق", W / 2, 240);

        ctx.fillStyle = "#475569";
        ctx.font = "800 28px Cairo, Tahoma, Arial";
        ctx.fillText("تُمنح بكل فخر واعتزاز للطالب / الطالبة", W / 2, 314);

        ctx.fillStyle = "#0f172a";
        ctx.font = "900 52px Cairo, Tahoma, Arial";
        ctx.fillText(info.name || "الطالب المتفوق", W / 2, 396, W - 180);

        ctx.strokeStyle = "#eab308";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(W / 2 - 260, 444);
        ctx.lineTo(W / 2 + 260, 444);
        ctx.stroke();

        ctx.fillStyle = "#0f766e";
        ctx.font = "900 30px Cairo, Tahoma, Arial";
        ctx.fillText("لإتمامه: " + (info.examTitle || "الاختبار"), W / 2, 514, W - 180);

        var scoreLine = (info.score !== null && info.total !== null)
          ? ("الدرجة: " + info.score + " / " + info.total + (info.pct !== null ? ("  (" + info.pct + "%)") : ""))
          : (info.pct !== null ? ("النسبة المئوية: " + info.pct + "%") : "");
        if (scoreLine) {
          ctx.fillStyle = "#15803d";
          ctx.font = "900 40px Cairo, Tahoma, Arial";
          ctx.fillText(scoreLine, W / 2, 606);
        }

        ctx.fillStyle = "#334155";
        ctx.font = "800 24px Cairo, Tahoma, Arial";
        ctx.fillText(note, W / 2, 704, W - 200);

        ctx.fillStyle = "#0f172a";
        ctx.font = "900 26px Cairo, Tahoma, Arial";
        ctx.fillText(teacher, W - 310, 845);
        ctx.fillStyle = "#0f766e";
        ctx.font = "800 22px Cairo, Tahoma, Arial";
        ctx.fillText("📞 " + phone, W - 310, 886);

        ctx.fillStyle = "#475569";
        ctx.font = "800 22px Cairo, Tahoma, Arial";
        ctx.fillText("التاريخ: " + new Date().toLocaleDateString("ar-EG"), 280, 864);

        // رسم صورة المعلم داخل إطار دائري ذهبي أنيق أعلى يمين الشهادة الافتراضية
        if (runtimeState.teacherAvatarImg && runtimeState.teacherAvatarImg.naturalWidth > 20) {
          drawCircularTeacherAvatarOnCanvas(ctx, runtimeState.teacherAvatarImg, W - 135, 130, 56);
        }

        return cv.toDataURL("image/png");
      } catch (e) {
        return "";
      }
    }

    function drawCircularTeacherAvatarOnCanvas(ctx, avImg, cx, cy, rad) {
      if (!ctx || !avImg || !(avImg.naturalWidth || avImg.width)) return;
      try {
        var iw = avImg.naturalWidth || avImg.width;
        var ih = avImg.naturalHeight || avImg.height;
        var sc = Math.max((rad * 2) / iw, (rad * 2) / ih);
        var dw = iw * sc, dh = ih * sc;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, rad + 4, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(avImg, cx - dw / 2, cy - dh / 2, dw, dh);
        ctx.restore();
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, rad + 2, 0, Math.PI * 2);
        ctx.lineWidth = Math.max(4, Math.round(rad * 0.1));
        ctx.strokeStyle = "#eab308";
        ctx.stroke();
        ctx.restore();
      } catch (e) {}
    }

    function maybeStampTeacherAvatarOnDefaultCert(dataUrl, cb) {
      var av = runtimeState.teacherAvatarImg;
      if (!dataUrl || !av || !(av.naturalWidth || av.width)) {
        cb(dataUrl);
        return;
      }
      try {
        var im = new Image();
        im.onload = function () {
          try {
            var W = im.naturalWidth || im.width;
            var H = im.naturalHeight || im.height;
            if (W < 600 || H < 400) { cb(dataUrl); return; }
            var cv = document.createElement("canvas");
            cv.width = W; cv.height = H;
            var ctx = cv.getContext("2d");
            ctx.drawImage(im, 0, 0, W, H);

            // فحص ذكي لمنطقة أعلى اليمين (W - 9.2%, 12.8%) — لو فاضية (خلفية سادة بدون صورة) نضيف صورة الأستاذ تلقائياً
            var cx = Math.round(W * 0.912);
            var cy = Math.round(H * 0.132);
            var rad = Math.max(34, Math.round(Math.min(W, H) * 0.052));
            var sx = Math.max(0, cx - rad);
            var sy = Math.max(0, cy - rad);
            var sw = Math.min(W - sx, rad * 2);
            var sh = Math.min(H - sy, rad * 2);
            var px = ctx.getImageData(sx, sy, sw, sh).data;
            var sumR = 0, sumG = 0, sumB = 0, cnt = 0;
            for (var i = 0; i < px.length; i += 16) {
              sumR += px[i]; sumG += px[i+1]; sumB += px[i+2]; cnt++;
            }
            var avgR = sumR / Math.max(1, cnt), avgG = sumG / Math.max(1, cnt), avgB = sumB / Math.max(1, cnt);
            var diffSum = 0;
            for (var j = 0; j < px.length; j += 16) {
              diffSum += Math.abs(px[j] - avgR) + Math.abs(px[j+1] - avgG) + Math.abs(px[j+2] - avgB);
            }
            var meanDev = diffSum / Math.max(1, cnt);
            // لو المنطقة سادة (meanDev < 28) نضع صورة الأستاذ داخل الإطار الذهبي؛ لو فيها صورة أصلاً نسيبها كما هي!
            if (meanDev < 28) {
              drawCircularTeacherAvatarOnCanvas(ctx, av, cx, cy, rad);
              cb(cv.toDataURL("image/png"));
              return;
            }
            cb(dataUrl);
          } catch (e2) { cb(dataUrl); }
        };
        im.onerror = function () { cb(dataUrl); };
        im.src = dataUrl;
      } catch (e) { cb(dataUrl); }
    }

    function openCertModalSafelyFromUrl(rawHref, cleanBase) {
      var slotDef = { photoX: 14, photoY: 32, photoSize: 165, photoShape: "circle", photoColor: "#eab308" };
      if (!rawHref) {
        openLocalStudentPhotoModal(buildFallbackHdCertificateDataUrl(), slotDef, cleanBase, null);
        return;
      }
      if (rawHref.indexOf("blob:") === 0) {
        // تحويل فوري لـ dataURL قبل أن يقوم ملف الامتحان بعمل URL.revokeObjectURL
        fetch(rawHref).then(function (r) { return r.blob(); }).then(function (bl) {
          return new Promise(function (resolve, reject) {
            var fr = new FileReader();
            fr.onload = function () { resolve(fr.result); };
            fr.onerror = reject;
            fr.readAsDataURL(bl);
          });
        }).then(function (dataUrl) {
          var src = dataUrl || buildFallbackHdCertificateDataUrl();
          maybeStampTeacherAvatarOnDefaultCert(src, function (finalSrc) {
            openLocalStudentPhotoModal(finalSrc, slotDef, cleanBase, null);
          });
        }).catch(function () {
          openLocalStudentPhotoModal(buildFallbackHdCertificateDataUrl(), slotDef, cleanBase, null);
        });
        return;
      }
      maybeStampTeacherAvatarOnDefaultCert(rawHref, function (finalSrc) {
        openLocalStudentPhotoModal(finalSrc, slotDef, cleanBase, null);
      });
    }

    function installCertificatePreviewInterceptor() {
      if (typeof HTMLAnchorElement === "undefined" || !HTMLAnchorElement.prototype) return;
      if (HTMLAnchorElement.prototype.__fzCertClickPatched) return;
      var origClick = HTMLAnchorElement.prototype.click;
      HTMLAnchorElement.prototype.click = function () {
        try {
          if (!window.__fzAllowDirectDownload) {
            var resScr = document.getElementById("resultScreen");
            var resVisible = !!(resScr && !resScr.classList.contains("hidden"));
            var hrefVal = String(this.getAttribute("href") || this.href || "");
            var dlVal = String(this.getAttribute("download") || this.download || "");
            var isImgDownload = !!dlVal && (hrefVal.indexOf("data:image/") === 0 || hrefVal.indexOf("blob:") === 0);
            if (resVisible && isImgDownload) {
              var cleanBase = dlVal.replace(/\.(png|jpe?g|webp)$/i, "").trim() || ("شهادة_" + (extractStudentResultSummaryFromDom().name || "الطالب"));
              openCertModalSafelyFromUrl(hrefVal, cleanBase);
              return;
            }
          }
        } catch (exInt) {}
        return origClick.apply(this, arguments);
      };
      HTMLAnchorElement.prototype.__fzCertClickPatched = true;

      // حماية blob URLs من الحذف الفوري لمدة 4 ثوانٍ على شاشة النتيجة حتى تكتمل قراءة الشهادة
      if (typeof URL !== "undefined" && typeof URL.revokeObjectURL === "function" && !URL.__fzRevokeDelayed) {
        URL.__fzRevokeDelayed = true;
        var origRevoke = URL.revokeObjectURL.bind(URL);
        URL.revokeObjectURL = function (u) {
          var resScr = document.getElementById("resultScreen");
          if (resScr && !resScr.classList.contains("hidden")) {
            setTimeout(function () { try { origRevoke(u); } catch (e) {} }, 4000);
            return;
          }
          return origRevoke(u);
        };
      }

      // التقاط إضافي لأي رابط تحميل شهادة (<a download>) يُضغط مباشرةً على شاشة النتيجة
      if (!document.__fzCertLinkCaptureWired) {
        document.__fzCertLinkCaptureWired = true;
        document.addEventListener("click", function (ev) {
          try {
            if (window.__fzAllowDirectDownload) return;
            var aEl = ev.target && ev.target.closest ? ev.target.closest("a[download]") : null;
            if (!aEl) return;
            var resScr = document.getElementById("resultScreen");
            if (!resScr || resScr.classList.contains("hidden")) return;
            var hrefVal = String(aEl.getAttribute("href") || aEl.href || "");
            var dlVal = String(aEl.getAttribute("download") || aEl.download || "");
            if (dlVal && (hrefVal.indexOf("data:image/") === 0 || hrefVal.indexOf("blob:") === 0)) {
              ev.preventDefault();
              ev.stopImmediatePropagation();
              var cleanBase = dlVal.replace(/\.(png|jpe?g|webp)$/i, "").trim() || ("شهادة_" + (extractStudentResultSummaryFromDom().name || "الطالب"));
              openCertModalSafelyFromUrl(hrefVal, cleanBase);
            }
          } catch (exCap) {}
        }, true);
      }
    }
    installCertificatePreviewInterceptor();

    function openLocalStudentPhotoModal(baseImageDataUrl, defaultSlot, fileNameBase, onApplyDataUrl) {
      var initialSrc = (baseImageDataUrl && String(baseImageDataUrl).length > 80) ? String(baseImageDataUrl) : buildFallbackHdCertificateDataUrl();
      if (!initialSrc) return;
      var old = document.getElementById("fzStuPhotoModal");
      if (old && old.parentNode) old.parentNode.removeChild(old);

      var slot = defaultSlot || {};
      var state = {
        bgImg: null,
        stuImg: null,
        frameX: (slot.photoX !== undefined && !isNaN(Number(slot.photoX))) ? Number(slot.photoX) : 16,
        frameY: (slot.photoY !== undefined && !isNaN(Number(slot.photoY))) ? Number(slot.photoY) : 34,
        frameSize: (slot.photoSize !== undefined && !isNaN(Number(slot.photoSize))) ? Number(slot.photoSize) : 165,
        frameShape: (slot.photoShape === "rounded") ? "rounded" : "circle",
        borderColor: slot.photoColor || "#eab308",
        zoom: 1.0,
        panX: 0,
        panY: 0,
        dragMode: "frame",
        dragging: false,
        startX: 0,
        startY: 0,
        origPanX: 0,
        origPanY: 0,
        origFrameX: 16,
        origFrameY: 34
      };

      var wrap = document.createElement("div");
      wrap.id = "fzStuPhotoModal";
      wrap.className = "fz-ph-backdrop";
      wrap.innerHTML =
        '<div class="fz-ph-modal">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-bottom:8px;border-bottom:1.5px solid #e2e8f0;margin-bottom:8px;">' +
            '<div>' +
              '<h3 style="color:#0f766e;font-size:1rem;font-weight:900;margin:0;">🏅 معاينة الشهادة وإضافة صورتك الشخصية</h3>' +
              '<div style="font-size:0.72rem;color:#0f766e;font-weight:800;">🔒 خصوصية تامة: صورتك تُدمج على موبايلك فقط ولا تُرفع لأي موقع أو سيرفر</div>' +
            '</div>' +
            '<button type="button" id="fzPhCloseBtn" style="border:1px solid #cbd5e1;background:#f8fafc;border-radius:9px;padding:4px 10px;font-family:inherit;font-weight:900;cursor:pointer;">✕</button>' +
          '</div>' +

          '<div class="fz-ph-stage">' +
            '<div id="fzPhLoading" class="fz-ph-loading">⏳ جاري تجهيز معاينة الشهادة...</div>' +
            '<canvas id="fzPhCanvas" width="1400" height="990"></canvas>' +
          '</div>' +

          '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:7px;">' +
            '<input type="file" id="fzPhFileInp" accept="image/*" style="display:none;" />' +
            '<button type="button" id="fzPhPickBtn" class="fz-cert-btn ph" style="flex:1;padding:9px 12px;font-size:0.86rem;">📷 أضف صورتك الشخصية على الشهادة (اختياري)</button>' +
            '<button type="button" id="fzPhClearImgBtn" style="display:none;border:1.5px solid #fca5a5;background:#fef2f2;color:#b91c1c;border-radius:10px;padding:8px 10px;font-family:inherit;font-size:0.76rem;font-weight:900;cursor:pointer;">🗑️ إزالة الصورة</button>' +
          '</div>' +

          '<div id="fzPhEditControls" style="display:none;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:13px;padding:9px 10px;margin-bottom:8px;">' +
            '<div style="font-size:0.75rem;font-weight:900;color:#6d28d9;margin-bottom:6px;">👆 اسحب صورتك بأصبعك وضعها في أي مكان تريده على الشهادة!</div>' +
            '<div class="fz-ph-seg">' +
              '<button type="button" id="fzPhModeFrameBtn" class="active">📍 تحريك مكان الصورة بالشهادة</button>' +
              '<button type="button" id="fzPhModePanBtn">✋ ضبط وجهي داخل الإطار</button>' +
            '</div>' +

            '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin:7px 0;">' +
              '<div style="display:flex;gap:5px;">' +
                '<button type="button" id="fzPhShapeCircleBtn" style="border:1.5px solid #7c3aed;background:#f5f3ff;color:#5b21b6;border-radius:9px;padding:5px 10px;font-family:inherit;font-size:0.75rem;font-weight:900;cursor:pointer;">⭕ دائري</button>' +
                '<button type="button" id="fzPhShapeRoundBtn" style="border:1.5px solid #cbd5e1;background:#fff;color:#334155;border-radius:9px;padding:5px 10px;font-family:inherit;font-size:0.75rem;font-weight:900;cursor:pointer;">⬜ مربع ناعم</button>' +
              '</div>' +
              '<div class="fz-ph-swatches" id="fzPhBorderSwatches">' +
                '<span style="font-size:0.73rem;font-weight:800;color:#475569;">الإطار:</span>' +
                '<button type="button" class="fz-ph-sw active" data-bc="#eab308" style="background:#eab308;" title="ذهبي"></button>' +
                '<button type="button" class="fz-ph-sw" data-bc="#0f766e" style="background:#0f766e;" title="فيروزي"></button>' +
                '<button type="button" class="fz-ph-sw" data-bc="#ffffff" style="background:#ffffff;" title="أبيض"></button>' +
                '<button type="button" class="fz-ph-sw" data-bc="#1e3a8a" style="background:#1e3a8a;" title="كحلي"></button>' +
                '<button type="button" class="fz-ph-sw" data-bc="transparent" style="background:repeating-linear-gradient(45deg,#e2e8f0,#e2e8f0 4px,#fff 4px,#fff 8px);" title="بدون إطار"></button>' +
              '</div>' +
            '</div>' +

            '<div class="fz-ph-row">' +
              '<span style="white-space:nowrap;">📐 حجم الصورة:</span>' +
              '<input type="range" id="fzPhSizeRange" min="80" max="360" step="5" value="' + Math.round(state.frameSize) + '" />' +
              '<span id="fzPhSizeVal" style="min-width:38px;text-align:center;">' + Math.round(state.frameSize) + '</span>' +
            '</div>' +
            '<div class="fz-ph-row" style="margin-bottom:0;">' +
              '<span style="white-space:nowrap;">🔍 تكبير داخل الإطار:</span>' +
              '<input type="range" id="fzPhZoomRange" min="0.5" max="3" step="0.05" value="1" />' +
              '<span id="fzPhZoomVal" style="min-width:38px;text-align:center;">100%</span>' +
            '</div>' +
          '</div>' +

          '<div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:8px;">' +
            '<button type="button" id="fzPhDownloadBtn" class="fz-cert-btn dl" style="flex:1;">💾 حفظ الشهادة HD</button>' +
            '<button type="button" id="fzPhPrintBtn" class="fz-cert-btn pr">🖨️ طباعة</button>' +
            '<button type="button" id="fzPhShareBtn" class="fz-cert-btn sh" style="flex:1;">📤 مشاركة واتساب</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(wrap);

      var canvas = document.getElementById("fzPhCanvas");
      var ctx = canvas.getContext("2d");
      var loadOverlay = document.getElementById("fzPhLoading");

      function hideCertLoader() {
        if (loadOverlay && loadOverlay.parentNode) loadOverlay.parentNode.removeChild(loadOverlay);
      }

      function syncPhotoControlsVisibility() {
        var hasPic = !!state.stuImg;
        var edBox = document.getElementById("fzPhEditControls");
        var clrBtn = document.getElementById("fzPhClearImgBtn");
        var pickBtn = document.getElementById("fzPhPickBtn");
        var dlBtn = document.getElementById("fzPhDownloadBtn");
        if (edBox) edBox.style.display = hasPic ? "block" : "none";
        if (clrBtn) clrBtn.style.display = hasPic ? "inline-flex" : "none";
        if (pickBtn) pickBtn.textContent = hasPic ? "🔄 تغيير صورتك الشخصية" : "📷 أضف صورتك الشخصية على الشهادة (اختياري)";
        if (dlBtn) dlBtn.textContent = hasPic ? "💾 حفظ الشهادة بالصورة HD" : "💾 حفظ الشهادة HD";
      }

      function drawComposite() {
        if (!state.bgImg) return;
        var W = canvas.width;
        var H = canvas.height;
        var scaleF = W / 1200;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, W, H);
        ctx.drawImage(state.bgImg, 0, 0, W, H);

        if (!state.stuImg) return;

        var cx = (state.frameX / 100) * W;
        var cy = (state.frameY / 100) * H;
        var sizePx = state.frameSize * scaleF;
        var half = sizePx / 2;

        function traceFramePath() {
          ctx.beginPath();
          if (state.frameShape === "rounded") {
            var r = Math.max(12, sizePx * 0.14);
            ctx.moveTo(cx - half + r, cy - half);
            ctx.arcTo(cx + half, cy - half, cx + half, cy + half, r);
            ctx.arcTo(cx + half, cy + half, cx - half, cy + half, r);
            ctx.arcTo(cx - half, cy + half, cx - half, cy - half, r);
            ctx.arcTo(cx - half, cy - half, cx + half, cy - half, r);
            ctx.closePath();
          } else {
            ctx.arc(cx, cy, half, 0, Math.PI * 2);
          }
        }

        ctx.save();
        traceFramePath();
        ctx.fillStyle = "rgba(255,255,255,0.95)";
        ctx.fill();
        ctx.clip();

        var iw = state.stuImg.width || 1;
        var ih = state.stuImg.height || 1;
        var coverScale = Math.max(sizePx / iw, sizePx / ih) * state.zoom;
        var dw = iw * coverScale;
        var dh = ih * coverScale;
        ctx.drawImage(state.stuImg, cx - dw / 2 + state.panX * scaleF, cy - dh / 2 + state.panY * scaleF, dw, dh);
        ctx.restore();

        if (state.borderColor && state.borderColor !== "transparent") {
          ctx.save();
          traceFramePath();
          ctx.lineWidth = Math.max(4, Math.round(6 * scaleF));
          ctx.strokeStyle = state.borderColor;
          ctx.stroke();
          ctx.restore();
        }
      }

      function syncShapeButtons() {
        var cBtn = document.getElementById("fzPhShapeCircleBtn");
        var rBtn = document.getElementById("fzPhShapeRoundBtn");
        var isCirc = state.frameShape === "circle";
        cBtn.style.borderColor = isCirc ? "#7c3aed" : "#cbd5e1";
        cBtn.style.background = isCirc ? "#f5f3ff" : "#fff";
        cBtn.style.color = isCirc ? "#5b21b6" : "#334155";
        rBtn.style.borderColor = !isCirc ? "#7c3aed" : "#cbd5e1";
        rBtn.style.background = !isCirc ? "#f5f3ff" : "#fff";
        rBtn.style.color = !isCirc ? "#5b21b6" : "#334155";
      }

      var fallbackTried = false;
      function loadBackgroundIntoStage(srcUrl) {
        var bg = new Image();
        // لا نضع crossOrigin مع data: أو blob: لتفادي حظر الصورة في بعض متصفحات أندرويد
        if (/^https?:/i.test(String(srcUrl || ""))) bg.crossOrigin = "anonymous";
        var loadTimer = setTimeout(function () {
          if (!state.bgImg && !fallbackTried) {
            fallbackTried = true;
            var fb = buildFallbackHdCertificateDataUrl();
            if (fb) loadBackgroundIntoStage(fb);
          }
        }, 2500);
        bg.onload = function () {
          clearTimeout(loadTimer);
          var bw = bg.naturalWidth || bg.width || 0;
          var bh = bg.naturalHeight || bg.height || 0;
          if ((!bw || !bh || isDrawableVisuallyEmpty(bg, bw, bh)) && !fallbackTried) {
            fallbackTried = true;
            var fb2 = buildFallbackHdCertificateDataUrl();
            if (fb2) { loadBackgroundIntoStage(fb2); return; }
          }
          var W = Math.max(1200, bw || 1200);
          var H = Math.round(W * ((bh || 850) / (bw || 1200)));
          canvas.width = W;
          canvas.height = H;
          state.bgImg = bg;
          hideCertLoader();
          drawComposite();
        };
        bg.onerror = function () {
          clearTimeout(loadTimer);
          if (!fallbackTried) {
            fallbackTried = true;
            var fb3 = buildFallbackHdCertificateDataUrl();
            if (fb3) { loadBackgroundIntoStage(fb3); return; }
          }
          hideCertLoader();
        };
        bg.src = srcUrl;
      }
      loadBackgroundIntoStage(initialSrc);

      document.getElementById("fzPhCloseBtn").addEventListener("click", function () {
        if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
      });
      document.getElementById("fzPhPickBtn").addEventListener("click", function () {
        document.getElementById("fzPhFileInp").click();
      });
      document.getElementById("fzPhFileInp").addEventListener("change", function (ev) {
        var f = ev.target.files && ev.target.files[0];
        ev.target.value = "";
        if (!f) return;
        var reader = new FileReader();
        reader.onload = function (re) {
          var im = new Image();
          im.onload = function () {
            state.stuImg = im;
            state.zoom = 1.0;
            state.panX = 0;
            state.panY = 0;
            state.dragMode = "frame";
            document.getElementById("fzPhZoomRange").value = "1";
            document.getElementById("fzPhZoomVal").textContent = "100%";
            var mF = document.getElementById("fzPhModeFrameBtn");
            var mP = document.getElementById("fzPhModePanBtn");
            if (mF && mP) { mF.classList.add("active"); mP.classList.remove("active"); }
            syncPhotoControlsVisibility();
            drawComposite();
          };
          im.src = re.target.result;
        };
        reader.readAsDataURL(f);
      });

      document.getElementById("fzPhShapeCircleBtn").addEventListener("click", function () {
        state.frameShape = "circle"; syncShapeButtons(); drawComposite();
      });
      document.getElementById("fzPhShapeRoundBtn").addEventListener("click", function () {
        state.frameShape = "rounded"; syncShapeButtons(); drawComposite();
      });
      document.getElementById("fzPhClearImgBtn").addEventListener("click", function () {
        state.stuImg = null; syncPhotoControlsVisibility(); drawComposite();
      });

      var swWrap = document.getElementById("fzPhBorderSwatches");
      if (swWrap) {
        swWrap.querySelectorAll(".fz-ph-sw").forEach(function (sw) {
          sw.addEventListener("click", function () {
            state.borderColor = sw.getAttribute("data-bc") || "#eab308";
            swWrap.querySelectorAll(".fz-ph-sw").forEach(function (x) { x.classList.toggle("active", x === sw); });
            drawComposite();
          });
        });
      }

      var mPanBtn = document.getElementById("fzPhModePanBtn");
      var mFrameBtn = document.getElementById("fzPhModeFrameBtn");
      mPanBtn.addEventListener("click", function () {
        state.dragMode = "pan"; mPanBtn.classList.add("active"); mFrameBtn.classList.remove("active");
      });
      mFrameBtn.addEventListener("click", function () {
        state.dragMode = "frame"; mFrameBtn.classList.add("active"); mPanBtn.classList.remove("active");
      });

      document.getElementById("fzPhZoomRange").addEventListener("input", function (e) {
        state.zoom = parseFloat(e.target.value) || 1;
        document.getElementById("fzPhZoomVal").textContent = Math.round(state.zoom * 100) + "%";
        drawComposite();
      });
      document.getElementById("fzPhSizeRange").addEventListener("input", function (e) {
        state.frameSize = parseFloat(e.target.value) || 165;
        document.getElementById("fzPhSizeVal").textContent = String(Math.round(state.frameSize));
        drawComposite();
      });

      canvas.addEventListener("pointerdown", function (e) {
        if (!state.stuImg) return;
        e.preventDefault();
        state.dragging = true;
        state.startX = e.clientX;
        state.startY = e.clientY;
        state.origPanX = state.panX;
        state.origPanY = state.panY;
        state.origFrameX = state.frameX;
        state.origFrameY = state.frameY;
        try { canvas.setPointerCapture(e.pointerId); } catch (ex) {}
      });
      canvas.addEventListener("pointermove", function (e) {
        if (!state.dragging || !state.stuImg) return;
        e.preventDefault();
        var rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        if (state.dragMode === "frame") {
          var dxPct = ((e.clientX - state.startX) / rect.width) * 100;
          var dyPct = ((e.clientY - state.startY) / rect.height) * 100;
          state.frameX = Math.max(5, Math.min(95, state.origFrameX + dxPct));
          state.frameY = Math.max(5, Math.min(95, state.origFrameY + dyPct));
        } else {
          var dxCanvas = (e.clientX - state.startX) * (1200 / rect.width);
          var dyCanvas = (e.clientY - state.startY) * (1200 / rect.width);
          state.panX = state.origPanX + dxCanvas;
          state.panY = state.origPanY + dyCanvas;
        }
        drawComposite();
      });
      function stopPhDrag(e) {
        if (!state.dragging) return;
        state.dragging = false;
        try { canvas.releasePointerCapture(e.pointerId); } catch (ex) {}
      }
      canvas.addEventListener("pointerup", stopPhDrag);
      canvas.addEventListener("pointercancel", stopPhDrag);

      function exportCompositeUrl() {
        drawComposite();
        var url = canvas.toDataURL("image/png");
        if (typeof onApplyDataUrl === "function" && state.stuImg) onApplyDataUrl(url);
        return url;
      }
      function getOutFileName() {
        var clean = (fileNameBase || "شهادة_الفيروز").replace(/\s+/g, "_");
        return clean + (state.stuImg ? "_بصورة.png" : ".png");
      }

      document.getElementById("fzPhDownloadBtn").addEventListener("click", function () {
        var url = exportCompositeUrl();
        triggerDirectCertDownload(url, getOutFileName());
      });
      document.getElementById("fzPhPrintBtn").addEventListener("click", function () {
        var url = exportCompositeUrl();
        printCertificateDataUrl(url, fileNameBase || "شهادة تقدير");
      });
      document.getElementById("fzPhShareBtn").addEventListener("click", function () {
        var url = exportCompositeUrl();
        var fn = getOutFileName();
        fetch(url).then(function (r) { return r.blob(); }).then(function (blob) {
          var file = new File([blob], fn, { type: "image/png" });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            return navigator.share({ files: [file], title: fn });
          }
          triggerDirectCertDownload(url, fn);
        }).catch(function () {
          triggerDirectCertDownload(url, fn);
        });
      });

      syncShapeButtons();
      syncPhotoControlsVisibility();
    }

    function findNativeCertTriggerBtn(resScr) {
      if (!resScr) return null;
      var byId = ["certBtn", "downloadCertBtn", "btnCert", "getCertBtn", "certificateBtn", "showCertBtn"];
      for (var i = 0; i < byId.length; i++) {
        var el = document.getElementById(byId[i]);
        if (el && resScr.contains(el)) return el;
      }
      var cands = resScr.querySelectorAll("button, a");
      for (var k = 0; k < cands.length; k++) {
        var c = cands[k];
        if (!c || c.id === "fzAddPhotoDefaultCertBtn") continue;
        if (c.closest && (c.closest("#fzCustomCertBox") || c.closest("#fzSafeExitBar"))) continue;
        var txt = String(c.textContent || "");
        if (/شهاد[ةه]|الشهاد[ةه]/.test(txt)) return c;
      }
      return null;
    }

    function attachStudentPhotoBtnToDefaultCert() {
      var resScr = document.getElementById("resultScreen");
      if (!resScr || resScr.classList.contains("hidden")) return;
      if (document.getElementById("fzAddPhotoDefaultCertBtn")) return;

      var certCanvas = document.getElementById("certCanvas") || resScr.querySelector("canvas");
      var certImg = resScr.querySelector('#certImg, img[src^="data:image/"]');
      if (certImg && certImg.closest && certImg.closest("#fzCustomCertBox")) certImg = null;
      var nativeBtn = findNativeCertTriggerBtn(resScr);

      // الحالة 1: وجود كانفاس مرسوم فعلياً (غير فارغ وغير شفاف!) أو صورة شهادة محمّلة بالفعل
      var hasDrawnCanvas = !!(certCanvas && certCanvas.width >= 200 && certCanvas.height >= 150 && !isDrawableVisuallyEmpty(certCanvas, certCanvas.width, certCanvas.height));
      var hasDrawnImg = !!(certImg && certImg.complete && certImg.naturalWidth >= 200 && !isDrawableVisuallyEmpty(certImg, certImg.naturalWidth, certImg.naturalHeight));

      if (hasDrawnCanvas || hasDrawnImg) {
        var origSnapshot = "";
        try { origSnapshot = hasDrawnCanvas ? certCanvas.toDataURL("image/png") : certImg.src; } catch (e) {}
        if (origSnapshot && origSnapshot.length >= 1000) {
          var btn1 = document.createElement("button");
          btn1.id = "fzAddPhotoDefaultCertBtn";
          btn1.type = "button";
          btn1.className = "fz-cert-btn ph";
          btn1.style.cssText = "margin:8px auto 6px;display:inline-flex;align-items:center;gap:6px;";
          btn1.textContent = "📷 معاينة الشهادة وإضافة صورتك عليها (حفظ / طباعة)";

          var certBox = document.getElementById("certBox") || (hasDrawnCanvas ? certCanvas.parentNode : certImg.parentNode);
          if (certBox && certBox.parentNode) {
            certBox.parentNode.insertBefore(btn1, certBox.nextSibling);
          }
          btn1.addEventListener("click", function () {
            var freshSnap = origSnapshot;
            try {
              if (hasDrawnCanvas && !isDrawableVisuallyEmpty(certCanvas, certCanvas.width, certCanvas.height)) {
                freshSnap = certCanvas.toDataURL("image/png");
              }
            } catch (eF) {}
            var info = extractStudentResultSummaryFromDom();
            openLocalStudentPhotoModal(
              freshSnap,
              { photoX: 14, photoY: 32, photoSize: 165, photoShape: "circle", photoColor: "#eab308" },
              "شهادة_" + (info.name || "الطالب"),
              function (newUrl) {
                if (hasDrawnCanvas) {
                  var im = new Image();
                  im.onload = function () {
                    var c2 = certCanvas.getContext("2d");
                    c2.clearRect(0, 0, certCanvas.width, certCanvas.height);
                    c2.drawImage(im, 0, 0, certCanvas.width, certCanvas.height);
                  };
                  im.src = newUrl;
                } else if (hasDrawnImg) {
                  certImg.src = newUrl;
                }
              }
            );
          });
          return;
        }
      }

      // الحالة 2: زر «تحميل شهادة التقدير» يولّد الشهادة عند الضغط فقط (أو الكانفاس ما زال فارغاً قبل الضغط!)
      if (nativeBtn) {
        var btn2 = document.createElement("button");
        btn2.id = "fzAddPhotoDefaultCertBtn";
        btn2.type = "button";
        btn2.className = "fz-cert-btn ph";
        btn2.style.cssText = "margin:6px 4px;display:inline-flex;align-items:center;justify-content:center;gap:6px;";
        btn2.textContent = "📷 معاينة الشهادة + إضافة صورتك (حفظ / طباعة)";
        if (nativeBtn.parentNode) {
          nativeBtn.parentNode.insertBefore(btn2, nativeBtn.nextSibling);
        }
        btn2.addEventListener("click", function () {
          // نضغط زر توليد الشهادة الأصلي فيلتقطها المعترض تلقائياً؛ وإن لم يفتح المعاينة خلال 700ms نفتح المولّد الاحتياطي HD فوراً
          nativeBtn.click();
          setTimeout(function () {
            if (!document.getElementById("fzStuPhotoModal")) {
              var cvNow = document.getElementById("certCanvas") || resScr.querySelector("canvas");
              var snapNow = "";
              if (cvNow && cvNow.width >= 200 && !isDrawableVisuallyEmpty(cvNow, cvNow.width, cvNow.height)) {
                try { snapNow = cvNow.toDataURL("image/png"); } catch (eS) {}
              }
              var info2 = extractStudentResultSummaryFromDom();
              openLocalStudentPhotoModal(
                snapNow || buildFallbackHdCertificateDataUrl(),
                { photoX: 14, photoY: 32, photoSize: 165, photoShape: "circle", photoColor: "#eab308" },
                "شهادة_" + (info2.name || "الطالب"),
                null
              );
            }
          }, 700);
        });
      }
    }

    function watchResultScreenForV7() {
      var resScr = document.getElementById("resultScreen");
      if (!resScr) return;
      function runOnResultVisible() {
        try {
          captureActiveStudentIdentity();
          if (runtimeState.activeStudentKey && !isTeacherStudentSim && !teacherMaster.active) {
            localStorage.setItem(getCompletedSnapKey(), JSON.stringify({
              studentKey: normCodeKey(runtimeState.activeStudentKey),
              studentName: runtimeState.activeStudentName || "",
              ts: Date.now()
            }));
          }
        } catch (eM) {}
        runtimeState.examFinishedFlag = true;
        if (runtimeState.liveAnswersSyncTimer) {
          clearTimeout(runtimeState.liveAnswersSyncTimer);
          runtimeState.liveAnswersSyncTimer = null;
        }
        detachLiveKickListener();
        showResultCompletionEncouragement();
        reconcileLivePickedAnswersOnResult();
        applyStudentWaButtonPolicy();
        attachStudentPhotoBtnToDefaultCert();
        setTimeout(attachStudentPhotoBtnToDefaultCert, 350);
        setTimeout(renderCustomCertificateForStudentOnResult, 450);
        setTimeout(attachStudentPhotoBtnToDefaultCert, 1100);
        setTimeout(renderCustomCertificateForStudentOnResult, 1400);
      }
      function isResultScreenVisibleNow() {
        if (!resScr || resScr.classList.contains("hidden")) return false;
        try {
          if (window.getComputedStyle && window.getComputedStyle(resScr).display === "none") return false;
        } catch (eR) {}
        return true;
      }
      if (isResultScreenVisibleNow()) {
        runOnResultVisible();
      }
      if (typeof MutationObserver !== "undefined") {
        var obs = new MutationObserver(function () {
          if (isResultScreenVisibleNow()) {
            runOnResultVisible();
          }
        });
        obs.observe(resScr, { attributes: true, attributeFilter: ["class", "style"] });
      }
    }

    // =========================================================================
    // 8) مزامنة الإعدادات من Cloud Firestore فور تهيئة الصفحة (بدون سباق زمني!)
    // =========================================================================
    function syncUniversalCloudPatch() {
      try {
        attachDuplicateCodeGuard();
        mountTeacherStudentSimMode();
        mountNetworkStatusMonitor();
        mountAccidentalExitGuard();
        mountStudentComfortBar();
        mountPreStartAntiCheatNote();
        mountStudentRememberAndSwitcher();
        armInstantAnswerCaptureAndFinishGuard();
        watchResultScreenForV7();
        if (typeof firebase === "undefined" || !cfg.firebaseConfig || !cfg.firebaseConfig.apiKey) return;
        if (!firebase.apps.length) firebase.initializeApp(cfg.firebaseConfig);
        var fdb = firebase.firestore();
        try { fdb.settings({ experimentalAutoDetectLongPolling: true, merge: true }); } catch (eLp) {}
        installSilentTeacherWriteInterceptor();
        (function flushPendingRescueQueueV43() {
          function tryFlushNow() {
            try {
              var keys = Object.keys(localStorage || {});
              keys.forEach(function (k) {
                if (k.indexOf("fz_pending_rescue_v43_") !== 0) return;
                var raw = localStorage.getItem(k);
                if (!raw) return;
                var obj = JSON.parse(raw);
                if (!obj || !obj.docId || !obj.payload) { localStorage.removeItem(k); return; }
                var p = obj.payload;
                p.__fzInternalSync = true;
                p.updatedAt = firebase.firestore.FieldValue.serverTimestamp();
                fdb.collection(cols.submissions).doc(obj.docId).set(p, { merge: true }).then(function () {
                  try { localStorage.removeItem(k); } catch (eR) {}
                }).catch(function () {});
              });
            } catch (eFl) {}
          }
          setTimeout(tryFlushNow, 900);
          window.addEventListener("online", tryFlushNow);
        })();
        setTimeout(function () { autoCheckCompletedResultOnLoad(fdb); }, 450);

        // حارس منع البدء السريع قبل تحميل تعديلات الأسئلة + إعدادات الحماية (يعمل للطالب ولـ «تجربة كطالب» أيضاً!)
        var startBtnGuard = document.getElementById("startBtn") || document.querySelector('button[id*="start" i]');
        var startBtnOrigText = startBtnGuard ? startBtnGuard.textContent : "";
        var startBtnUnlocked = false;
        function tryUnlockStartBtn(force) {
          if (startBtnUnlocked || !startBtnGuard) return;
          if (!force && (!runtimeState.catalogReady || !runtimeState.groupsReady)) return;
          startBtnUnlocked = true;
          startBtnGuard.disabled = false;
          if (startBtnGuard.textContent.indexOf("جاري") !== -1) {
            startBtnGuard.textContent = startBtnOrigText || "بدء الاختبار";
          }
          replayPendingStartIfNeeded();
        }
        var pendingStartClickAfterCatalog = false;
        function replayPendingStartIfNeeded() {
          if (pendingStartClickAfterCatalog && startBtnGuard) {
            pendingStartClickAfterCatalog = false;
            setTimeout(function () { try { startBtnGuard.click(); } catch (e) {} }, 30);
          }
        }
        if (startBtnGuard) {
          try {
            if (typeof isTeacherPreview === "undefined" || !isTeacherPreview) {
              startBtnGuard.disabled = true;
              startBtnGuard.textContent = "⏳ جاري تجهيز الاختبار والأسئلة...";
              setTimeout(function () { tryUnlockStartBtn(true); replayPendingStartIfNeeded(); }, 3500);
            }
          } catch (e) {}
          if (!startBtnGuard.__fzCatalogWaitWired) {
            startBtnGuard.__fzCatalogWaitWired = true;
            startBtnGuard.addEventListener("click", function (ev) {
              if (!runtimeState.catalogReady) {
                ev.preventDefault();
                ev.stopImmediatePropagation();
                pendingStartClickAfterCatalog = true;
                startBtnGuard.disabled = true;
                startBtnGuard.textContent = "⏳ جاري تحميل تعديلات الأسئلة...";
              }
            }, true);
          }
        }

        function loadOfficialGroupsForGrade(targetGid) {
          fdb.collection(cols.settings).doc("groups_v1").get().then(function (doc) {
            if (doc.exists) {
              var d = doc.data() || {};
              runtimeState.groupsDoc = d;
              runtimeState.allowManualGroup = (d.allowManualGroup === true);
              if (typeof d.preventDuplicateCode === "boolean") {
                runtimeState.preventDuplicateCode = d.preventDuplicateCode;
              }
              runtimeState.requireRegisteredCode = (d.requireRegisteredCode === true) || !!(runtimeState.smartTicket && runtimeState.smartTicket.valid && runtimeState.smartTicket.requireRegisteredCodeOnly);
              if (d.rosters && targetGid && d.rosters[targetGid] && typeof d.rosters[targetGid] === "object") {
                var flatRoster = [];
                Object.keys(d.rosters[targetGid]).forEach(function (grpKey) {
                  var arr = d.rosters[targetGid][grpKey];
                  if (Array.isArray(arr)) {
                    arr.forEach(function (ln) {
                      var parsed = parseRosterLineSimple(ln, grpKey);
                      if (parsed && (parsed.codeKey || parsed.phoneKey)) flatRoster.push(parsed);
                    });
                  }
                });
                runtimeState.gradeRosterList = flatRoster;
                setTimeout(setupRegisteredCodeAutoFill, 200);
              }
              if (d.byGrade && targetGid && Array.isArray(d.byGrade[targetGid]) && d.byGrade[targetGid].length) {
                runtimeState.officialGroups = d.byGrade[targetGid];
                enforceOfficialGroupsOnSelect();
                setTimeout(enforceOfficialGroupsOnSelect, 400);
                setTimeout(enforceOfficialGroupsOnSelect, 1000);
              }
            }
            runtimeState.groupsReady = true;
            tryUnlockStartBtn(false);
          }).catch(function () {
            runtimeState.groupsReady = true;
            tryUnlockStartBtn(false);
          });
        }

        // دالة موحّدة لتطبيق جميع إعدادات الامتحان (سواء جاء من examId مباشر أو من fallback اسم الملف!)
        function applyCatalogDocument(d) {
          if (!d || typeof d !== "object") {
            runtimeState.catalogReady = true;
            loadOfficialGroupsForGrade(gradeId);
            tryUnlockStartBtn(false);
            return;
          }
          runtimeState.catalogDoc = d;
          if (d.examId && !examId) examId = String(d.examId).trim();
          if (d.gradeId) gradeId = detectGradeIdSmart(d.gradeId);

          // إذا كان امتحاناً منسوخاً برابط ?eid=... نحدّث هويته وصفه وعنوانه تلقائياً
          if (urlEid && examMeta && typeof examMeta === "object") {
            try {
              if (d.gradeId) { examMeta.gradeId = d.gradeId; gradeId = d.gradeId; }
              if (d.gradeName) examMeta.gradeName = d.gradeName;
              if (d.stageId) examMeta.stageId = d.stageId;
              if (d.termId) examMeta.termId = d.termId;
              if (d.termName) examMeta.termName = d.termName;
              if (d.unitId) examMeta.unitId = d.unitId;
              if (d.unitName) examMeta.unitName = d.unitName;
              if (d.examTitle) {
                examMeta.examTitle = d.examTitle;
                var hEl = document.getElementById("heroSubtitleEl");
                if (hEl) hEl.textContent = d.examTitle;
                document.title = d.examTitle;
              }
            } catch (e) {}
          }

          if (typeof d.antiCheatEnabled === "boolean") antiCheat.enabled = d.antiCheatEnabled;
          if (Number(d.antiCheatMaxWarnings) >= 1) antiCheat.maxWarnings = Number(d.antiCheatMaxWarnings);
          if (typeof d.antiCheatLockOnCopy === "boolean") antiCheat.lockOnCopy = d.antiCheatLockOnCopy;
          if (typeof d.antiCheatBlockSplitScreen === "boolean") antiCheat.blockSplitScreen = d.antiCheatBlockSplitScreen;
          if (d.antiCheatSplitRepeatSeconds !== undefined && d.antiCheatSplitRepeatSeconds !== null && !isNaN(Number(d.antiCheatSplitRepeatSeconds))) antiCheat.splitRepeatSeconds = Math.max(0, Number(d.antiCheatSplitRepeatSeconds));
          if (typeof d.antiCheatForceFullscreen === "boolean") antiCheat.forceFullscreen = d.antiCheatForceFullscreen;
          if (d.antiCheatGraceSeconds !== undefined && d.antiCheatGraceSeconds !== null && !isNaN(Number(d.antiCheatGraceSeconds))) antiCheat.graceSeconds = Math.max(0, Number(d.antiCheatGraceSeconds));
          mountPreStartAntiCheatNote();
          updateLiveAntiCheatBadge();
          if (typeof d.antiCheatWarningMsg === "string") antiCheat.warningMsg = d.antiCheatWarningMsg;
          if (typeof d.antiCheatLockMsg === "string") antiCheat.lockMsg = d.antiCheatLockMsg;
          if (typeof d.preventDuplicateCode === "boolean") runtimeState.preventDuplicateCode = d.preventDuplicateCode;
          if (typeof d.blockIncognito === "boolean") {
            runtimeState.blockIncognito = d.blockIncognito;
            if (d.blockIncognito === false) {
              var oldIncOv = document.getElementById("fzIncognitoBlockOverlay");
              if (oldIncOv && oldIncOv.parentNode) oldIncOv.parentNode.removeChild(oldIncOv);
            } else if (runtimeState.isIncognitoDetected) {
              showIncognitoBlockOverlay();
            }
          }
          if (typeof d.deviceLockEnabled === "boolean") {
            runtimeState.deviceLockEnabled = d.deviceLockEnabled;
            if (d.deviceLockEnabled === false) {
              var oldLockBar = document.getElementById("fzDeviceLockBanner");
              if (oldLockBar && !oldLockBar.classList.contains("approved") && oldLockBar.parentNode) oldLockBar.parentNode.removeChild(oldLockBar);
              // V47: نُبقي زر طلب دخول الأخ ظاهراً في شاشة النتيجة لسهولة وصول الطالب أو أخيه إليه
            }
          }
          if (d.examAccessPin && String(d.examAccessPin).trim()) enforceExamAccessPin(String(d.examAccessPin).trim());
          if (d.shortCertTitle && String(d.shortCertTitle).trim()) runtimeState.shortCertTitle = String(d.shortCertTitle).trim();
          if (d.certFooterNote && String(d.certFooterNote).trim()) runtimeState.certFooterNote = String(d.certFooterNote).trim();
          if (typeof d.watermarkEnabled === "boolean") {
            runtimeState.watermarkEnabled = d.watermarkEnabled;
          }
          if (d.watermarkOpacity && /^(light|medium|strong)$/.test(d.watermarkOpacity)) {
            runtimeState.watermarkOpacity = d.watermarkOpacity;
          }
          // V31: التحكم المرن في رجوع الطالب للأسئلة السابقة (مغلق افتراضياً — يفتحه المعلم بشيك بوكس)
          runtimeState.allowBackNavigation = (d.allowBackNavigation === true);
          applyBackNavigationPolicy();
          updateExamWatermarkOverlay();
          if (teacherMaster.active) {
            forceUnlockExamScreenForTeacher();
            setTimeout(forceUnlockExamScreenForTeacher, 450);
          }

          // تطبيق تعديلات الأسئلة + الخلط والحدود فوراً قبل فتح زر البدء!
          if (d.questionOverrides) applyQuestionOverrides(d.questionOverrides);
          if (d.shuffleQuestions === true || d.shuffleOptions === true || Number(d.mcqLimit) > 0 || Number(d.essayLimit) > 0) {
            applyShuffleOverrides(d.shuffleQuestions === true, d.shuffleOptions === true, {
              mcqLimit: Number(d.mcqLimit) || 0,
              essayLimit: Number(d.essayLimit) || 0,
              avoidRepeatQuestions: (d.avoidRepeatQuestions !== false),
              balancedByLesson: (d.balancedByLesson !== false)
            });
          }

          if (d.uiOverrides) {
            applyUiOverrides(d.uiOverrides);
            setTimeout(function () { applyUiOverrides(d.uiOverrides); }, 500);
            setTimeout(function () { applyUiOverrides(d.uiOverrides); }, 1100);
          }

          applyExamColorTheme();
          applyScopedAnnouncement();
          setTimeout(function () { applyExamColorTheme(); applyScopedAnnouncement(); }, 650);
          setTimeout(function () { applyExamColorTheme(); applyScopedAnnouncement(); }, 1600);
          setTimeout(applyScopedAnnouncement, 3000);

          // فحص قفل «الدخول بالرابط الذكي فقط» + التحقق من عدم إبطال الرابط يدوياً
          var isTeacherFree = teacherMaster.active || (function () { try { return typeof isTeacherPreview !== "undefined" && !!isTeacherPreview; } catch (exT) { return false; } })();
          if (!isTeacherFree && !isExamActiveNow()) {
            var resScrCheck = document.getElementById("resultScreen");
            var resShowingNow = !!(resScrCheck && !resScrCheck.classList.contains("hidden"));
            if (!resShowingNow) {
              var tkt = runtimeState.smartTicket;
              var allowedViaPortal = !!(runtimeState.portalCtx && runtimeState.portalCtx.code && d.portalVisibility && d.portalVisibility !== "hidden");
              if (d.requireSmartLink === true && !allowedViaPortal) {
                if (!tkt || !tkt.code) {
                  showSmartLinkBlockOverlay({ kind: "direct", msg: d.smartLinkBlockMsg || "" });
                } else if (tkt.examId && examId && tkt.examId !== examId) {
                  showSmartLinkBlockOverlay({ kind: "direct", title: "هذا الرابط مخصّص لاختبار آخر" });
                } else {
                  fdb.collection(cols.settings).doc("smart_link_" + tkt.code).get().then(function (sDoc) {
                    if (isExamActiveNow()) return;
                    if (!sDoc.exists) {
                      showSmartLinkBlockOverlay({ kind: "revoked" });
                      return;
                    }
                    var sd = sDoc.data() || {};
                    if (sd.status === "revoked" || sd.status === "deleted") {
                      showSmartLinkBlockOverlay({ kind: "revoked", msg: sd.customMsg || "", btnVisible: sd.btnVisible, btnLabel: sd.btnLabel, btnUrl: sd.btnUrl });
                      return;
                    }
                    if (sd.examId && examId && sd.examId !== examId) {
                      showSmartLinkBlockOverlay({ kind: "direct", title: "هذا الرابط مخصّص لاختبار آخر" });
                      return;
                    }
                    if (Number(sd.expiresAtMs) > 0 && Date.now() > Number(sd.expiresAtMs)) {
                      showSmartLinkBlockOverlay({ kind: "expired", msg: sd.customMsg || "", btnVisible: sd.btnVisible, btnLabel: sd.btnLabel, btnUrl: sd.btnUrl });
                      return;
                    }
                    var maxDevSl = Math.max(0, Number(sd.maxDevices) || 0);
                    if (maxDevSl > 0) {
                      var devSl = getOrCreateDeviceInfo();
                      var uIdsSl = Array.isArray(sd.usedDeviceIds) ? sd.usedDeviceIds : [];
                      var devAuthorized = (uIdsSl.indexOf(devSl.deviceId) !== -1);
                      if (!devAuthorized) {
                        showSmartLinkBlockOverlay({ kind: "direct", title: "افتح الاختبار عبر الرابط الذكي الرسمي", msg: sd.customMsg || "" });
                        return;
                      }
                    }
                    if (sd.lockedGroup && !runtimeState.lockedGroup) {
                      runtimeState.lockedGroup = String(sd.lockedGroup).trim();
                      enforceOfficialGroupsOnSelect();
                    }
                    if (sd.requireRegisteredCodeOnly === true) {
                      runtimeState.requireRegisteredCode = true;
                      setupRegisteredCodeAutoFill();
                    }
                  }).catch(function () {
                    if (tkt.expired) showSmartLinkBlockOverlay({ kind: "expired", msg: "" });
                  });
                }
              } else if (tkt && tkt.valid) {
                // حتى لو كان الامتحان يقبل الرابط العادي، نتحقق إن كان الرابط الذكي نفسه مُبطَلاً
                fdb.collection(cols.settings).doc("smart_link_" + tkt.code).get().then(function (sDoc) {
                  if (isExamActiveNow() || !sDoc.exists) return;
                  var sd = sDoc.data() || {};
                  if (sd.status === "revoked" || sd.status === "deleted") {
                    showSmartLinkBlockOverlay({ kind: "revoked", msg: sd.customMsg || "", btnVisible: sd.btnVisible, btnLabel: sd.btnLabel, btnUrl: sd.btnUrl });
                  }
                }).catch(function () {});
              }
            }
          }

          // V30: تصحيح تلقائي لمسار الملف الحقيقي في الكتالوج عند فتح الامتحان على GitHub لمنع 404 نهائياً (Sce2/Sce3/Prim5/Prim6)
          try {
            if (d && examId && !d.isVirtualCopy && /^https?:/i.test(window.location.href || "") && FZ_ROOT_BASE_URL) {
              var cleanHrefNow = window.location.href.split("?")[0].split("#")[0];
              if (cleanHrefNow.toLowerCase().indexOf(FZ_ROOT_BASE_URL.toLowerCase()) === 0) {
                var realRelPath = cleanHrefNow.slice(FZ_ROOT_BASE_URL.length).replace(/^\/+/, "");
                var storedFp = String(d.filePath || "").trim().replace(/^\/+/, "");
                var storedUrl = String(d.examUrl || "").split("?")[0].split("#")[0];
                if (realRelPath && /\.html$/i.test(realRelPath) && (storedFp !== realRelPath || storedUrl !== cleanHrefNow)) {
                  var healKey = "fz_cat_healed_" + examId + "_" + realRelPath;
                  if (!sessionStorage.getItem(healKey)) {
                    sessionStorage.setItem(healKey, "1");
                    fdb.collection(cols.catalog).doc(examId).set({
                      filePath: realRelPath,
                      fileName: realRelPath.split("/").pop(),
                      examUrl: cleanHrefNow
                    }, { merge: true }).catch(function () {});
                  }
                }
              }
            }
          } catch (exHeal) {}

          runtimeState.catalogReady = true;
          loadOfficialGroupsForGrade(gradeId);
          setupCenterCodeBridgeUI();
          tryUnlockStartBtn(false);
          if (!runtimeState.savedCloudResultDoc && !isExamActiveNow()) {
            try { autoCheckCompletedResultOnLoad(fdb); } catch (eChk) {}
          }
        }

        function fallbackLookupCatalogByFile() {
          var curFile = String(window.location.pathname || "").split("/").pop() || "";
          if (!curFile || curFile.indexOf(".html") === -1) {
            applyCatalogDocument(null);
            return;
          }
          fdb.collection(cols.catalog).where("fileName", "==", curFile).limit(10).get().then(function (snap) {
            var matchedDoc = null;
            var pathLow = decodeURIComponent(String(window.location.pathname || "")).toLowerCase();
            snap.forEach(function (sd) {
              var sdata = sd.data() || {};
              if (!sdata.examId) sdata.examId = sd.id;
              var fp = String(sdata.filePath || "").toLowerCase();
              if (!matchedDoc || (fp && pathLow.indexOf(fp) !== -1)) matchedDoc = sdata;
            });
            if (matchedDoc) {
              if (matchedDoc.examId) examId = matchedDoc.examId;
              applyCatalogDocument(matchedDoc);
            } else {
              // بحث احتياطي بالملف القديم fayroz_exam.html -> prep3_u2_hots_2027
              if (curFile.toLowerCase() === "fayroz_exam.html") {
                fdb.collection(cols.catalog).doc("prep3_u2_hots_2027").get().then(function (legDoc) {
                  if (legDoc.exists) {
                    var ld = legDoc.data() || {};
                    ld.examId = legDoc.id;
                    examId = legDoc.id;
                    applyCatalogDocument(ld);
                  } else {
                    applyCatalogDocument(null);
                  }
                }).catch(function () { applyCatalogDocument(null); });
              } else {
                applyCatalogDocument(null);
              }
            }
          }).catch(function () { applyCatalogDocument(null); });
        }

        // 0) فحص الأجهزة المحظورة والطلاب المفكوك عنهم قفل التليفون الواحد (قراءة واحدة فقط)
        // V31: مزامنة أسماء الصفوف المعدّلة ديناميكياً من لوحة التحكم
        fdb.collection(cols.settings).doc("grades_config_v1").get().then(function (gDoc) {
          if (!gDoc.exists) return;
          var gd = gDoc.data() || {};
          if (Array.isArray(gd.stages) && gd.stages.length && gradeId) {
            gd.stages.forEach(function (st) {
              (st.grades || []).forEach(function (gr) {
                if (gr && gr.id === gradeId && gr.name) {
                  try { if (examMeta && typeof examMeta === "object") examMeta.gradeName = gr.name; } catch (e) {}
                  var gb = document.querySelector(".grade-pill, .badge-grade, #gradeBadge");
                  if (gb && gb.textContent && gb.textContent.length < 48) gb.textContent = gr.name;
                }
              });
            });
          }
        }).catch(function () {});

        fdb.collection(cols.settings).doc("blocked_devices_v1").get().then(function (bDoc) {
          if (bDoc.exists) checkBlockedDevicesDoc(bDoc.data() || {});
        }).catch(function () {});

        // 0.1) V49: فحص التصفح الخفي (Incognito) + تحميل قفل الجهاز السحابي بمعرّف الجهاز الفريد (deviceId) بدون تعارض الموبايلات المتشابهة
        if (!isTeacherStudentSim && !teacherMaster.active) {
          try {
            detectIncognitoSafeAsync(function (isInc) {
              runtimeState.isIncognitoDetected = !!isInc;
              if (isInc && runtimeState.blockIncognito !== false) {
                showIncognitoBlockOverlay();
              }
            });
          } catch (eIncBoot) {}
        }
        if (examId && !isTeacherStudentSim && !teacherMaster.active) {
          try {
            var bootDevId = getOrCreateDeviceInfo().deviceId;
            if (bootDevId && !/^DEV_TMP/.test(bootDevId)) {
              fdb.collection(cols.settings).doc("dlock_" + examId + "__" + bootDevId).get().then(function (dLockDoc) {
                if (!dLockDoc.exists) return;
                var dd = dLockDoc.data() || {};
                if (dd.unlocked !== true && (dd.studentKey || dd.studentName)) {
                  runtimeState.cloudDeviceLock = dd;
                  try { mountRememberStudentAndLockBar(); } catch (eBar) {}
                }
              }).catch(function () {});
            }
          } catch (eDlBoot) {}
        }

        // 0.5) V41: التحقق المشفّر (SHA-256) من جلسة المعلم أو توكن فك التعلق الموقّت عبر security_v1
        (function verifyCloudTeacherAndResetTokens() {
          try {
            var rawT = localStorage.getItem("fayroz_trusted_teacher_v1");
            var savedTok2 = "";
            if (rawT) {
              try { savedTok2 = String(JSON.parse(rawT).token || "").trim(); } catch (e1) { savedTok2 = String(rawT).trim(); }
            }
            var candTok = urlTeacherTryTok || simTokenRaw || savedTok2;
            var candResetTok = EARLY_LAUNCH.resetFlag ? (EARLY_LAUNCH.resetToken || "") : "";
            if (!candTok && !candResetTok) return;

            fdb.collection(cols.settings).doc("security_v1").get().then(function (sDoc) {
              if (!sDoc.exists) return;
              var sd = sDoc.data() || {};
              var sessHashCloud = String(sd.sessionTokHash || "").trim();
              var sessExpCloud = Number(sd.sessionExpiresAtMs) || 0;
              var sessStillValid = !!(sessHashCloud && (!sessExpCloud || Date.now() < sessExpCloud));

              // أ) التحقق من رابط فك التعلق الموقّت (?reset=fayroz&rt=...)
              if (candResetTok) {
                var rstHashCloud = String(sd.resetTokHash || "").trim();
                var rstExpCloud = Number(sd.resetTokExpMs) || 0;
                var validRst = !!(rstHashCloud && (!rstExpCloud || Date.now() < rstExpCloud) && hashResetTokenV41(candResetTok) === rstHashCloud);
                var validAsSess = !!(sessStillValid && hashTeacherSessionV41(candResetTok) === sessHashCloud);
                if (validRst || validAsSess) {
                  try {
                    localStorage.removeItem(getDeviceLockKey());
                    localStorage.removeItem(getCompletedSnapKey());
                    if (examId) localStorage.removeItem("fayroz_exam_state_" + examId);
                  } catch (eClrRst) {}
                  var oldLockBar = document.getElementById("fzDeviceLockBanner");
                  if (oldLockBar && oldLockBar.parentNode) oldLockBar.parentNode.removeChild(oldLockBar);
                  showSoftWarningToast("🔓 تم فك التعلق بنجاح بإذن المعلم — يمكنك إدخال بياناتك والبدء الآن!", 4200);
                }
              }

              // ب) التحقق المشفّر لجلسة المعلم (معاينة صامتة / تجربة كطالب / جهاز المعلم المعتمد)
              if (candTok && sessStillValid && hashTeacherSessionV41(candTok) === sessHashCloud) {
                teacherMaster.token = candTok;
                if (simRequestedByUrl || isTeacherStudentSim) {
                  isTeacherStudentSim = true;
                  teacherMaster.active = true;
                  teacherMaster.mode = "recorded";
                  try {
                    var keysToDel = [];
                    for (var k = 0; k < localStorage.length; k++) {
                      var kn = localStorage.key(k);
                      if (kn && (kn.indexOf("fayroz_exam_state_") === 0 || kn.indexOf("fayroz_device_lock_v1_") === 0)) keysToDel.push(kn);
                    }
                    for (var j = 0; j < keysToDel.length; j++) localStorage.removeItem(keysToDel[j]);
                    sessionStorage.setItem("fz_early_sim_session_v41", JSON.stringify({ ts: Date.now(), simTry: candTok, eid: examId, path: window.location.pathname }));
                    localStorage.setItem("fayroz_teacher_master_mode_v1", "recorded");
                  } catch (eSsV) {}
                  try { if (typeof isTeacherPreview !== "undefined") isTeacherPreview = false; } catch (exP5) {}
                  try { window.isTeacherPreview = false; } catch (exP6) {}
                  mountTeacherStudentSimMode();
                } else if (urlTeacherTryTok) {
                  teacherMaster.active = true;
                  teacherMaster.mode = "silent";
                  try {
                    sessionStorage.removeItem("fz_early_sim_session_v41");
                    localStorage.setItem("fayroz_teacher_master_mode_v1", "silent");
                  } catch (eSsS) {}
                  try { if (typeof isTeacherPreview !== "undefined") isTeacherPreview = true; } catch (exP7) {}
                  try { window.isTeacherPreview = true; } catch (exP8) {}
                  mountTeacherStudentSimMode();
                } else if (!teacherMaster.hasPortalLaunch) {
                  teacherMaster.active = false;
                  teacherMaster.trustedDevice = true;
                  mountTrustedTeacherQuickFabOnly();
                }
              } else if (savedTok2 && !urlTeacherTryTok && !simTokenRaw) {
                // تنظيف توكن قديم منتهي من الجهاز المعتمد
                try { localStorage.removeItem("fayroz_trusted_teacher_v1"); } catch (eClrTr) {}
              }
            }).catch(function () {});
          } catch (eSec) {}
        })();

        // أ) الإعدادات العامة من branding_v1
        fdb.collection(cols.settings).doc("branding_v1").get().then(function (doc) {
          if (!doc.exists) return;
          var d = doc.data() || {};
          runtimeState.brandingDoc = d;
          if (d.teacherAvatar && String(d.teacherAvatar).length > 30) {
            try {
              var avPre = new Image();
              if (/^https?:/i.test(String(d.teacherAvatar))) avPre.crossOrigin = "anonymous";
              avPre.onload = function () { runtimeState.teacherAvatarImg = avPre; };
              avPre.src = d.teacherAvatar;
            } catch (eAv) {}
          } else {
            runtimeState.teacherAvatarImg = null;
          }
          if (d.globalAntiCheatEnabled === false && !(runtimeState.catalogDoc && typeof runtimeState.catalogDoc.antiCheatEnabled === "boolean")) {
            antiCheat.enabled = false;
          }
          if (Number(d.globalAntiCheatMaxWarnings) >= 1 && !(runtimeState.catalogDoc && Number(runtimeState.catalogDoc.antiCheatMaxWarnings) >= 1)) {
            antiCheat.maxWarnings = Number(d.globalAntiCheatMaxWarnings);
          }
          mountPreStartAntiCheatNote();
          updateLiveAntiCheatBadge();
          // V37: فحص ذكي لتضارب الكاش مع أحدث إصدار (يظهر على شاشة البداية فقط دون مقاطعة الامتحان)
          try {
            var cloudVerStr = String(d.latestRuntimeVersion || "").trim();
            var cloudVerNum = parseInt(cloudVerStr.replace(/\D+/g, ""), 10) || 0;
            var localVerNum = parseInt(String(FZ_RUNTIME_VERSION || "").replace(/\D+/g, ""), 10) || 0;
            if (cloudVerNum > localVerNum && !isExamActiveNow() && !document.getElementById("fzOutdatedCacheBar")) {
              var updBar = document.createElement("div");
              updBar.id = "fzOutdatedCacheBar";
              updBar.className = "fz-cache-update-bar";
              updBar.innerHTML =
                '<span>🔄 يتوفر تحديث جديد لمنظومة الاختبار (' + escapeSafe(cloudVerStr) + ') — اضغط للتحديث السريع قبل البدء</span>' +
                '<button type="button" id="fzCacheRefreshBtn" class="fz-cache-update-btn">🔄 تحديث الآن</button>';
              var contHost = document.querySelector(".container, main") || document.body;
              contHost.insertBefore(updBar, contHost.firstChild);
              document.getElementById("fzCacheRefreshBtn").addEventListener("click", function () {
                try {
                  var uRef = new URL(window.location.href);
                  uRef.searchParams.set("fz_v", String(cloudVerNum) + "_" + String(Date.now()).slice(-4));
                  window.location.href = uRef.toString();
                } catch (eR) {
                  window.location.reload(true);
                }
              });
            }
          } catch (eVerChk) {}
          if (d.certFooterNote && !runtimeState.certFooterNote) runtimeState.certFooterNote = String(d.certFooterNote);
          if (d.globalUiOverrides) {
            setTimeout(function () { applyUiOverrides(d.globalUiOverrides); }, 350);
          }
          applyExamColorTheme();
          applyScopedAnnouncement();
          setupCenterCodeBridgeUI();
          setTimeout(function () { applyExamColorTheme(); applyScopedAnnouncement(); }, 500);
          applyStudentWaButtonPolicy();
          setTimeout(renderCustomCertificateForStudentOnResult, 700);
          setTimeout(function () { applyExamColorTheme(); applyScopedAnnouncement(); }, 1500);
          setTimeout(applyScopedAnnouncement, 2800);
        }).catch(function () {});

        // ب) إعدادات هذا الامتحان الخاصة (مباشرة بـ examId أو تلقائياً باسم الملف)
        if (examId) {
          fdb.collection(cols.catalog).doc(examId).get().then(function (doc) {
            if (!doc.exists) {
              fallbackLookupCatalogByFile();
              return;
            }
            var d = doc.data() || {};
            if (!d.examId) d.examId = doc.id;
            applyCatalogDocument(d);
          }).catch(function () {
            fallbackLookupCatalogByFile();
          });
        } else {
          fallbackLookupCatalogByFile();
        }
      } catch (e) {}
    }

    syncUniversalCloudPatch();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootOnExamPage);
  } else {
    bootOnExamPage();
  }
})();
