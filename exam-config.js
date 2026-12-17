// =========================================================================
// ملف الإعدادات المركزي الموحد + محرك التحديث التلقائي لجميع الامتحانات
// الفيروز في العلوم والكيمياء — الأستاذ يحيى علي الزيادي | 01004999884
// =========================================================================
// يُرفع هذا الملف مرة واحدة فقط على GitHub، ويخدم جميع الامتحانات (القديمة والجديدة) ولوحة النتائج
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

  collections: {
    settings: "fayroz_exam_settings",
    catalog: "fayroz_exams_catalog",
    submissions: "fayroz_exam_submissions",
    legacy: "fayroz_exam_u2_results"
  },

  // كلمة المرور الخاصة بلوحة متابعة النتائج وإدارة المجموعات (exam_results.html)
  teacherPassword: "01004999884",

  // رقم واتساب الأستاذ لإرسال النتيجة الاحتياطية (مع كود الدولة 20 بدون +)
  teacherWhatsapp: "201004999884",

  // بيانات الهوية التعليمية
  brandName: "الفيروز في العلوم والكيمياء",
  teacherName: "الأستاذ يحيى علي الزيادي",
  teacherPhoneDisplay: "01004999884",

  // إعدادات مكافحة الغش الافتراضية لكل الامتحانات (يمكن تعديلها لكل امتحان من لوحة التحكم)
  antiCheatDefaults: {
    enabled: true,
    maxWarnings: 2 // 1 = إنذار أول، 2 = إغلاق تلقائي فوري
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

  // مجموعات مبدئية لكل صف (يمكنك تعديلها وإضافة مجموعاتك الحقيقية بسهولة من لوحة exam_results.html دون لمس الكود)
  defaultGroups: {
    prim4: ["المجموعة الأولى", "المجموعة الثانية", "المجموعة الثالثة"],
    prim5: ["المجموعة الأولى", "المجموعة الثانية", "المجموعة الثالثة"],
    prim6: ["المجموعة الأولى", "المجموعة الثانية", "المجموعة الثالثة"],
    prep1: ["المجموعة الأولى", "المجموعة الثانية", "المجموعة الثالثة"],
    prep2: ["المجموعة الأولى", "المجموعة الثانية", "المجموعة الثالثة"],
    prep3: ["المجموعة الأولى", "المجموعة الثانية", "المجموعة الثالثة"],
    sec1:  ["المجموعة الأولى", "المجموعة الثانية", "المجموعة الثالثة"],
    sec2:  ["المجموعة الأولى", "المجموعة الثانية", "المجموعة الثالثة"],
    sec3:  ["المجموعة الأولى", "المجموعة الثانية", "المجموعة الثالثة"]
  }
};

// =========================================================================
// محرك التحديث التلقائي الشامل للامتحانات (يعمل على كل الامتحانات القديمة والجديدة)
// 1) تطبيق تعديل/حذف/إضافة الأسئلة من لوحة التحكم
// 2) تطبيق تعديل نصوص واجهة الامتحان وتلوين الكلمات
// 3) نظام مكافحة الغش: تعتيم الشاشة + تنبيه تحذيري + إغلاق تلقائي عند التكرار
// =========================================================================
(function initFayrozUniversalExamRuntime() {
  "use strict";

  function escapeSafe(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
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
    html = html.replace(/\[b\]([\s\S]*?)\[\/b\]/gi, '<strong>$1</strong>');
    html = html.replace(/\n/g, "<br/>");
    return html;
  }

  window.FAYROZ_RENDER_COLORED = renderColoredMarkup;

  function bootOnExamPage() {
    // لا تعمل على صفحة لوحة التحكم (exam_results.html)
    if (document.getElementById("dashboardView") || !document.getElementById("examScreen")) return;

    var cfg = window.FAYROZ_EXAM_CONFIG || {};
    var cols = cfg.collections || { settings: "fayroz_exam_settings", catalog: "fayroz_exams_catalog" };
    var antiCheat = {
      enabled: (cfg.antiCheatDefaults && cfg.antiCheatDefaults.enabled !== false),
      maxWarnings: Math.max(1, Number(cfg.antiCheatDefaults && cfg.antiCheatDefaults.maxWarnings) || 2),
      warningMsg: "",
      lockMsg: "",
      count: 0,
      locked: false
    };

    // حقن أنماط الحماية ونافذة التحذير
    var style = document.createElement("style");
    style.textContent = [
      ".fz-blur-shield { filter: blur(16px) !important; opacity: 0.15 !important; transition: 0.12s; }",
      ".fz-cheat-backdrop { position:fixed; inset:0; background:rgba(15,23,42,0.82); backdrop-filter:blur(6px); z-index:99999; display:flex; align-items:center; justify-content:center; padding:16px; }",
      ".fz-cheat-card { background:#fff; border:3px solid #dc2626; border-radius:22px; max-width:440px; width:100%; padding:24px 20px; text-align:center; box-shadow:0 24px 60px rgba(220,38,38,0.35); animation:fzPop 0.2s ease-out; }",
      ".fz-cheat-ico { width:64px; height:64px; border-radius:50%; background:#fee2e2; color:#dc2626; font-size:2rem; display:flex; align-items:center; justify-content:center; margin:0 auto 12px; border:3px solid #fca5a5; }",
      ".fz-cheat-title { color:#b91c1c; font-size:1.18rem; font-weight:900; margin-bottom:8px; }",
      ".fz-cheat-msg { color:#334155; font-size:0.93rem; font-weight:700; line-height:1.75; margin-bottom:16px; }",
      ".fz-cheat-btn { width:100%; padding:12px 18px; border:none; border-radius:14px; background:linear-gradient(135deg,#dc2626,#b91c1c); color:#fff; font-family:inherit; font-size:0.98rem; font-weight:900; cursor:pointer; }",
      "@keyframes fzPop { from{opacity:0;transform:scale(0.92);} to{opacity:1;transform:scale(1);} }"
    ].join("\n");
    document.head.appendChild(style);

    function playWarningBeep() {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        var ctx = new AC();
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(520, ctx.currentTime);
        osc.frequency.setValueAtTime(380, ctx.currentTime + 0.16);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.42);
      } catch (e) {}
    }

    function showCheatWarningModal(title, msgHtml, isLockedOut) {
      var old = document.getElementById("fzCheatModal");
      if (old && old.parentNode) old.parentNode.removeChild(old);
      var wrap = document.createElement("div");
      wrap.id = "fzCheatModal";
      wrap.className = "fz-cheat-backdrop";
      wrap.innerHTML =
        '<div class="fz-cheat-card">' +
          '<div class="fz-cheat-ico">' + (isLockedOut ? "🚫" : "⚠️") + '</div>' +
          '<div class="fz-cheat-title">' + escapeSafe(title) + '</div>' +
          '<div class="fz-cheat-msg">' + msgHtml + '</div>' +
          '<button type="button" id="fzCheatOkBtn" class="fz-cheat-btn">' +
            (isLockedOut ? "حسناً — عرض النتيجة المسجّلة" : "فهمت — العودة للامتحان الآن") +
          '</button>' +
        '</div>';
      document.body.appendChild(wrap);
      document.getElementById("fzCheatOkBtn").addEventListener("click", function () {
        if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
      });
    }

    // حماية إضافية: منع النسخ والضغط المطوّل داخل شاشة الأسئلة
    var examScreenEl = document.getElementById("examScreen");
    if (examScreenEl) {
      examScreenEl.addEventListener("contextmenu", function (e) { e.preventDefault(); });
      examScreenEl.addEventListener("copy", function (e) {
        if (e.target && (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT")) return;
        e.preventDefault();
      });
    }

    function isExamActiveNow() {
      var es = document.getElementById("examScreen");
      if (!es || es.classList.contains("hidden")) return false;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return false; } catch (e) {}
      return true;
    }

    // رصد الخروج من الصفحة (Blur + Visibilitychange)
    document.addEventListener("visibilitychange", function () {
      if (!antiCheat.enabled) return;
      var es = document.getElementById("examScreen");
      if (document.hidden) {
        if (isExamActiveNow() && es) {
          es.classList.add("fz-blur-shield");
          antiCheat.count++;
          if (antiCheat.count >= antiCheat.maxWarnings && !antiCheat.locked) {
            antiCheat.locked = true;
            try {
              if (typeof finishExam === "function") {
                finishExam("🚫 إغلاق تلقائي لمحاولة الغش (تجاوز حد الخروج " + antiCheat.count + " مرات)");
              }
            } catch (e) {}
          }
        }
      } else {
        if (es) es.classList.remove("fz-blur-shield");
        if (antiCheat.locked) {
          playWarningBeep();
          var lockBody = (antiCheat.lockMsg && antiCheat.lockMsg.trim())
            ? renderColoredMarkup(antiCheat.lockMsg.replace(/\{count\}/g, String(antiCheat.count)).replace(/\{max\}/g, String(antiCheat.maxWarnings)))
            : ("تكرر خروجك من صفحة الامتحان (<strong>" + antiCheat.count + " مرات</strong>)، فتم إنهاء الامتحان تلقائياً وتسليم إجاباتك الحالية ولن تتمكن من فتحه مجدداً إلا بإذن المعلم.");
          showCheatWarningModal("🚫 تم إغلاق الامتحان تلقائياً!", lockBody, true);
          antiCheat.locked = false;
          antiCheat.count = 0;
        } else if (antiCheat.count > 0 && isExamActiveNow()) {
          playWarningBeep();
          var rem = Math.max(0, antiCheat.maxWarnings - antiCheat.count);
          var warnBody = (antiCheat.warningMsg && antiCheat.warningMsg.trim())
            ? renderColoredMarkup(antiCheat.warningMsg.replace(/\{count\}/g, String(antiCheat.count)).replace(/\{max\}/g, String(antiCheat.maxWarnings)).replace(/\{rem\}/g, String(rem)))
            : ("تم رصد خروجك من صفحة الامتحان!<br/><strong>تنبيه هام:</strong> لو تكرر الخروج " +
               (rem === 1 ? "<strong>مرة واحدة أخرى</strong>" : "<strong>" + rem + " مرات أخرى</strong>") +
               " سيتم <strong>إغلاق الامتحان فوراً</strong> وتسليم إجاباتك الحالية ولن تتمكن من فتحه مجدداً.");
          showCheatWarningModal("⚠️ تحذير محاولة غش (" + antiCheat.count + " من " + antiCheat.maxWarnings + ")", warnBody, false);
        }
      }
    });

    // تطبيق تعديلات الأسئلة (حذف / تعديل / إضافة) على RAW_QUESTIONS
    function applyQuestionOverrides(overrides) {
      if (!overrides || typeof RAW_QUESTIONS === "undefined" || !Array.isArray(RAW_QUESTIONS)) return;
      if (window.__fzQOverridesApplied) return;
      window.__fzQOverridesApplied = true;

      var deletedSet = {};
      (Array.isArray(overrides.deletedIds) ? overrides.deletedIds : []).forEach(function (id) {
        deletedSet[String(id)] = true;
      });
      var editedMap = overrides.edited || {};
      var addedList = Array.isArray(overrides.added) ? overrides.added : [];

      // حذف وتعديل الأسئلة الأصلية داخل المصفوفة نفسها (in-place لأن RAW_QUESTIONS معرّفة بـ const)
      for (var i = RAW_QUESTIONS.length - 1; i >= 0; i--) {
        var q = RAW_QUESTIONS[i];
        var sid = String(q.id);
        if (deletedSet[sid]) {
          RAW_QUESTIONS.splice(i, 1);
          continue;
        }
        if (editedMap[sid]) {
          var ed = editedMap[sid];
          if (ed.text) q.text = ed.text;
          if (ed.lessonName) q.lessonName = ed.lessonName;
          if (q.type === "essay") {
            if (ed.modelAnswer !== undefined) q.modelAnswer = ed.modelAnswer;
          } else {
            if (Array.isArray(ed.options) && ed.options.length >= 2) {
              q.options = ed.options.slice();
              q.correct = Number(ed.correct) || 0;
            }
          }
        }
      }

      // إضافة الأسئلة الجديدة
      addedList.forEach(function (nq) {
        if (!nq || !nq.text) return;
        if (deletedSet[String(nq.id)]) return;
        RAW_QUESTIONS.push({
          id: nq.id,
          type: nq.type || "mcq",
          lesson: Number(nq.lesson) || 1,
          lessonName: nq.lessonName || "أسئلة إضافية",
          maxScore: Number(nq.maxScore) || 1,
          svg: nq.svg || "",
          text: nq.text,
          options: Array.isArray(nq.options) ? nq.options : [],
          correct: Number(nq.correct) || 0,
          modelAnswer: nq.modelAnswer || "",
          keywords: nq.keywords || []
        });
      });

      // تحديث عدّاد الأسئلة المعروض في شاشة البداية
      try {
        if (typeof refreshStartMetaDisplay === "function") refreshStartMetaDisplay();
        var mc = document.getElementById("metaCount");
        if (mc && RAW_QUESTIONS.length) mc.textContent = RAW_QUESTIONS.length + " سؤالاً";
      } catch (e) {}
    }

    // تطبيق تعديلات واجهة الامتحان (مع تلوين الكلمات)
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
      if (ui.rulesTitle && ui.rulesTitle.trim()) {
        var rt = document.querySelector(".rules-box h3");
        if (rt) rt.innerHTML = renderColoredMarkup(ui.rulesTitle.trim());
      }
      if (Array.isArray(ui.rulesItems) && ui.rulesItems.length > 0) {
        var ul = document.querySelector(".rules-box ul");
        if (ul) {
          ul.innerHTML = ui.rulesItems
            .filter(function (line) { return String(line || "").trim().length > 0; })
            .map(function (line) { return "<li>" + renderColoredMarkup(line) + "</li>"; })
            .join("");
        }
      }
    }

    // جلب إعدادات السحابة وتطبيقها فور تهيئة Firebase
    function syncUniversalCloudPatch() {
      try {
        if (typeof firebase === "undefined" || !cfg.firebaseConfig || !cfg.firebaseConfig.apiKey) return;
        if (!firebase.apps.length) firebase.initializeApp(cfg.firebaseConfig);
        var fdb = firebase.firestore();
        var examId = (typeof EXAM_META !== "undefined" && EXAM_META && EXAM_META.examId) ? EXAM_META.examId : "";

        // 1) الإعدادات العامة للواجهة ومكافحة الغش من branding_v1
        fdb.collection(cols.settings).doc("branding_v1").get().then(function (doc) {
          if (!doc.exists) return;
          var d = doc.data() || {};
          if (d.globalAntiCheatEnabled === false) antiCheat.enabled = false;
          if (Number(d.globalAntiCheatMaxWarnings) >= 1) antiCheat.maxWarnings = Number(d.globalAntiCheatMaxWarnings);
          if (d.globalUiOverrides) {
            // ننتظر لحظة بعد applyBranding الأصلي ثم نطبق التلوين
            setTimeout(function () { applyUiOverrides(d.globalUiOverrides); }, 350);
          }
        }).catch(function () {});

        // 2) إعدادات هذا الامتحان الخاصة من catalog/{examId}
        if (examId) {
          fdb.collection(cols.catalog).doc(examId).get().then(function (doc) {
            if (!doc.exists) return;
            var d = doc.data() || {};
            if (typeof d.antiCheatEnabled === "boolean") antiCheat.enabled = d.antiCheatEnabled;
            if (Number(d.antiCheatMaxWarnings) >= 1) antiCheat.maxWarnings = Number(d.antiCheatMaxWarnings);
            if (typeof d.antiCheatWarningMsg === "string") antiCheat.warningMsg = d.antiCheatWarningMsg;
            if (typeof d.antiCheatLockMsg === "string") antiCheat.lockMsg = d.antiCheatLockMsg;
            if (d.questionOverrides) applyQuestionOverrides(d.questionOverrides);
            if (d.uiOverrides) {
              setTimeout(function () { applyUiOverrides(d.uiOverrides); }, 450);
            }
          }).catch(function () {});
        }
      } catch (e) {}
    }

    setTimeout(syncUniversalCloudPatch, 150);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootOnExamPage);
  } else {
    bootOnExamPage();
  }
})();
