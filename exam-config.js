// =========================================================================
// ملف الإعدادات المركزي الموحد + محرك التحديث والحماية الشامل لجميع الامتحانات (V5)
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

  // إعدادات مكافحة الغش والحماية الافتراضية لكل الامتحانات (تُعدّل من لوحة التحكم)
  antiCheatDefaults: {
    enabled: true,
    maxWarnings: 2,             // 1 = إنذار أول، 2 = إغلاق تلقائي فوري
    lockOnCopy: false,          // هل تُحتسب محاولة النسخ ضمن عدّاد الإغلاق الفوري (أم تُسجّل في المربع الأحمر فقط)
    preventDuplicateCode: true  // منع دخول طالب بكود مستخدم لزميل آخر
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
// محرك التحديث والحماية الشامل لجميع الامتحانات (V5)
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

    // دعم النسخ الحقيقي للامتحان (?eid=...) + وضع تجربة المعلم كطالب حقيقي (?student_sim=1)
    var urlEid = "";
    var isTeacherStudentSim = false;
    var simTokenRaw = "";
    try {
      var sp = new URLSearchParams(window.location.search);
      urlEid = (sp.get("eid") || "").trim();
      if (sp.get("student_sim") === "1") {
        isTeacherStudentSim = true;
        simTokenRaw = (sp.get("sim_try") || "").trim();
      }
    } catch (e) {}
    if (urlEid && examMeta && typeof examMeta === "object") {
      try { examMeta.examId = urlEid; } catch (e) {}
    }

    var examId = urlEid || examMeta.examId || "";
    var gradeId = examMeta.gradeId || "";

    var runtimeState = {
      brandingDoc: null,
      catalogDoc: null,
      groupsDoc: null,
      officialGroups: null,
      allowManualGroup: false,
      preventDuplicateCode: (cfg.antiCheatDefaults && cfg.antiCheatDefaults.preventDuplicateCode !== false),
      shortCertTitle: "",
      certFooterNote: "",
      bypassDupCheckOnce: false,
      activeStudentKey: "",
      activeStudentName: ""
    };

    var antiCheat = {
      enabled: (cfg.antiCheatDefaults && cfg.antiCheatDefaults.enabled !== false),
      maxWarnings: Math.max(1, Number(cfg.antiCheatDefaults && cfg.antiCheatDefaults.maxWarnings) || 2),
      lockOnCopy: !!(cfg.antiCheatDefaults && cfg.antiCheatDefaults.lockOnCopy === true),
      warningMsg: "",
      lockMsg: "",
      count: 0,           // عدد مخالفات الخروج/القفل
      tabSwitches: 0,
      copyAttempts: 0,
      blurAttempts: 0,
      totalAttempts: 0,
      locked: false,
      log: [],
      lastHideTs: 0,
      lastCopyTs: 0,
      lastBlurTs: 0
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
      ".fz-custom-ticker { display:flex; align-items:center; gap:10px; background:#fefce8; border:2px solid #fde047; border-radius:16px; padding:8px 12px; margin:12px 0; overflow:hidden; box-shadow:0 4px 12px rgba(202,138,4,0.12); }",
      ".fz-custom-ticker-badge { background:linear-gradient(135deg,#d97706,#b45309); color:#fff; font-weight:900; font-size:0.82rem; padding:4px 12px; border-radius:999px; white-space:nowrap; flex-shrink:0; }",
      ".fz-custom-ticker-track { flex:1; overflow:hidden; white-space:nowrap; }",
      ".fz-custom-ticker-text { display:inline-block; padding-right:100%; font-weight:900; font-size:0.92rem; color:#78350f; animation:fzMarquee 18s linear infinite; }",
      "@keyframes fzMarquee { 0%{transform:translateX(-100%);} 100%{transform:translateX(100%);} }",
      ".fz-sim-bar { position:sticky; top:6px; z-index:99990; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:7px; background:linear-gradient(135deg,#312e81,#4338ca); color:#fff; border:2px solid #a5b4fc; border-radius:14px; padding:8px 12px; margin:8px auto 10px; max-width:920px; box-shadow:0 10px 24px rgba(49,46,129,0.28); font-size:0.8rem; font-weight:800; }",
      ".fz-sim-btns { display:flex; flex-wrap:wrap; align-items:center; gap:5px; }",
      ".fz-sim-btn { border:1px solid rgba(255,255,255,0.4); background:rgba(255,255,255,0.16); color:#fff; border-radius:9px; padding:4px 9px; font-family:inherit; font-size:0.76rem; font-weight:900; cursor:pointer; }",
      ".fz-sim-btn:hover { background:rgba(255,255,255,0.28); }",
      ".fz-sim-btn.accent { background:#fde047; color:#0f172a; border-color:#facc15; }",
      ".fz-pin-backdrop { position:fixed; inset:0; background:rgba(15,23,42,0.88); backdrop-filter:blur(8px); z-index:99995; display:flex; align-items:center; justify-content:center; padding:16px; }",
      ".fz-pin-card { background:#fff; border:3px solid #0f766e; border-radius:24px; max-width:410px; width:100%; padding:26px 20px; text-align:center; box-shadow:0 24px 60px rgba(15,118,110,0.35); animation:fzPop 0.2s ease-out; }",
      ".fz-pin-ico { width:64px; height:64px; border-radius:50%; background:#f0fdfa; color:#0f766e; font-size:2rem; display:flex; align-items:center; justify-content:center; margin:0 auto 12px; border:3px solid #99f6e4; }",
      ".fz-pin-input { width:100%; padding:13px 14px; border:2px solid #cbd5e1; border-radius:14px; font-family:inherit; font-size:1.25rem; font-weight:900; text-align:center; letter-spacing:4px; outline:none; margin:10px 0 8px; direction:ltr; }",
      ".fz-pin-input:focus { border-color:#0f766e; box-shadow:0 0 0 4px rgba(15,118,110,0.16); }",
      ".fz-pin-btn { width:100%; padding:12px 18px; border:none; border-radius:14px; background:linear-gradient(135deg,#0f766e,#0d9488); color:#fff; font-family:inherit; font-size:0.98rem; font-weight:900; cursor:pointer; }",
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
            if (runtimeState.certFooterNote && runtimeState.certFooterNote.trim()) {
              var noteStr = runtimeState.certFooterNote.trim();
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
          var matched = official.find(function (g) { return g === prevVal || normAr(g) === normAr(prevVal); });
          if (matched) sel.value = matched;
        }
      }

      if (!runtimeState.allowManualGroup) {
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

    function attachDuplicateCodeGuard() {
      var startBtn = document.getElementById("startBtn") || document.querySelector('button[id*="start" i]');
      if (!startBtn || startBtn.__fzDupGuarded) return;
      startBtn.__fzDupGuarded = true;

      startBtn.addEventListener("click", function (e) {
        captureActiveStudentIdentity();

        if (runtimeState.bypassDupCheckOnce) {
          runtimeState.bypassDupCheckOnce = false;
          return;
        }
        if (!runtimeState.preventDuplicateCode) return;
        try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return; } catch (ex) {}
        if (!examId || typeof firebase === "undefined" || !firebase.apps.length) return;

        var inputs = findStudentInputs();
        if (!inputs.nameEl || !inputs.codeEl) return;

        var enteredName = (inputs.nameEl.value || "").trim();
        var enteredCodeRaw = (inputs.codeEl.value || "").trim();
        var codeKey = normCodeKey(enteredCodeRaw);
        if (enteredName.length < 3 || codeKey.length < 1) return;

        e.preventDefault();
        e.stopImmediatePropagation();

        var origText = startBtn.textContent;
        startBtn.disabled = true;
        startBtn.textContent = "⏳ جاري التحقق من الكود...";

        var fdb = firebase.firestore();
        var docId = examId + "__" + codeKey;
        var digitsOnly = codeKey.replace(/\D+/g, "");
        var altDocId = (digitsOnly && digitsOnly !== codeKey) ? (examId + "__" + digitsOnly) : "";

        function proceedNormally() {
          runtimeState.activeStudentKey = codeKey;
          runtimeState.activeStudentName = enteredName;
          inputs.codeEl.classList.remove("fz-code-error-ring");
          startBtn.disabled = false;
          startBtn.textContent = origText;
          runtimeState.bypassDupCheckOnce = true;
          startBtn.click();
        }

        function blockWithDuplicateMessage() {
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

        fdb.collection(cols.submissions).doc(docId).get().then(function (doc) {
          if (doc.exists) {
            var d = doc.data() || {};
            if (d.studentName && !namesLikelySameStudent(enteredName, d.studentName)) {
              blockWithDuplicateMessage();
              return;
            }
            proceedNormally();
            return;
          }
          if (altDocId) {
            return fdb.collection(cols.submissions).doc(altDocId).get().then(function (doc2) {
              if (doc2.exists) {
                var d2 = doc2.data() || {};
                if (d2.studentName && !namesLikelySameStudent(enteredName, d2.studentName)) {
                  blockWithDuplicateMessage();
                  return;
                }
              }
              proceedNormally();
            });
          }
          proceedNormally();
        }).catch(function () {
          proceedNormally();
        });
      }, true);
    }

    // =========================================================================
    // 4) تخصيص الشريط المتحرك (حسب الصف أو الامتحان أو إخفاؤه)
    // =========================================================================
    function findExistingAnnouncementBar() {
      var selectors = [
        "#greetingBar", "#greetingBanner", "#announcementBar", "#marqueeBar",
        "#tickerBar", "#newsTicker", ".greeting-bar", ".marquee-bar",
        ".announcement-bar", ".ticker-bar", ".ticker-wrap"
      ];
      for (var i = 0; i < selectors.length; i++) {
        var el = document.querySelector(selectors[i]);
        if (el) return el;
      }
      var candidates = document.querySelectorAll("div, section");
      for (var j = 0; j < candidates.length; j++) {
        var c = candidates[j];
        if (c.id === "fzCustomTickerBar") continue;
        var txt = (c.textContent || "").trim();
        if (txt.length > 0 && txt.length < 300 && txt.indexOf("إعلان") !== -1 &&
            (c.querySelector("marquee") || c.querySelector('[class*="marquee"], [class*="ticker"], [id*="greet"], [id*="ticker"]') || /marquee|ticker|announce|greet/i.test(c.className + " " + c.id))) {
          return c;
        }
      }
      return null;
    }

    function applyScopedAnnouncement() {
      var b = runtimeState.brandingDoc || {};
      var c = runtimeState.catalogDoc || {};
      var now = Date.now();

      // المستوى 1: الإعلان العام (وفق النطاق: كل الصفوف / صفوف محددة / امتحان محدد)
      var globalText = "";
      var gExp = Number(b.greetingExpiresAtMs) || 0;
      var gExpired = (b.greetingPermanent === false && gExp > 0 && now > gExp);
      if (b.showGreeting === true && !gExpired && b.greetingText && String(b.greetingText).trim()) {
        var scope = b.greetingScope || "all";
        if (scope === "all") {
          globalText = String(b.greetingText).trim();
        } else if (scope === "grades") {
          var targets = Array.isArray(b.greetingTargetGrades) ? b.greetingTargetGrades : [];
          if (gradeId && targets.indexOf(gradeId) !== -1) globalText = String(b.greetingText).trim();
        } else if (scope === "exam") {
          if (examId && b.greetingTargetExamId === examId) globalText = String(b.greetingText).trim();
        }
      }

      // المستوى 2: إعلان الصف الخاص (يعمل بجانب العام — استبدال أو دمج بفاصل ✦ أو إخفاء)
      var baseText = globalText;
      var gradeMap = (b.gradeGreetings && typeof b.gradeGreetings === "object") ? b.gradeGreetings : {};
      var gg = (gradeId && gradeMap[gradeId]) ? gradeMap[gradeId] : null;
      if (gg && typeof gg === "object") {
        var ggExp = Number(gg.expiresAtMs) || 0;
        var ggExpired = (ggExp > 0 && now > ggExp);
        if (!ggExpired) {
          var ggMode = gg.mode || "replace";
          var ggTxt = String(gg.text || "").trim();
          if (ggMode === "hide") {
            baseText = "";
          } else if (ggMode === "replace" && ggTxt) {
            baseText = ggTxt;
          } else if (ggMode === "merge" && ggTxt) {
            baseText = globalText ? (ggTxt + "   ✦   " + globalText) : ggTxt;
          }
        }
      }

      // المستوى 3: إعلان الامتحان المحدد (أعلى أولوية: اتباع / خاص / دمج / إخفاء)
      var finalText = baseText;
      var exMode = c.examGreetingMode || "inherit";
      if (exMode === "hide") {
        finalText = "";
      } else if (exMode === "custom" || exMode === "merge") {
        var cExp = Number(c.examGreetingExpiresAtMs) || 0;
        var cExpired = (cExp > 0 && now > cExp);
        var cTxt = (!cExpired && c.examGreetingText) ? String(c.examGreetingText).trim() : "";
        if (exMode === "custom") {
          finalText = cTxt;
        } else if (exMode === "merge" && cTxt) {
          finalText = baseText ? (cTxt + "   ✦   " + baseText) : cTxt;
        }
      }

      var shouldShow = !!(finalText && finalText.length > 0);
      var existingBar = findExistingAnnouncementBar();
      var customBar = document.getElementById("fzCustomTickerBar");

      if (!shouldShow) {
        if (existingBar) {
          existingBar.classList.add("hidden");
          existingBar.style.display = "none";
        }
        if (customBar) customBar.style.display = "none";
        return;
      }

      if (existingBar) {
        existingBar.classList.remove("hidden");
        existingBar.style.display = "";
        var textTarget = existingBar.querySelector("#greetingText, #marqueeText, .marquee-text, .ticker-text, marquee, span:last-child");
        if (textTarget && textTarget.textContent !== finalText) {
          textTarget.textContent = finalText;
        }
        if (customBar) customBar.style.display = "none";
      } else {
        if (!customBar) {
          customBar = document.createElement("div");
          customBar.id = "fzCustomTickerBar";
          customBar.className = "fz-custom-ticker";
          customBar.innerHTML =
            '<span class="fz-custom-ticker-badge">📢 إعلان</span>' +
            '<div class="fz-custom-ticker-track"><span class="fz-custom-ticker-text" id="fzCustomTickerText"></span></div>';
          var hero = document.querySelector("header, .hero, .header-card");
          if (hero && hero.parentNode) hero.parentNode.insertBefore(customBar, hero.nextSibling);
          else document.body.insertBefore(customBar, document.body.firstChild);
        }
        customBar.style.display = "flex";
        var tSpan = document.getElementById("fzCustomTickerText");
        if (tSpan) tSpan.textContent = finalText;
      }
    }

    // بوابة رمز دخول الحصة (PIN) الاختيارية قبل بدء الامتحان
    function enforceExamAccessPin(pinCode) {
      var cleanPin = normCodeKey(pinCode);
      if (!cleanPin) return;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return; } catch (e) {}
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
    // 5) نظام مكافحة الغش الشامل (خروج + تقسيم شاشة + نسخ + ضغط مطوّل + لقطة شاشة)
    //    مع التسجيل الفوري في Firestore ليظهر المربع الأحمر 🚨 حاول الغش في كل مكان
    // =========================================================================
    function isExamActiveNow() {
      var es = document.getElementById("examScreen");
      if (!es || es.classList.contains("hidden")) return false;
      try { if (typeof isTeacherPreview !== "undefined" && isTeacherPreview) return false; } catch (e) {}
      return true;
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
      pushCheatTelemetryToCloud(true);
      try {
        if (typeof finishExam === "function") {
          finishExam(reasonText);
        }
      } catch (e) {}
      // إعادة تأكيد حفظ سجل الغش بعد اكتمال دالة التسليم الداخلية للامتحان
      setTimeout(function () { pushCheatTelemetryToCloud(true); }, 1500);
    }

    function recordCheatIncident(kind, label, countsTowardLock) {
      var now = Date.now();
      antiCheat.totalAttempts++;
      if (kind === "tab_leave") antiCheat.tabSwitches++;
      else if (kind === "blur_split") { antiCheat.blurAttempts++; antiCheat.tabSwitches++; }
      else if (kind === "copy" || kind === "contextmenu" || kind === "screenshot") antiCheat.copyAttempts++;

      var qNum = detectCurrentQuestionNum();
      antiCheat.log.push({
        ts: now,
        timeStr: new Date(now).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
        kind: kind,
        type: label,
        qNum: qNum
      });
      if (antiCheat.log.length > 25) antiCheat.log = antiCheat.log.slice(-25);

      if (countsTowardLock) antiCheat.count++;

      pushCheatTelemetryToCloud(antiCheat.locked);

      if (countsTowardLock && antiCheat.count >= antiCheat.maxWarnings && !antiCheat.locked) {
        triggerAutoLockByCheating("🚫 إغلاق تلقائي لمحاولة الغش (" + label + " — تكرار " + antiCheat.count + " مرات)");
        return true; // تم القفل
      }
      return false;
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
        var lockedNow = recordCheatIncident("contextmenu", "ضغط مطوّل / قائمة النسخ", antiCheat.lockOnCopy);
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
        var lockedNow = recordCheatIncident("copy", "محاولة نسخ السؤال", antiCheat.lockOnCopy);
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
    }

    // رصد اختصارات النسخ ولقطة الشاشة وأدوات المطورين
    document.addEventListener("keydown", function (e) {
      if (!antiCheat.enabled || !isExamActiveNow()) return;
      var inField = e.target && (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT");
      var keyLow = String(e.key || "").toLowerCase();
      var isCopyKey = !inField && (e.ctrlKey || e.metaKey) && (keyLow === "c" || keyLow === "x" || keyLow === "u" || keyLow === "s");
      var isShotKey = (e.key === "PrintScreen" || e.keyCode === 44);
      var isDevKey = (e.key === "F12") || ((e.ctrlKey || e.metaKey) && e.shiftKey && (keyLow === "i" || keyLow === "j" || keyLow === "c"));

      if (isCopyKey || isShotKey || isDevKey) {
        e.preventDefault();
        var now = Date.now();
        if (now - antiCheat.lastCopyTs < 2000) return;
        antiCheat.lastCopyTs = now;
        playWarningBeep();
        var lbl = isShotKey ? "محاولة لقطة شاشة" : (isDevKey ? "فتح أدوات المتصفح" : "اختصار نسخ السؤال");
        var lockedNow = recordCheatIncident(isShotKey ? "screenshot" : "copy", lbl, antiCheat.lockOnCopy);
        if (lockedNow) {
          showCheatWarningModal("🚫 تم إغلاق الامتحان تلقائياً!", "تم إغلاق الامتحان تلقائياً بسبب تكرار محاولات الغش (" + escapeSafe(lbl) + ").", true);
        } else {
          showQuickRedToast("🚨 تم رصد (" + lbl + ") وتسجيلها في تقريرك لدى المعلم!");
        }
      }
    });

    // رصد الخروج من الصفحة وتبديل التبويب
    document.addEventListener("visibilitychange", function () {
      if (!antiCheat.enabled) return;
      var es = document.getElementById("examScreen");
      if (document.hidden) {
        if (isExamActiveNow() && es) {
          antiCheat.lastHideTs = Date.now();
          es.classList.add("fz-blur-shield");
          recordCheatIncident("tab_leave", "خروج من صفحة الامتحان", true);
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
        } else if (antiCheat.count > 0 && isExamActiveNow() && (Date.now() - antiCheat.lastHideTs < 600000)) {
          playWarningBeep();
          var rem = Math.max(0, antiCheat.maxWarnings - antiCheat.count);
          var warnBody = (antiCheat.warningMsg && antiCheat.warningMsg.trim())
            ? renderColoredMarkup(antiCheat.warningMsg.replace(/\{count\}/g, String(antiCheat.count)).replace(/\{max\}/g, String(antiCheat.maxWarnings)).replace(/\{rem\}/g, String(rem)))
            : ("تم رصد خروجك من صفحة الامتحان وتسجيلها في تقريرك!<br/><strong>تنبيه هام:</strong> لو تكرر الخروج " +
               (rem === 1 ? "<strong>مرة واحدة أخرى</strong>" : "<strong>" + rem + " مرات أخرى</strong>") +
               " سيتم <strong>إغلاق الامتحان فوراً</strong> وتسليم إجاباتك الحالية.");
          showCheatWarningModal("🚨 تحذير محاولة غش (" + antiCheat.count + " من " + antiCheat.maxWarnings + ")", warnBody, false);
        }
      }
    });

    // رصد تقسيم الشاشة أو الشات العائم (واتساب / ماسنجر) عند فقدان التركيز دون إخفاء التبويب
    window.addEventListener("blur", function () {
      if (!antiCheat.enabled || !isExamActiveNow()) return;
      var blurTime = Date.now();
      setTimeout(function () {
        // إذا كان document.hidden تفعّل فتم احتسابه بالفعل في visibilitychange فلا نكرره
        if (document.hidden || (Date.now() - antiCheat.lastHideTs < 1200)) return;
        if (blurTime - antiCheat.lastBlurTs < 4000) return;
        if (!isExamActiveNow()) return;
        antiCheat.lastBlurTs = blurTime;
        var es = document.getElementById("examScreen");
        if (es) es.classList.add("fz-blur-shield");
        var lockedNow = recordCheatIncident("blur_split", "تقسيم شاشة / نافذة عائمة", true);
        if (lockedNow) {
          if (es) es.classList.remove("fz-blur-shield");
          playWarningBeep();
          showCheatWarningModal("🚫 تم إغلاق الامتحان تلقائياً!", "تم رصد فتح نافذة خارجية أو تقسيم الشاشة وتجاوز الحد المسموح، فتم إنهاء الامتحان تلقائياً.", true);
        }
      }, 380);
    });
    window.addEventListener("focus", function () {
      var es = document.getElementById("examScreen");
      if (es) es.classList.remove("fz-blur-shield");
      if (antiCheat.blurAttempts > 0 && (Date.now() - antiCheat.lastBlurTs < 15000) && isExamActiveNow() && !antiCheat.locked) {
        if (!document.getElementById("fzCheatModal")) {
          playWarningBeep();
          showQuickRedToast("🚨 تم رصد فتح نافذة خارجية / تقسيم شاشة وتسجيلها في تقريرك!");
        }
      }
    });

    // =========================================================================
    // 6) تطبيق تعديلات الأسئلة (حذف / تعديل / إضافة) + الخلط العشوائي
    // =========================================================================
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
          } else if (Array.isArray(ed.options) && ed.options.length >= 2) {
            q.options = ed.options.slice();
            q.correct = Number(ed.correct) || 0;
          }
        }
      }

      addedList.forEach(function (nq) {
        if (!nq || !nq.text || deletedSet[String(nq.id)]) return;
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

      try {
        if (typeof refreshStartMetaDisplay === "function") refreshStartMetaDisplay();
        var mc = document.getElementById("metaCount");
        if (mc && RAW_QUESTIONS.length) mc.textContent = RAW_QUESTIONS.length + " سؤالاً";
      } catch (e) {}
    }

    function applyShuffleOverrides(shuffleQs, shuffleOpts) {
      if (typeof RAW_QUESTIONS === "undefined" || !Array.isArray(RAW_QUESTIONS) || !RAW_QUESTIONS.length) return;
      if (window.__fzShuffleApplied) return;
      window.__fzShuffleApplied = true;

      if (shuffleOpts) {
        RAW_QUESTIONS.forEach(function (q) {
          if (!q || q.type === "essay" || !Array.isArray(q.options) || q.options.length < 2) return;
          var pairs = q.options.map(function (opt, idx) { return { text: opt, isCorrect: idx === Number(q.correct) }; });
          for (var i = pairs.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = pairs[i]; pairs[i] = pairs[j]; pairs[j] = tmp;
          }
          q.options = pairs.map(function (p) { return p.text; });
          var newIdx = pairs.findIndex(function (p) { return p.isCorrect; });
          q.correct = newIdx >= 0 ? newIdx : 0;
        });
      }

      if (shuffleQs) {
        var mcqs = [];
        var essays = [];
        RAW_QUESTIONS.forEach(function (q) {
          if (q && q.type === "essay") essays.push(q);
          else mcqs.push(q);
        });
        for (var a = mcqs.length - 1; a > 0; a--) {
          var b = Math.floor(Math.random() * (a + 1));
          var t = mcqs[a]; mcqs[a] = mcqs[b]; mcqs[b] = t;
        }
        for (var e1 = essays.length - 1; e1 > 0; e1--) {
          var e2 = Math.floor(Math.random() * (e1 + 1));
          var te = essays[e1]; essays[e1] = essays[e2]; essays[e2] = te;
        }
        RAW_QUESTIONS.length = 0;
        mcqs.concat(essays).forEach(function (q) { RAW_QUESTIONS.push(q); });
      }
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
      if (gSel && gSel.options && gSel.options.length > 1 && !gSel.value) {
        for (var i = 0; i < gSel.options.length; i++) {
          if (gSel.options[i].value && gSel.options[i].value !== "__other__") {
            gSel.value = gSel.options[i].value;
            gSel.dispatchEvent(new Event("change", { bubbles: true }));
            break;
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

    function mountTeacherStudentSimMode() {
      if (!isTeacherStudentSim) return;

      // 1) تنظيف الرابط بعد أن يقرأ الامتحان reset=fayroz
      setTimeout(function () {
        try {
          var cleanUrl = new URL(window.location.href);
          cleanUrl.searchParams.delete("reset");
          cleanUrl.searchParams.delete("student_sim");
          cleanUrl.searchParams.delete("sim_try");
          window.history.replaceState({}, document.title, cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
        } catch (e) {}
      }, 500);

      // 2) بناء شريط التحكم العائم للمعلم (لا يظهر أبداً للطلاب الحقيقيين)
      var oldBar = document.getElementById("fzTeacherSimBar");
      if (oldBar && oldBar.parentNode) oldBar.parentNode.removeChild(oldBar);
      var bar = document.createElement("div");
      bar.id = "fzTeacherSimBar";
      bar.className = "fz-sim-bar";
      bar.innerHTML =
        '<div>🧪 <strong>وضع تجربة كطالب حقيقي</strong> <span style="opacity:0.9;font-size:0.74rem;">(يُسجّل فعلياً في اللوحة بكل قواعد الغش والشهادة)</span></div>' +
        '<div class="fz-sim-btns">' +
          '<button type="button" id="fzSimNewCodeBtn" class="fz-sim-btn">🎲 كود تجريبي جديد</button>' +
          '<button type="button" id="fzSimRestartBtn" class="fz-sim-btn accent">🔄 محاولة جديدة كطالب آخر</button>' +
          '<button type="button" id="fzSimHideBtn" class="fz-sim-btn">✕ إخفاء</button>' +
        '</div>';
      document.body.insertBefore(bar, document.body.firstChild);

      document.getElementById("fzSimNewCodeBtn").addEventListener("click", function () {
        var f = fillSimIdentityInForm();
        showQuickRedToast("🎲 تم توليد كود تجريبي جديد: " + f.code + " — (" + f.name + ")");
      });

      document.getElementById("fzSimRestartBtn").addEventListener("click", function () {
        try {
          var nextUrl = new URL(window.location.href);
          nextUrl.searchParams.set("reset", "fayroz");
          nextUrl.searchParams.set("student_sim", "1");
          if (simTokenRaw) nextUrl.searchParams.set("sim_try", simTokenRaw);
          window.location.href = nextUrl.toString();
        } catch (e) {
          window.location.reload();
        }
      });

      document.getElementById("fzSimHideBtn").addEventListener("click", function () {
        bar.style.display = "none";
      });

      // 3) تعبئة تلقائية لبيانات طالب تجريبي جديد فور تحميل الصفحة والمجموعات
      setTimeout(fillSimIdentityInForm, 250);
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

      // 4) وسم التسليم في Firestore بـ isTeacherTest: true عند البدء وعند ظهور شاشة النتيجة
      var sb = document.getElementById("startBtn") || document.querySelector('button[id*="start" i]');
      if (sb) {
        sb.addEventListener("click", function () {
          setTimeout(tagActiveSubmissionAsTeacherTest, 1200);
          setTimeout(tagActiveSubmissionAsTeacherTest, 3000);
        });
      }
      var resScr = document.getElementById("resultScreen");
      if (resScr && typeof MutationObserver !== "undefined") {
        var resObs = new MutationObserver(function () {
          if (!resScr.classList.contains("hidden")) {
            setTimeout(tagActiveSubmissionAsTeacherTest, 800);
            setTimeout(tagActiveSubmissionAsTeacherTest, 2200);
          }
        });
        resObs.observe(resScr, { attributes: true, attributeFilter: ["class"] });
      }
    }

    // =========================================================================
    // 8) مزامنة الإعدادات من Cloud Firestore فور تهيئة الصفحة
    // =========================================================================
    function syncUniversalCloudPatch() {
      try {
        attachDuplicateCodeGuard();
        mountTeacherStudentSimMode();
        if (typeof firebase === "undefined" || !cfg.firebaseConfig || !cfg.firebaseConfig.apiKey) return;
        if (!firebase.apps.length) firebase.initializeApp(cfg.firebaseConfig);
        var fdb = firebase.firestore();

        function loadOfficialGroupsForGrade(targetGid) {
          fdb.collection(cols.settings).doc("groups_v1").get().then(function (doc) {
            if (!doc.exists) return;
            var d = doc.data() || {};
            runtimeState.groupsDoc = d;
            runtimeState.allowManualGroup = (d.allowManualGroup === true);
            if (typeof d.preventDuplicateCode === "boolean") {
              runtimeState.preventDuplicateCode = d.preventDuplicateCode;
            }
            if (d.byGrade && targetGid && Array.isArray(d.byGrade[targetGid]) && d.byGrade[targetGid].length) {
              runtimeState.officialGroups = d.byGrade[targetGid];
              enforceOfficialGroupsOnSelect();
              setTimeout(enforceOfficialGroupsOnSelect, 400);
              setTimeout(enforceOfficialGroupsOnSelect, 1000);
            }
          }).catch(function () {});
        }

        // أ) الإعدادات العامة من branding_v1
        fdb.collection(cols.settings).doc("branding_v1").get().then(function (doc) {
          if (!doc.exists) return;
          var d = doc.data() || {};
          runtimeState.brandingDoc = d;
          if (d.globalAntiCheatEnabled === false) antiCheat.enabled = false;
          if (Number(d.globalAntiCheatMaxWarnings) >= 1) antiCheat.maxWarnings = Number(d.globalAntiCheatMaxWarnings);
          if (d.certFooterNote && !runtimeState.certFooterNote) runtimeState.certFooterNote = String(d.certFooterNote);
          if (d.globalUiOverrides) {
            setTimeout(function () { applyUiOverrides(d.globalUiOverrides); }, 350);
          }
          applyScopedAnnouncement();
          setTimeout(applyScopedAnnouncement, 600);
          setTimeout(applyScopedAnnouncement, 1300);
        }).catch(function () {});

        // ب) إعدادات هذا الامتحان الخاصة (بما في ذلك النسخ الافتراضية عبر ?eid=...)
        if (examId) {
          fdb.collection(cols.catalog).doc(examId).get().then(function (doc) {
            if (!doc.exists) {
              loadOfficialGroupsForGrade(gradeId);
              return;
            }
            var d = doc.data() || {};
            runtimeState.catalogDoc = d;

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

            loadOfficialGroupsForGrade(gradeId);

            if (typeof d.antiCheatEnabled === "boolean") antiCheat.enabled = d.antiCheatEnabled;
            if (Number(d.antiCheatMaxWarnings) >= 1) antiCheat.maxWarnings = Number(d.antiCheatMaxWarnings);
            if (typeof d.antiCheatLockOnCopy === "boolean") antiCheat.lockOnCopy = d.antiCheatLockOnCopy;
            if (typeof d.antiCheatWarningMsg === "string") antiCheat.warningMsg = d.antiCheatWarningMsg;
            if (typeof d.antiCheatLockMsg === "string") antiCheat.lockMsg = d.antiCheatLockMsg;
            if (typeof d.preventDuplicateCode === "boolean") runtimeState.preventDuplicateCode = d.preventDuplicateCode;
            if (d.examAccessPin && String(d.examAccessPin).trim()) enforceExamAccessPin(String(d.examAccessPin).trim());
            if (d.shortCertTitle && String(d.shortCertTitle).trim()) runtimeState.shortCertTitle = String(d.shortCertTitle).trim();
            if (d.certFooterNote && String(d.certFooterNote).trim()) runtimeState.certFooterNote = String(d.certFooterNote).trim();
            if (d.questionOverrides) applyQuestionOverrides(d.questionOverrides);
            if (d.shuffleQuestions === true || d.shuffleOptions === true) applyShuffleOverrides(d.shuffleQuestions === true, d.shuffleOptions === true);
            if (d.uiOverrides) {
              setTimeout(function () { applyUiOverrides(d.uiOverrides); }, 500);
              setTimeout(function () { applyUiOverrides(d.uiOverrides); }, 1100);
            }
            applyScopedAnnouncement();
            setTimeout(applyScopedAnnouncement, 650);
            setTimeout(applyScopedAnnouncement, 1400);
            setTimeout(applyScopedAnnouncement, 2300);
          }).catch(function () {
            loadOfficialGroupsForGrade(gradeId);
          });
        } else {
          loadOfficialGroupsForGrade(gradeId);
        }
      } catch (e) {}
    }

    setTimeout(syncUniversalCloudPatch, 100);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootOnExamPage);
  } else {
    bootOnExamPage();
  }
})();
