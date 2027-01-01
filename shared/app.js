/* JobAlertTyping — premium exam-prep portal. Firebase Authentication is shared with JobAlert App. */
(function () {
  "use strict";
  var JA = window.JA, esc = JA.esc;
  var C = {}, NS = "ja", $app, current = null;

  /* ================= icons ================= */
  var ICONS = {
    yt: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.2 5 2.8-5 2.8z" fill="currentColor"/>',
    gamepad: '<path d="M6.5 8h11a4.5 4.5 0 0 1 4.4 5.5l-.7 3a2.8 2.8 0 0 1-4.7 1.3L14.8 16H9.2l-1.7 1.8a2.8 2.8 0 0 1-4.7-1.3l-.7-3A4.5 4.5 0 0 1 6.5 8Z"/><path d="M7 11v4M5 13h4M16.5 12h.01M19 14h.01"/>',
    wa: '<path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4.1A8 8 0 1 1 20 11.6z"/><path d="M9 8.6c.2 2.9 3 5.6 6 6l1-1.2-1.7-.9-.8.8c-1-.4-2-1.4-2.4-2.4l.8-.8-.9-1.7z"/>',
    phone: '<path d="M5 3.5h3.2l1.6 4.2-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4.2 1.6V17a2 2 0 0 1-2 2A15 15 0 0 1 3 5.5a2 2 0 0 1 2-2z"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
    keyboard: '<rect x="2" y="6" width="20" height="12" rx="2.5"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>',
    brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    book: '<path d="M2 5h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0"/>',
    zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    chart: '<path d="M3 3v18h18M7 15l4-4 3 3 5-6"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    star: '<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5"/>',
    play: '<path d="M7 4v16l13-8z"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    flame: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-6 6-6 9-1-1-2-2-2-4-1 2-1 4-1 7 0 4 3 7 7 7z"/>',
    scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    printer: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'
  };
  function ic(n, cls) { return '<svg class="ic' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || "") + "</svg>"; }

  /* ================= data ================= */
  var LAYOUT = { kruti: "कृतिदेव", inscript: "मंगल", en: "English" };
  var LAYOUT_FULL = { kruti: "हिंदी कृतिदेव (Remington)", inscript: "हिंदी मंगल (Inscript)", en: "English" };
  var LAYOUT_SUB = { kruti: "Remington Gail · Krutidev 010", inscript: "Unicode · Inscript कीबोर्ड", en: "QWERTY · SSC / DEO पैटर्न" };
  var EXAMS = [
    { id: "upsssc", name: "UPSSSC कनिष्ठ सहायक", en: "Junior Assistant", icon: "clip", layouts: ["kruti", "inscript", "en"], min: 5, target: { hi: 25, en: 30 }, about: "UPSSSC कनिष्ठ सहायक की अर्हकारी टंकण परीक्षा के अभ्यास हेतु: हिंदी 25 WPM, English 30 WPM; प्रत्येक भाषा के लिए 5 मिनट।" },
    { id: "ahc-groupc", name: "AHC Junior Assistant / Paid Apprentice", en: "Group C Typing Test", icon: "scale", layouts: ["inscript", "en"], min: 10, target: { hi: 25, en: 30 }, ahc: "groupc", about: "Allahabad High Court Group C: English 300 शब्द / 10 मिनट / 30 WPM और Hindi Mangal Inscript 250 शब्द / 10 मिनट / 25 WPM. प्रत्येक भाषा 25 अंक।" },
    { id: "ahc-steno", name: "AHC Stenographer Grade-III", en: "Stenographer Typing Practice", icon: "keyboard", layouts: ["inscript", "en"], min: 10, target: { hi: 25, en: 30 }, ahc: "steno", about: "Stage-II Part A अनिवार्य typing: English 300 शब्द / 10 मिनट / 30 WPM और Hindi Mangal Inscript 250 शब्द / 10 मिनट / 25 WPM. दोनों भाषाओं में अलग-अलग qualifying practice. Part B shorthand dictation/transcription अलग है।" },
    { id: "ahc-roaro", name: "AHC RO / ARO / Computer Assistant", en: "RO / ARO Computer Test", icon: "file", layouts: ["en"], min: 20, target: { hi: 25, en: 25 }, ahc: "roaro", about: "AHC RO/ARO/Computer Assistant: English computer passage 500 शब्द / 20 मिनट / 25 WPM practice target; 50 अंक, qualifying target 25 अंक।" },
    { id: "ssc-cgl", name: "SSC CGL DEST", en: "English Data Entry Skill Test", icon: "keyboard", layouts: ["en"], min: 15, target: { hi: 0, en: 0 }, about: "SSC CGL DEST: 15 मिनट, लगभग 2,000 key depressions; qualifying test. Category-wise error limits लागू होते हैं।" },
    { id: "chsl-deo", name: "SSC CHSL LDC/JSA Hindi", en: "Hindi Typing Test · Mangal", icon: "keyboard", layouts: ["inscript"], min: 10, target: { hi: 30, en: 0 }, about: "SSC CHSL LDC/JSA Hindi: 10 मिनट, 30 WPM, लगभग 9,000 key depressions/hour; Mangal font only. DEO का अलग Skill Test नीचे है।" },
    { id: "chsl-deo-8000", name: "SSC CHSL DEO · 8,000 KDPH", en: "DEO Skill Test · Part B", icon: "keyboard", layouts: ["en"], min: 15, target: { hi: 0, en: 0 }, about: "DEO Part B: 8,000 key depressions/hour, 15 मिनट, English passage लगभग 2,000–2,200 key depressions." },
    { id: "chsl-deo-15000", name: "SSC CHSL DEO · 15,000 KDPH", en: "DEO Skill Test · Part A", icon: "keyboard", layouts: ["en"], min: 15, target: { hi: 0, en: 0 }, about: "DEO Part A: 15,000 key depressions/hour, 15 मिनट, English passage लगभग 3,700–4,000 key depressions." },
    { id: "chsl-english", name: "SSC CHSL English (LDC/JSA)", en: "English Typing Test", icon: "keyboard", layouts: ["en"], min: 10, target: { hi: 0, en: 35 }, about: "SSC CHSL LDC/JSA English typing: 10 मिनट, 35 WPM (लगभग 10,500 key depressions/hour)." },
    { id: "cpct", name: "CPCT अभ्यास", en: "CPCT Practice", icon: "grid", layouts: ["en", "kruti", "inscript"], min: 15, target: { hi: 20, en: 30 }, about: "CPCT अभ्यास: Computer Proficiency (MCQ) और Typing Test. English 15 मिनट · 30 NWPM (लगभग 450 शब्द का practice passage); Hindi 15 मिनट · 20 NWPM (लगभग 300 शब्द का practice passage). Hindi layouts: Mangal Unicode, Remington Gail और Inscript." },
    { id: "rail-junior-clerk", name: "RRB NTPC · Junior Clerk cum Typist", en: "Junior Clerk cum Typist", icon: "train", layouts: ["en", "kruti", "inscript"], min: 10, target: { hi: 25, en: 30 }, railway: true, about: "CEN 07/2025 CBTST अभ्यास: 10 मिनट, English 30 WPM या Hindi 25 WPM; Kruti Dev और Mangal अलग विकल्प। CEN 07/2026 में CBTST हटाया गया है।" },
    { id: "rail-accounts-clerk", name: "RRB NTPC · Accounts Clerk cum Typist", en: "Accounts Clerk cum Typist", icon: "train", layouts: ["en", "kruti", "inscript"], min: 10, target: { hi: 25, en: 30 }, railway: true, about: "CEN 07/2025 CBTST अभ्यास: 10 मिनट, English 30 WPM या Hindi 25 WPM; Kruti Dev और Mangal अलग विकल्प। CEN 07/2026 में CBTST हटाया गया है।" },
    { id: "rail-senior-clerk", name: "RRB NTPC · Senior Clerk cum Typist", en: "Senior Clerk cum Typist", icon: "train", layouts: ["en", "kruti", "inscript"], min: 10, target: { hi: 25, en: 30 }, railway: true, about: "CEN 06/2025 CBTST अभ्यास: 10 मिनट, English 30 WPM या Hindi 25 WPM; Kruti Dev और Mangal अलग विकल्प। CEN 06/2026 में CBTST हटाया गया है।" },
    { id: "rail-junior-accounts", name: "RRB NTPC · Junior Accounts Assistant cum Typist", en: "Junior Accounts Assistant cum Typist", icon: "train", layouts: ["en", "kruti", "inscript"], min: 10, target: { hi: 25, en: 30 }, railway: true, about: "CEN 06/2025 CBTST अभ्यास: 10 मिनट, English 30 WPM या Hindi 25 WPM; Kruti Dev और Mangal अलग विकल्प। CEN 06/2026 में CBTST हटाया गया है।" },
    { id: "police", hidden: true, name: "UP Police लिपिक / ASI", en: "Police Clerk Typing", icon: "shield", layouts: ["kruti", "en"], min: 10, target: { hi: 25, en: 30 }, about: "पुलिस विभाग की लिपिकीय भर्तियों जैसा टाइपिंग अभ्यास।" },
    { id: "police-asi-clerk", name: "UP Police ASI (लिपिक)", en: "ASI Clerk Typing", icon: "shield", layouts: ["inscript", "en"], min: 15, target: { hi: 25, en: 30 }, policeType: "clerk", about: "2026 भर्ती सूचना के अनुसार हिंदी 25 WPM और English 30 WPM; Inscript Unicode. विस्तृत प्रक्रिया न आने तक पुराने विस्तृत पैटर्न पर 15 मिनट, हिंदी 400 और English 500 शब्द का अभ्यास।" },
    { id: "police-asi-accounts", name: "UP Police ASI (लेखा)", en: "ASI Accounts Typing", icon: "file", layouts: ["inscript"], min: 15, target: { hi: 15, en: 0 }, policeType: "accounts", about: "हिंदी Inscript Unicode में 15 WPM; विस्तृत नई प्रक्रिया जारी न होने के कारण पुराने विस्तृत पैटर्न पर 15 मिनट और 250 शब्द।" },
    { id: "police-si-confidential", name: "UP Police SI (गोपनीय)", en: "SI Confidential Typing", icon: "shield", layouts: ["inscript", "en"], min: 15, target: { hi: 25, en: 30 }, policeType: "confidential", about: "हिंदी 25 WPM, English 30 WPM और अलग हिंदी shorthand dictation 80 WPM; typing अभ्यास में 15 मिनट, हिंदी 400 और English 500 शब्द।" },
    { id: "deo", name: "Data Entry Operator", en: "DEO Speed Test", icon: "chart", layouts: ["en", "inscript"], min: 15, target: { hi: 25, en: 35 }, about: "डेटा एंट्री ऑपरेटर पदों के लिए तेज़ और शुद्ध टाइपिंग।" },
    { id: "endurance", name: "20 मिनट Endurance", en: "Long Passage Test", icon: "clock", layouts: ["kruti", "inscript", "en"], min: 20, target: { hi: 30, en: 35 }, about: "लंबा टेस्ट, बड़ा पैसेज। तेज़ टाइपिस्ट भी 20 मिनट में पूरा पैसेज नहीं कर पाता।" },
    { id: "practice", hidden: true, name: "फ्री प्रैक्टिस", en: "Free Practice", icon: "zap", layouts: ["kruti", "inscript", "en"], min: 10, target: { hi: 25, en: 30 }, about: "अपनी पसंद के समय वाला अभ्यास।" },
    { id: "paid-c1", hidden: true, name: "Paid Course · Typing Master", en: "Course-only", icon: "lock", layouts: ["en", "inscript"], min: 10, target: { hi: 25, en: 30 } },
    { id: "paid-c2", hidden: true, name: "Paid Course · Court Clerk", en: "Course-only", icon: "lock", layouts: ["en", "inscript"], min: 10, target: { hi: 25, en: 30 } },
    { id: "paid-c3", hidden: true, name: "Paid Course · Mock Series", en: "Course-only", icon: "lock", layouts: ["en", "inscript"], min: 10, target: { hi: 25, en: 30 } },
    { id: "paid-c4", hidden: true, name: "Paid Course · Complete Combo", en: "Course-only", icon: "lock", layouts: ["en", "inscript"], min: 10, target: { hi: 25, en: 30 } }
  ];
  var FAQ = [
    ["क्या टाइपिंग टेस्ट मोबाइल पर चलेगा?", "हाँ, पूरी साइट मोबाइल पर खुलती है। English टेस्ट और मॉक टेस्ट मोबाइल पर दिए जा सकते हैं। हिंदी कृतिदेव और मंगल का असली अभ्यास कंप्यूटर कीबोर्ड पर बेहतर रहता है।"],
    ["कृतिदेव मोड कैसे काम करता है?", "सामान्य English कीबोर्ड पर Remington (कृतिदेव) लेआउट से टाइप करें। स्क्रीन पर अपने आप यूनिकोड हिंदी बनती है, कोई फ़ॉन्ट इंस्टॉल नहीं करना पड़ता।"],
    ["मंगल (Inscript) के लिए हिंदी कीबोर्ड चाहिए?", "नहीं। Inscript लेआउट साइट में पहले से है। आपके कंप्यूटर में हिंदी कीबोर्ड चालू है तो वह भी चलेगा।"],
    ["Gross और Net speed कैसे निकलती है?", "5 keystroke = 1 शब्द। Gross speed = (कुल keystroke ÷ 5) ÷ मिनट। Net speed = Gross − (गलतियाँ ÷ मिनट)।"],
    ["पूरी और आधी गलती में क्या फ़र्क है?", "गलत शब्द, छूटा शब्द या अतिरिक्त शब्द पूरी गलती है। विराम चिह्न या capital letter की गलती आधी गलती है।"],
    ["All India Rank कैसे बनती है?", "टाइपिंग टेस्ट की रैंक Firestore में उपलब्ध वास्तविक छात्रों के best net speed की तुलना से live calculate होती है।"],
    ["मॉक टेस्ट में नेगेटिव मार्किंग है?", "हर मॉक के निर्देश में सही और गलत उत्तर के अंक दिए गए हैं।"],
    ["क्या Backspace बंद किया जा सकता है?", "हाँ। हर टेस्ट से पहले Backspace चालू या बंद करने का विकल्प है, क्योंकि कुछ परीक्षाओं में यह बंद रहता है।"]
  ];
  var BASE_NOTICES = [
    { d: "2026-12-22", t: "नया डिज़ाइन: टाइपिंग ज़ोन, मॉक टेस्ट, All India Rank और स्टूडेंट डैशबोर्ड एक ही जगह।", tag: "नया" },
    { d: "2026-12-22", t: "4 मॉक टेस्ट जोड़े गए: सामान्य ज्ञान, कंप्यूटर, हिंदी व्याकरण, English + Reasoning।", tag: "मॉक" },
    { d: "2026-12-21", t: "20 मिनट Endurance टेस्ट, बड़े पैसेज के साथ।", tag: "टाइपिंग" },
    { d: "2026-12-20", t: "कृतिदेव, मंगल और English के लिए कीबोर्ड पाठ (टाइपिंग सीखें)।", tag: "सीखें" },
    { d: "2026-12-19", t: "Daily Live Typing: हर दिन एक नया पैसेज, सबके लिए एक ही टेस्ट।", tag: "Live" }
  ];
  var JOBS = [
    { id: "j1", t: "कनिष्ठ सहायक (टाइपिंग वाली भर्ती)", org: "राज्य अधीनस्थ सेवा चयन आयोग", cat: "राज्य", q: "12वीं + हिंदी टाइपिंग", st: "आवेदन जारी", exam: "upsssc" },
    { id: "j2", t: "AHC Junior Assistant / RO-ARO", org: "Allahabad High Court", cat: "कोर्ट", q: "पोस्ट-वार टाइपिंग टेस्ट", st: "अभ्यास उपलब्ध", exam: "ahc-groupc" },
    { id: "j3", t: "Data Entry Operator", org: "केंद्रीय विभाग", cat: "केंद्र", q: "12वीं + DEO स्पीड टेस्ट", st: "आवेदन जारी", exam: "deo" },
    { id: "j4", t: "पुलिस लिपिक / ASI (लिपिक)", org: "पुलिस भर्ती बोर्ड", cat: "पुलिस", q: "12वीं + टाइपिंग टेस्ट", st: "एडमिट कार्ड", exam: "police" },
    { id: "j5", t: "LDC / JSA स्किल टेस्ट", org: "कर्मचारी चयन आयोग", cat: "केंद्र", q: "12वीं + DEST", st: "रिज़ल्ट", exam: "ssc" },
    { id: "j6", t: "कंप्यूटर ऑपरेटर", org: "राज्य विभाग", cat: "राज्य", q: "CPCT / कंप्यूटर ज्ञान", st: "जल्द आएगी", exam: "cpct" },
    { id: "rrb-group-d-cen-10-2026", t: "RRB Group D Recruitment 2026-27 (CEN 10/2026)", org: "Railway Recruitment Boards (RRBs)", cat: "केंद्र", q: "योग्यता, आयु सीमा और अन्य शर्तें विस्तृत CEN में जारी होंगी", st: "जल्द आएगी", dates: "आवेदन शुरू: 05 जनवरी 2027 (Tentative) · अंतिम तिथि: 03 फरवरी 2027 (Tentative)", exam: "Railway", applyUrl: "https://www.sarkariresult.com/2027/rrb-group-d-cen-10-2026/", vacancies: "लगभग 35,600 Level-1 पद", pay: "प्रारंभिक मूल वेतन ₹18,000", noticeType: "Indicative Notice", details:[{title:"महत्वपूर्ण तिथियां",content:"आवेदन शुरू: 05 जनवरी 2027 (Tentative)\nअंतिम तिथि: 03 फरवरी 2027 (Tentative)\nतिथियां आधिकारिक RRB CEN जारी होने पर ही अंतिम मानी जाएंगी।"},{title:"आवेदन शुल्क",content:"आवेदन शुल्क की आधिकारिक पुष्टि विस्तृत CEN अधिसूचना से करें।"},{title:"आयु सीमा",content:"आयु सीमा और छूट की गणना की तारीख विस्तृत आधिकारिक अधिसूचना में दी जाएगी।"},{title:"कुल पद एवं वेतन",content:"संकेतात्मक जानकारी के अनुसार लगभग 35,600 Level-1 पद; प्रारंभिक मूल वेतन ₹18,000 बताया गया है। अंतिम पद संख्या CEN में देखें।"},{title:"शैक्षणिक योग्यता",content:"शैक्षणिक योग्यता, ITI / NCVT की शर्तें और पदवार पात्रता आधिकारिक CEN से सत्यापित करें।"},{title:"चयन प्रक्रिया",content:"चयन के चरण, CBT, शारीरिक दक्षता परीक्षा और दस्तावेज सत्यापन संबंधी नियम आधिकारिक अधिसूचना के अनुसार होंगे।"},{title:"परीक्षा पैटर्न",content:"प्रश्नों की संख्या, अवधि, विषयवार अंक और नकारात्मक अंकन की पुष्टि आधिकारिक CEN से करें।"},{title:"सिलेबस",content:"विषयवार आधिकारिक सिलेबस CEN / RRB वेबसाइट पर जारी होने के बाद अपडेट किया जाएगा।"},{title:"आवेदन कैसे करें",content:"आधिकारिक RRB भर्ती पोर्टल पर जाकर CEN 10/2026 चुनें, निर्देश पढ़ें और आवेदन प्रक्रिया पूरी करें।"},{title:"महत्वपूर्ण लिंक",content:"आधिकारिक RRB वेबसाइट और विस्तृत CEN अधिसूचना उपलब्ध होने पर यहीं जोड़ी जाएगी।"}] }
  ];
  var COURSES = [
    { id: "c1", t: "टाइपिंग मास्टर कोर्स", sub: "कृतिदेव + मंगल + English", price: 199, mrp: 499, icon: "keyboard", hot: true, f: ["सभी परीक्षाओं के टाइपिंग टेस्ट", "हर हफ़्ते नए लंबे पैसेज", "गलतियों का पूरा विश्लेषण और PDF", "All India Rank और Leaderboard"] },
    { id: "c2", t: "कोर्ट क्लर्क टाइपिंग पैक", sub: "High Court / Civil Court", price: 149, mrp: 349, icon: "scale", f: ["न्यायालय विषयों पर पैसेज", "10 और 20 मिनट के टेस्ट", "हिंदी और English दोनों", "डेली लाइव टेस्ट"] },
    { id: "c3", t: "मॉक टेस्ट सीरीज़", sub: "GK, कंप्यूटर, हिंदी, Reasoning", price: 99, mrp: 299, icon: "clip", f: ["परीक्षा जैसा मॉक इंटरफ़ेस", "हर मॉक पर All India Rank", "प्रश्न-वार समीक्षा", "नेगेटिव मार्किंग के साथ स्कोर"] },
    { id: "c4", t: "कम्प्लीट कॉम्बो", sub: "टाइपिंग + मॉक + जॉब अलर्ट", price: 299, mrp: 799, icon: "award", f: ["ऊपर के तीनों पैक", "प्राथमिकता से नए टेस्ट", "Telegram पर स्पेशल अपडेट", "प्रगति रिपोर्ट"] }
  ];
  var LESSONS = {
    en: [
      ["Home row", "asdf jkl; asdf jkl; ask lad sad fall jak dad lass flask salad alas glad flag gall hall shall dash"],
      ["Top row", "qwer uiop type quiet tower power route outer pity your ripe write equip quote upper rope wipe"],
      ["Bottom row", "zxcv bnm, zinc calm cabin mix van ban numb comb brave climb vex oxen zone bronze maxim"],
      ["Capital letters", "India Delhi Lucknow Banda Kanpur Agra Prayagraj Varanasi Court Office Notice Order Judge Clerk"],
      ["Common words", "the and of to in is for with that on by this be are from at as it an or which was has have"],
      ["Short sentences", "The office opens at ten. Please submit the form today. The court will hear the matter tomorrow."]
    ],
    kruti: [
      ["होम रो (a s d f g h j k l ;)", "dk lk jk gk ;k dh lh jh gh ds ls js gs fd fl fj fg dkj lkj gkj ;kj dky jkx"],
      ["ऊपर की लाइन", "uke dke tu tye eu ou rw eq iku ikuh rkj ue ;g og ij rqe tc vc ;s os"],
      ["नीचे की लाइन", "cl ny xksn mu vxj cgu cku nku xk; ck/k nl ckr ny mij vc rc ;gka ogka"],
      ["Shift अक्षर", "Hkkjr Hkh Hkk\"kk Fkk Fkh 'kgj 'kke Mkd Mky {ks= Jfed Kku [ksr [kkuk ?kj ?kVuk"],
      ["आम शब्द", "dk dh ds esa gS vkSj ls dks Hkh ;g og ij rFkk fd tks dqN vius mlds ljdkj jkT;"],
      ["छोटे वाक्य", "Hkkjr ,d d`f\"k iz/kku ns'k gSA xkao esa fdlku [ksrh djrs gSaA dk;kZy; nl cts [kqyrk gSA"]
    ],
    inscript: [
      ["होम रो (a s d f g h j k l ;)", "kf jf lf hf kg ka ks ja ls hs kdl jl lj kj hj ;s ;a ka ks lf"],
      ["ऊपर की लाइन", "ke je le he kr jr lr ue Ye pe oe ie ye ke ke lu ju ku kr"],
      ["नीचे की लाइन", "ce ve be ne me ,e cs vs bs ns ms /e cx vx bx nx mx /x ca va"],
      ["Shift अक्षर", "Yejl Ye Ka Ke La Ma Kle Ul Pe Ie Oe Ae Se Ee Fe Ge He Ie"],
      ["आम शब्द", "ke kr ks csx uw Qj ms ka Yr /u bu hj lLe ke kr ks csx uw"],
      ["छोटे वाक्य", "Yejl kr Eldce iexbax csx ymlr uw> /u mur uw> bu Yr i/e>"]
    ]
  };

  /* ================= storage ================= */
  function get(k, d) { try { var v = localStorage.getItem(NS + "_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(NS + "_" + k, JSON.stringify(v)); } catch (e) {} }
  var ADMIN_ROLE = null, ADMIN_CHECK_UID = "";
  function user() { var fb = window.JA_AUTH && window.JA_AUTH.currentUser, ss = get("session", null); return fb ? { id: fb.uid, name: fb.displayName || (ss && ss.id === fb.uid && ss.name) || "Student", login: fb.email || "", admin: !!(ADMIN_ROLE && ADMIN_ROLE.role), role: ADMIN_ROLE && ADMIN_ROLE.role || "", permissions: ADMIN_ROLE && Array.isArray(ADMIN_ROLE.permissions) ? ADMIN_ROLE.permissions : [], email: fb.email || "" } : ss; }
  var ADMIN_PERMISSIONS=[["content","Typing Content, Job Alerts & Notices"],["mocksite","Mock Website"],["students","Students"],["results","Results / Leaderboards"],["messages","Contact Messages"],["enrollments","Course Requests & Approvals"]];
  function hasAdminPermission(u,p){return !!u&&(u.role==="owner"||(u.role==="admin"&&Array.isArray(u.permissions)&&u.permissions.indexOf(p)>=0));}
  function checkAdminRole(fb) { var db=liveDb(); if(!fb||!db){ADMIN_ROLE=null;return Promise.resolve(null);} ADMIN_CHECK_UID=fb.uid; ADMIN_ROLE=null; var ref=db.collection("typing_site_admins").doc(fb.uid); return ref.get().then(function(doc){if(doc.exists){ADMIN_ROLE=doc.data()||{};return ADMIN_ROLE;}if(String(fb.email||"").toLowerCase()==="tripathilalla24@gmail.com"){var owner={role:"owner",email:fb.email||"",name:fb.displayName||"Owner",createdAt:new Date().toISOString(),createdBy:"bootstrap"};return ref.set(owner).then(function(){ADMIN_ROLE=owner;return owner;});}return null;}).catch(function(err){console.error("Admin role check:",err);ADMIN_ROLE=null;return null;});}
  function uid() { return Math.random().toString(36).slice(2, 9); }
  async function sha(s) {
    if (window.crypto && crypto.subtle) {
      var b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
      return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, "0"); }).join("");
    }
    return s.split("").reverse().join("");
  }
  var DEFAULT_PUBLIC_NOTICES = [
    {id:"swsm-up-2026",title:"SWSM UP Recruitment 2026 – 22 पद",t:"State Water and Sanitation Mission, UP में 22 पद। अंतिम तिथि 15 जनवरी 2027; deputation आधारित भर्ती है, पात्रता आधिकारिक नोटिस में जाँचें।",category:"Latest Vacancy",d:"2026-12-28",url:"https://officialsarkariresult.com/post/swsm-up-recruitment-2026-apply-online-for-22-assistant-accountant-accountant-and-474cb0",status:"published"},
    {id:"up-police-si-2026",title:"UP Police SI / ASI Recruitment 2026-27",t:"UP Police SI एवं संबंधित पदों की भर्ती। अंतिम तिथि 04 जनवरी 2027 बताई गई है; UPPRPB की आधिकारिक सूचना जाँचें।",category:"Latest Vacancy",d:"2026-12-05",url:"https://uppbpb.gov.in/",status:"published"},
    {id:"up-police-constable-2026",title:"UP Police Constable Recruitment 2026-27 – 2,954 पद",t:"Constable Civil Police और SSF के 2,954 पद। अंतिम तिथि 10 जनवरी 2027 बताई गई है।",category:"Latest Vacancy",d:"2026-12-11",url:"https://uppbpb.gov.in/",status:"published"},
    {id:"india-exim-mt-2026",title:"India Exim Bank MT & Manager Recruitment 2026 – 120 पद",t:"Management Trainee एवं Manager के 120 पद। अंतिम तिथि 11 जनवरी 2027 बताई गई है।",category:"Latest Vacancy",d:"2026-12-12",url:"https://www.eximbankindia.in/",status:"published"},
    {id:"esic-imo-2026",title:"ESIC Insurance Medical Officer Grade-II – 871 पद",t:"ESIC IMO Grade-II के 871 पद। अंतिम तिथि 01 फरवरी 2027 बताई गई है।",category:"Latest Vacancy",d:"2026-12-03",url:"https://www.esic.gov.in/",status:"published"},
    {id:"bpsc-aedo-2026",title:"BPSC AEDO Recruitment 2026",t:"Assistant Education Development Officer भर्ती। आवेदन की स्थिति BPSC पोर्टल पर जाँचें।",category:"Latest Vacancy",d:"2026-12-29",url:"https://www.bpsc.bihar.gov.in/",status:"published"},
    {id:"upessc-principal-admit-2027",title:"UPESSC Principal / Headmaster Exam – Admit Card",t:"परीक्षा 07 जनवरी 2027 प्रस्तावित है। एडमिट कार्ड की स्थिति आधिकारिक पोर्टल पर जाँचें।",category:"Admit Card",d:"2026-12-28",url:"https://upessc.up.gov.in/",status:"published"},
    {id:"up-board-preboard-2027",title:"UP Board Class 10 & 12 Pre-Board Exam 2027",t:"UPMSP Pre-Board परीक्षाएँ 02 से 16 जनवरी 2027 प्रस्तावित। समय-सारणी विद्यालय/UPMSP से पुष्ट करें।",category:"Admit Card",d:"2026-12-14",url:"https://upmsp.edu.in/",status:"published"},
    {id:"upcisb-final-result-2026",title:"UPCISB UP Cooperative Bank Various Posts Final Result 2026",t:"उत्तर प्रदेश सहकारी बैंक की विभिन्न पदों की Final Result सूचना।",category:"Results",d:"2026-12-29",url:"https://www.upcisb.org/",status:"published"},
    {id:"upsssc-sports-result-2026",title:"UPSSSC Sports Directorate Eligibility Result 2026 – 108 पद",t:"UPSSSC Sports Directorate भर्ती की Eligibility Result / shortlist सूचना।",category:"Results",d:"2026-12-24",url:"https://upsssc.gov.in/",status:"published"},
    {id:"uptet-revised-result-2026",title:"UPTET Revised Result 2026",t:"UP Education Service Selection Commission द्वारा Revised Result सूचना।",category:"Results",d:"2026-12-14",url:"https://upessc.up.gov.in/",status:"published"},
    {id:"upsmfac-anm-gnm-result-2026",title:"UPSMFAC ANM / GNM Result 2026",t:"UP State Medical Faculty ANM एवं GNM परीक्षा का परिणाम और मार्कशीट।",category:"Results",d:"2026-12-09",url:"https://www.upsmfac.org/",status:"published"},
    {id:"upcisb-mains-result-2026",title:"UPCISB Cooperative Bank Mains Result 2026 – 653 पद",t:"UP Cooperative Bank Mains Result और Merit List।",category:"Results",d:"2026-12-03",url:"https://www.upcisb.org/",status:"published"},
    {id:"allahabad-hjs-result-2026",title:"Allahabad High Court UP HJS Result 2026",t:"Allahabad High Court Higher Judicial Service Result सूचना।",category:"Results",d:"2026-11-25",url:"https://www.allahabadhighcourt.in/",status:"published"},
    {id:"upsssc-vet-elig-result-2026",title:"UPSSSC Veterinary Pharmacist Eligibility Result 2026",t:"Veterinary Pharmacist भर्ती की eligibility shortlist सूचना।",category:"Results",d:"2026-11-23",url:"https://upsssc.gov.in/",status:"published"},
    {id:"upsssc-computer-elig-result-2026",title:"UPSSSC Computer Operator Eligibility Result 2026",t:"Computer Operator भर्ती की mains shortlist और cutoff सूचना।",category:"Results",d:"2026-11-23",url:"https://upsssc.gov.in/",status:"published"},
    {id:"up-psc-lt-result-2026",title:"UPPSC LT Grade Assistant Teacher Mains Result 2026 – 7,466 पद",t:"UPPSC LT Grade Assistant Teacher Mains Result सूचना।",category:"Results",d:"2026-11-19",url:"https://uppsc.up.nic.in/",status:"published"},
    {id:"upsssc-auditor-result-2026",title:"UPSSSC Auditor & Assistant Accountant Eligibility Result 2026",t:"Auditor और Assistant Accountant भर्ती की eligibility shortlist।",category:"Results",d:"2026-11-19",url:"https://upsssc.gov.in/",status:"published"},
    {id:"up-police-si-final-2026",title:"UP Police SI Final Selection List 2026",t:"UP Police SI भर्ती की Final Selection List सूचना।",category:"Results",d:"2026-11-14",url:"https://uppbpb.gov.in/",status:"published"},
    {id:"rrb-je-result-2026",title:"RRB JE CBT-I Result 2026 – CEN 04/2026",t:"Railway Recruitment Boards द्वारा JE CBT-I result और cutoff सूचना।",category:"Results",d:"2026-12-21",url:"https://www.rrbcdg.gov.in/",status:"published"},
    {id:"upsssc-vet-answer-2026",title:"UPSSSC Veterinary Pharmacist Answer Key 2026",t:"Veterinary Pharmacist Mains परीक्षा की Answer Key सूचना।",category:"Answer Key",d:"2026-12-24",url:"https://upsssc.gov.in/",status:"published"},
    {id:"up-primary-answer-2026",title:"UPESSC Primary Teacher Answer Key 2026 – 12,405 पद",t:"Primary Teacher परीक्षा की provisional answer key और response sheet।",category:"Answer Key",d:"2026-12-04",url:"https://upessc.up.gov.in/",status:"published"},
    {id:"up-police-si-syllabus-2026",title:"UP Police SI Exam Syllabus 2026",t:"UP Police SI परीक्षा का syllabus और exam pattern।",category:"Syllabus",d:"2026-12-05",url:"https://uppbpb.gov.in/",status:"published"},
    {id:"upsssc-je-syllabus-2026",title:"UPSSSC JE Syllabus 2026 – 1,156 पद",t:"UPSSSC Junior Engineer का विषयवार syllabus और exam pattern।",category:"Syllabus",d:"2026-11-25",url:"https://upsssc.gov.in/",status:"published"},
    {id:"upsssc-cane-syllabus-2026",title:"UPSSSC Cane Supervisor Syllabus 2026",t:"Cane Supervisor परीक्षा का syllabus और marking scheme।",category:"Syllabus",d:"2026-11-25",url:"https://upsssc.gov.in/",status:"published"},
    {id:"uppsc-pcsj-syllabus-2026",title:"UPPSC Civil Judge PCS-J Syllabus 2026",t:"UP Judiciary PCS-J Prelims और Mains exam pattern एवं syllabus।",category:"Syllabus",d:"2026-11-20",url:"https://uppsc.up.nic.in/",status:"published"},
    {id:"up-jeecup-admission-2027",title:"UP Polytechnic JEECUP 2027 Online Form",t:"UP Polytechnic प्रवेश 2027 के लिए आवेदन सूचना।",category:"Admission",d:"2026-12-14",url:"https://jeecup.admissions.nic.in/",status:"published"},
    {id:"atal-awasiya-admission-2027",title:"UP Atal Awasiya Vidyalaya Admission 2027-28",t:"Atal Awasiya Vidyalaya में 2027-28 प्रवेश सूचना एवं आवेदन फॉर्म।",category:"Admission",d:"2026-11-20",url:"https://upbocw.in/",status:"published"},
    {id:"income-caste-domicile-up",title:"UP Income / Caste / Domicile Certificate",t:"उत्तर प्रदेश eDistrict पोर्टल से आय, जाति और निवास प्रमाणपत्र संबंधी ऑनलाइन सेवाएँ।",category:"Certificate Download",d:"2026-12-29",url:"https://edistrict.up.gov.in/",status:"published"},
    {id:"up-scholarship-2025-26",title:"UP Scholarship 2025-26 – Pre & Post Matric",t:"छात्रवृत्ति आवेदन, स्थिति और दस्तावेज़ संबंधी जानकारी आधिकारिक पोर्टल पर देखें।",category:"Certificate Download",d:"2026-12-29",url:"https://scholarship.up.gov.in/",status:"published"},
    {id:"nielit-ccc-certificate",title:"NIELIT CCC – Exam / Certificate Services",t:"CCC परीक्षा फॉर्म, परिणाम और प्रमाणपत्र संबंधी सेवाएँ।",category:"Certificate Download",d:"2026-12-29",url:"https://student.nielit.gov.in/",status:"published"}
  ];
  var CLOUD_ADMIN_CONTENT = {passages:[],mocks:[],mockExtra:{},jobs:[],deletedJobIds:[],notices:[],deletedNoticeIds:[]}, CLOUD_ADMIN_READY=false;
  function mergeAdminRows(a,b){var out=[],seen={};(a||[]).concat(b||[]).forEach(function(x){if(!x||!x.id||seen[x.id])return;seen[x.id]=1;out.push(x);});return out;}
  function adminContentPayload(){return {passages:mergeAdminRows(CLOUD_ADMIN_CONTENT.passages,get("passages",[])),mocks:mergeAdminRows(CLOUD_ADMIN_CONTENT.mocks,get("mocks",[])),mockExtra:Object.assign({},CLOUD_ADMIN_CONTENT.mockExtra||{},get("mockExtra",{})),jobs:mergeAdminRows(CLOUD_ADMIN_CONTENT.jobs,get("jobs",[])).filter(function(j){return (CLOUD_ADMIN_CONTENT.deletedJobIds||[]).indexOf(j.id)<0;}),deletedJobIds:CLOUD_ADMIN_CONTENT.deletedJobIds||[],notices:mergeAdminRows(mergeAdminRows(DEFAULT_PUBLIC_NOTICES,CLOUD_ADMIN_CONTENT.notices||[]),get("notices",[])).filter(function(n){return (CLOUD_ADMIN_CONTENT.deletedNoticeIds||[]).indexOf(n.id)<0;}),deletedNoticeIds:CLOUD_ADMIN_CONTENT.deletedNoticeIds||[],updatedAt:new Date().toISOString()};}
  function saveAdminContent(){var db=liveDb(),fb=window.JA_AUTH&&window.JA_AUTH.currentUser;if(!db||!fb||!ADMIN_ROLE||!ADMIN_ROLE.role||!hasAdminPermission(user(),"content"))return Promise.resolve(false);var data=adminContentPayload();return db.collection("typing_site_content").doc("public").set(data).then(function(){CLOUD_ADMIN_CONTENT=data;CLOUD_ADMIN_READY=true;return true;}).catch(function(err){console.error("Admin content save failed",err);toast("Cloud में सेव नहीं हुआ: Firestore Rules जाँचें");return false;});}
  function watchAdminContent(){var db=liveDb();if(!db)return function(){};return db.collection("typing_site_content").doc("public").onSnapshot(function(doc){if(doc.exists){var d=doc.data()||{};CLOUD_ADMIN_CONTENT={passages:Array.isArray(d.passages)?d.passages:[],mocks:Array.isArray(d.mocks)?d.mocks:[],mockExtra:d.mockExtra||{},jobs:Array.isArray(d.jobs)?d.jobs:[],deletedJobIds:Array.isArray(d.deletedJobIds)?d.deletedJobIds:[],notices:Array.isArray(d.notices)?d.notices:[],deletedNoticeIds:Array.isArray(d.deletedNoticeIds)?d.deletedNoticeIds:[]};CLOUD_ADMIN_READY=true;if(document.body.getAttribute("data-page")!=="admin")route();else if(["passages","mocks","jobs","notices"].indexOf((location.hash.split("/")[2]||"dash"))>=0)route();}else{CLOUD_ADMIN_READY=true;}},function(err){console.error("Admin content read failed",err);});}
  function passages() {var all=(window.JA_PASSAGES||[]).concat(get("passages",[]),CLOUD_ADMIN_CONTENT.passages||[]),seen={};return all.filter(function(p){if(seen[p.id])return false;seen[p.id]=1;return true;});}
  function passage(id) { return passages().filter(function (p) { return p.id === id; })[0]; }
  function langOf(layout) { return layout === "en" ? "en" : "hi"; }
  var SSC_EN_PASSAGES = ["en-1","ahc-en","en-3","en-4","ssc-en-5"];
  var SSC_CHSL_EN_PASSAGES = ["chsl-en-1","en-1","ahc-en","en-3","en-4"];
  var SSC_HI_PASSAGES = ["hi-1","ahc-hi","hi-3","hi-4","hi-5"];
  var SSC_DEO_PASSAGES = ["deo-en-1","deo-en-2","deo-en-3","deo-en-4","deo-en-5"];
  function passageDifficulty(p){
    if(p&&["easy","moderate","tough"].indexOf(p.difficulty)>=0)return p.difficulty;
    var text=String(p&&p.text||""),words=text.match(/[\\p{L}\\p{N}]+/gu)||[],sentences=text.split(/[.!?।]+/).filter(function(x){return x.trim();});
    if(!words.length)return "moderate";
    var avg=words.reduce(function(n,w){return n+w.length;},0)/words.length,long=words.filter(function(w){return w.length>=9;}).length/words.length,avgSentence=words.length/Math.max(1,sentences.length),score=(avg-4.4)*1.4+long*18+(avgSentence-12)*.055+(words.length>700?0.35:0);
    return score<1.1?"easy":score<2.8?"moderate":"tough";
  }
  function tests() {
    var out = [];
    EXAMS.forEach(function (ex) {
      var n = 0;
      ex.layouts.forEach(function (lay) {
        passages().forEach(function (p) {
          if (p.lang !== langOf(lay)) return;
          if (Array.isArray(p.layouts) && p.layouts.indexOf(lay) < 0) return;
          var policeHindi = ["hi-1","ahc-hi","hi-3","hi-4","hi-5"];
          var policeEnglish = ["en-1","ahc-en","en-3","en-4","ssc-en-5"];
          var policeAccountsHindi = policeHindi.concat(["police-hi-6","police-hi-7","police-hi-8","police-hi-9","police-hi-10"]);
          var selectedForExam = !p.exams || !p.exams.length || p.exams.indexOf(ex.id) >= 0;
          if (!selectedForExam) return;
          if (ex.railway && !p.custom) { var railwayAllowed = p.lang === "en" ? ["rail-en-1","rail-en-2","rail-en-3","rail-en-4","rail-en-5"] : ["rail-hi-1","rail-hi-2","rail-hi-3","rail-hi-4","rail-hi-5"]; if (railwayAllowed.indexOf(p.id) < 0) return; }
          if (ex.id.indexOf("police-") === 0 && !p.custom) {
            var policeAllowed = lay === "en" ? policeEnglish : (ex.id === "police-asi-accounts" ? policeAccountsHindi : policeHindi);
            if (policeAllowed.indexOf(p.id) < 0) return;
          }
          var isDeo = ex.id === "chsl-deo-8000" || ex.id === "chsl-deo-15000";
          var isSSC = ["ssc-cgl","chsl-deo","chsl-english","chsl-deo-8000","chsl-deo-15000"].indexOf(ex.id) >= 0;
          if (isSSC && !p.custom) {
            var allowed = lay === "en" ? (isDeo ? SSC_DEO_PASSAGES : (ex.id === "chsl-english" ? SSC_CHSL_EN_PASSAGES : SSC_EN_PASSAGES)) : SSC_HI_PASSAGES;
            if (allowed.indexOf(p.id) < 0) return;
          }
          n++;
          var wordLimit = ex.railway ? (lay === "en" ? 300 : 250) : ex.id === "police-asi-accounts" ? 250 : (ex.id === "police-asi-clerk" || ex.id === "police-si-confidential") ? (lay === "en" ? 500 : 400) : ex.id === "chsl-english" ? 350 : ex.id === "chsl-deo" ? 300 : ex.ahc === "roaro" ? 500 : ex.ahc ? (lay === "en" ? 300 : 250) : ex.id === "upsssc" ? (lay === "en" ? 300 : 250) : ex.id === "cpct" ? (lay === "en" ? 450 : 300) : 0;
          var charLimit = ex.id === "ssc-cgl" ? 2000 : ex.id === "chsl-deo-8000" ? 2200 : ex.id === "chsl-deo-15000" ? 4000 : 0;
          var sscKeyTarget = ex.id === "ssc-cgl" ? 2000 : ex.id === "chsl-english" ? 1750 : ex.id === "chsl-deo" ? 1500 : ex.id === "chsl-deo-8000" ? 2000 : ex.id === "chsl-deo-15000" ? 3700 : 0;
          var passageWords = p.text.trim().split(/\s+/);
          var sharedShortPractice = /^all-(?:en-|hi-)/.test(p.id);
          if (sharedShortPractice && (wordLimit || charLimit)) { n--; return; }
          out.push({ id: ex.id + "~" + p.id + "~" + lay, exam: ex.id, pid: p.id, layout: lay, min: ex.min, title: "Passage " + n + ": " + p.title, words: wordLimit ? Math.min(wordLimit, passageWords.length) : (charLimit ? p.text.trim().slice(0,charLimit).replace(/\s+\S*$/,"").trim().split(/\s+/).filter(Boolean).length : passageWords.length), wordLimit: wordLimit, charLimit: charLimit, sscKeyTarget: sscKeyTarget, difficulty: passageDifficulty(p), custom: !!p.custom, rules: p.rules || null, hidden: !!ex.hidden });
        });
      });
    });
    return out;
  }
  function visibleTests() { return tests().filter(function (t) { return !t.hidden; }); }
  function test(id) { return tests().filter(function (t) { return t.id === id; })[0]; }
  function exam(id) { return EXAMS.filter(function (e) { return e.id === id; })[0]; }
  function shownExams() { return EXAMS.filter(function (e) { return !e.hidden; }); }
  /* Recruitment detail accordion: Sarkari Result-style expandable information */
  var JOB_INFO_STYLES = '<style>.ja-more-info{margin-top:24px}.ja-more-info h2{font-size:23px;margin:0 0 12px;color:var(--ink)}.ja-info-accordion{display:grid;gap:9px}.ja-info-item{border:1px solid var(--line);border-radius:12px;background:var(--surface);overflow:hidden}.ja-info-item summary{cursor:pointer;list-style:none;padding:14px 16px;font-weight:800;color:var(--ink);background:var(--surface2);display:flex;align-items:center;justify-content:space-between;gap:12px}.ja-info-item summary::-webkit-details-marker{display:none}.ja-info-item summary:after{content:"+";font-size:22px;color:var(--blue)}.ja-info-item[open] summary:after{content:"−"}.ja-info-body{padding:14px 16px;line-height:1.75;white-space:normal;color:var(--text);border-top:1px solid var(--line)}</style>';
  function notices() { var deleted=CLOUD_ADMIN_CONTENT.deletedNoticeIds||[]; return mergeAdminRows(mergeAdminRows(DEFAULT_PUBLIC_NOTICES,CLOUD_ADMIN_CONTENT.notices||[]),get("notices",[])).filter(function(n){return deleted.indexOf(n.id)<0;}); }
  function jobs() { var all=(CLOUD_ADMIN_CONTENT.jobs||[]).concat(get("jobs", [])).concat(JOBS.map(function (j) { j.sample = true; return j; })), seen={}, deleted=CLOUD_ADMIN_CONTENT.deletedJobIds||[]; return all.filter(function(j){if(!j||!j.id||seen[j.id]||deleted.indexOf(j.id)>=0)return false;seen[j.id]=1;return true;}); }
  function attempts() { return get("attempts", []); }
  function mockAttempts() { return get("mockAttempts", []); }
  function liveDb() { return window.JA_DB || null; }
  function saveLiveProfile(fb,name,examId,district) {
    var db=liveDb(); if(!db||!fb)return Promise.resolve(false);
    var stamp=Date.now(), data={userId:fb.uid,name:String(name||fb.displayName||"Student").slice(0,60),email:String(fb.email||"").toLowerCase(),exam:String(examId||"").slice(0,60),updatedAt:new Date(stamp).toISOString(),atMs:stamp};
    if(district!==undefined)data.district=String(district||"").trim().slice(0,80);
    return db.collection("typing_site_users").doc(fb.uid).set(data,{merge:true}).then(function(){if(district!==undefined&&String(district||"").trim())return db.collection("typing_site_public_profiles").doc(fb.uid).set({userId:fb.uid,name:data.name,district:String(district).trim().slice(0,80),updatedAt:data.updatedAt,atMs:stamp},{merge:true});return true;}).then(function(){return true;}).catch(function(err){console.warn("Student profile cloud sync failed",err);return false;});
  }
  function saveLiveAttempt(a) {
    var db=liveDb(); if(!db||!a||!a.user)return Promise.resolve(false);
    var stamp=Date.parse(a.at||new Date().toISOString())||Date.now();
    var data={userId:a.user,name:String(a.name||"Student").slice(0,60),exam:a.exam||"practice",layout:a.layout||"en",title:String(a.title||"Typing Test").slice(0,120),net:+a.net||0,gross:+a.gross||0,accuracy:+a.acc||0,full:+a.full||0,half:+a.half||0,errors:+a.errors||0,waivedErrors:+a.waivedErrors||0,penaltyWords:+a.penaltyWords||0,at:a.at||new Date().toISOString(),atMs:stamp,dailyKey:a.daily?new Date(stamp).toLocaleDateString("en-CA"):""};
    return db.collection("typing_site_attempts").doc(a.id).set(data).then(function(){return true;});
  }
  function saveLiveMockAttempt(a) {
    var db=liveDb(); if(!db||!a||!a.user)return Promise.resolve(false);
    var stamp=Date.parse(a.at||new Date().toISOString())||Date.now();
    var data={userId:a.user,name:String(a.name||"Student").slice(0,60),mock:a.mock,title:String(a.title||"Mock Test").slice(0,120),score:+a.score||0,max:+a.max||0,right:+a.right||0,wrong:+a.wrong||0,at:a.at||new Date().toISOString(),atMs:stamp};
    return db.collection("typing_site_mock_attempts").doc(a.id).set(data).then(function(){return true;});
  }
  function watchLiveCollection(name,callback) {
    var db=liveDb(); if(!db){callback([],new Error("Firestore SDK unavailable"));return function(){};}
    try{return db.collection(name).orderBy("atMs","desc").limit(500).onSnapshot(function(snap){callback(snap.docs.map(function(doc){return Object.assign({id:doc.id},doc.data());}),null);},function(err){callback([],err);});}
    catch(err){callback([],err);return function(){};}
  }
  function mocks() {
    var extra = Object.assign({}, CLOUD_ADMIN_CONTENT.mockExtra||{}, get("mockExtra", {}));
    return (window.JA_MOCKS || []).map(function (m) {
      return Object.assign({}, m, { qs: m.qs.concat(extra[m.id] || []) });
    }).concat((CLOUD_ADMIN_CONTENT.mocks||[]).concat(get("mocks", [])).map(function (m) { m.custom = true; return m; }));
  }
  function mock(id) { return mocks().filter(function (m) { return m.id === id; })[0]; }
  function dayIndex() { var d = new Date(); return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); }
  function fmtDate(iso) { try { return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return iso; } }
  function n2(x) { return (Math.round(x * 10) / 10).toFixed(1); }
  function f2(x) { return String(Math.round(x * 100) / 100); }
  function inr(n) { return n.toLocaleString("en-IN"); }

  /* Live All India Rank: each student's best real net speed for the same keyboard layout. */
  function watchLiveRank(callback) {
    var db=liveDb(); if(!db){callback([],new Error("Firestore SDK unavailable"));return function(){};}
    try{return db.collection("typing_site_attempts").onSnapshot(function(snap){callback(snap.docs.map(function(doc){return Object.assign({id:doc.id},doc.data());}),null);},function(err){callback([],err);});}
    catch(err){callback([],err);return function(){};}
  }
  function liveTypingRank(rows,userId,layout) {
    var best={}; (rows||[]).forEach(function(a){if(!a||!a.userId||a.layout!==layout||!isFinite(+a.net))return;if(!best[a.userId]||+best[a.userId].net<+a.net)best[a.userId]=a;});
    var list=Object.keys(best).map(function(k){return best[k];}).sort(function(a,b){return (+b.net)-(+a.net);});
    var mine=best[userId]; if(!mine||!list.length)return null;
    var rank=1; list.forEach(function(a){if(+a.net>+mine.net)rank++;});
    return {rank:rank,total:list.length,pct:((list.length-rank+1)*100/list.length)};
  }
  function estimateRank(score,mean,sd){var z=(score-mean)/sd,t=1/(1+0.2316419*Math.abs(z)),d=0.3989423*Math.exp(-z*z/2),p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));var pct=z>0?1-p:p;return {rank:Math.max(1,Math.round(25000*(1-pct))+1),pct:Math.max(0.01,Math.min(99.99,pct*100)),total:25000};}
  function mockRank(a) { return estimateRank(a.max? a.score/a.max*100:0,52,17); }

  /* ================= router + shell ================= */
  var GROUP = { subscribe: "courses", "progress-report": "dashboard", exams: "typing", exam: "typing", test: "typing", result: "typing", daily: "typing", learn: "typing", lesson: "typing", custom: "typing", practice: "typing", typing: "typing", mocks: "mocks", mock: "mocks", mockresult: "mocks", jobs: "jobs", job: "jobs", notices: "jobs", courses: "courses", leaderboard: "leaderboard", dashboard: "dashboard", history: "dashboard", login: "dashboard", register: "dashboard", home: "home" };
  function go(h) { location.hash = h; }
  function route() {
    if (current && current.destroy) current.destroy();
    current = null;
    var h = (location.hash || "#/").replace(/^#\/?/, ""), parts = h.split("/").map(decodeURIComponent), name = parts[0] || "home";
    if (C.simple && /^(mocks|mock|mockresult)$/.test(name)) { location.replace(MOCK_URL); return; }
    var view = VIEWS[name] || VIEWS.notfound;
    document.body.setAttribute("data-page", name);
    document.body.classList.remove("menu-open", "testing");
    $app.innerHTML = "";
    current = view.apply(null, parts.slice(1)) || null;
    var g = C.simple ? (SGROUP[name] || name) : (GROUP[name] || name);
    [].forEach.call(document.querySelectorAll("[data-nav]"), function (a) { a.classList.toggle("active", a.getAttribute("data-nav") === g); });
    updateUserBox();
    if (C.simple) mockLinks();
    window.scrollTo(0, 0);
  }
  var MOCK_URL = "https://mock.jobalertofficial.com/";
  function mockLinks() {
    [].forEach.call(document.querySelectorAll('a[href="#/mocks"], a[href^="#/mock/"], a[href^="#/mockresult/"]'), function (a) { a.href = MOCK_URL; a.target = "_blank"; a.rel = "noopener"; a.removeAttribute("data-nav"); });
    [].forEach.call(document.querySelectorAll('a[href="#/leaderboard/mock"]'), function (a) { a.remove(); });
  }
  function html(s, full) { $app.innerHTML = full ? s : '<div class="wrap page">' + s + "</div>"; }
  function on(sel, ev, fn) { [].forEach.call($app.querySelectorAll(sel), function (el) { el.addEventListener(ev, fn); }); }
  function $(id) { return document.getElementById(id); }
  function head(title, sub, crumbs, side) {
    return '<div class="page-head">' + (crumbs ? '<div class="crumbs">' + crumbs + "</div>" : "") + '<div class="ph-row"><div><h1>' + title + "</h1>" + (sub ? "<p>" + sub + "</p>" : "") + "</div>" + (side || "") + "</div></div>";
  }
   function toast(t) {
    var el = document.createElement("div"); el.className = "toast"; el.innerHTML = ic("check") + "<span>" + t + "</span>";
    document.body.appendChild(el); setTimeout(function () { el.classList.add("show"); }, 20);
    setTimeout(function () { el.classList.remove("show"); setTimeout(function () { el.remove(); }, 400); }, 2600);
  }
  function modal(title, body, okText, onOk) {
    var el = document.createElement("div"); el.className = "modal-wrap";
    el.innerHTML = '<div class="modal"><h3>' + title + "</h3><div>" + body + '</div><div class="m-act"><button class="btn btn-g" data-x>वापस जाएँ</button><button class="btn btn-p" data-ok>' + okText + "</button></div></div>";
    document.body.appendChild(el);
    el.querySelector("[data-x]").onclick = function () { el.remove(); };
    el.querySelector("[data-ok]").onclick = function () { el.remove(); onOk(); };
  }
  function updateUserBox() {
    var u = user(), el = $("userBox");
    document.body.classList.toggle("guest", !u);
    if (!el) return;
    el.innerHTML = u ? '<a href="#/dashboard" class="ubtn user"><span class="av av-profile">' + ic("user") + "</span><span class=\"un\">" + esc(u.name.split(" ")[0]) + "</span></a>"
      : '<a href="#/login" class="ubtn solid auth-entry">Login / Sign up</a>';
    var d = $("drawerUser");
    if (d) d.innerHTML = u ? '<div class="du"><span class="av">' + esc(u.name.charAt(0)) + "</span><div><b>" + esc(u.name) + "</b><small>" + (u.admin ? "Admin" : "Student") + '</small></div></div><button class="btn btn-g sm" id="dOut">' + ic("logout") + " Logout</button>"
      : '<a class="btn btn-p" href="#/login">Login / Register</a>';
    var o = $("dOut"); if (o) o.onclick = function () { if (window.JA_AUTH) window.JA_AUTH.signOut().then(function () { put("session", null); toast("आप logout हो गए"); go("#/"); }).catch(function () { toast("Logout नहीं हो पाया"); }); else { put("session", null); go("#/"); } };
  }
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem(NS + "_theme", t); } catch (e) {}
    var b = $("themeBtn"); if (b) b.innerHTML = ic(t === "dark" ? "sun" : "moon");
  }

  function shell() {
    var nav = [["home", "होम", "#/"], ["typing", "टाइपिंग", "#/typing"], ["mocks", "मॉक टेस्ट", "#/mocks"], ["jobs", "जॉब अलर्ट", "#/jobs"], ["leaderboard", "रैंक", "#/leaderboard"], ["courses", "कोर्स", "#/courses"]];
    var b = C.brand || {};
    var navHtml = nav.map(function (n) { return '<a href="' + n[2] + '" data-nav="' + n[0] + '">' + n[1] + "</a>"; }).join("");
    var drawerLinks = [["home", "home", "होम", "#/"], ["typing", "keyboard", "टाइपिंग टेस्ट", "#/typing"], ["mocks", "clip", "मॉक टेस्ट", "#/mocks"], ["jobs", "brief", "जॉब अलर्ट", "#/jobs"], ["leaderboard", "trophy", "Leaderboard / रैंक", "#/leaderboard"], ["courses", "award", "कोर्स और प्लान", "#/courses"], ["dashboard", "user", "मेरा डैशबोर्ड", "#/dashboard"], ["learn", "book", "टाइपिंग सीखें", "#/learn"], ["daily", "zap", "Daily Live", "#/daily"], ["faq", "file", "FAQ", "#/faq"], ["contact", "mail", "संपर्क", "#/contact"], ["admin", "gear", "Admin Panel", "#/admin"]];
    document.body.innerHTML =
      (C.topbar ? '<div class="topbar"><div class="wrap tb-in"><span>' + ic("bell") + " " + C.topbar + '</span><a href="#/jobs">सभी अपडेट ' + ic("arrow") + "</a></div></div>" : "") +
      '<header class="hdr"><div class="wrap hdr-in">' +
      '<button class="iconbtn" id="menuBtn" aria-label="मेनू">' + ic("menu") + "</button>" +
      '<a class="logo" href="#/"><img src="../assets/logo-mark.jpg" alt="Job Alert"><span><b>' + (b.name || "Job Alert") + "</b><small>" + (b.tag || "Typing · Mock · Exams") + "</small></span></a>" +
      '<nav class="nav">' + navHtml + "</nav>" +
      '<div class="hdr-act"><button class="iconbtn" id="themeBtn" aria-label="थीम बदलें"></button><div id="userBox"></div></div></div></header>' +
      '<aside class="drawer" id="drawer"><div class="dr-head"><a class="logo" href="#/"><img src="../assets/logo-mark.jpg" alt=""><span><b>' + (b.name || "Job Alert") + "</b><small>" + (b.tag || "") + '</small></span></a><button class="iconbtn" id="drClose" aria-label="बंद करें">' + ic("x") + '</button></div><div id="drawerUser" class="dr-user"></div><nav>' +
      drawerLinks.map(function (l) { return '<a href="' + l[3] + '" data-nav="' + l[0] + '">' + ic(l[1]) + "<span>" + l[2] + "</span>" + ic("chev", "ch") + "</a>"; }).join("") + '</nav></aside><div class="scrim" id="scrim"></div>' +
      '<main id="app"></main>' +
      '<section class="tg-band"><div class="wrap tg-in"><div><h3>' + ic("send") + " Telegram पर सबसे पहले अपडेट</h3><p>नई भर्ती, एडमिट कार्ड, रिज़ल्ट और रोज़ का टाइपिंग पैसेज, सीधे चैनल पर।</p></div><a class=\"btn btn-light\" href=\"#/contact\">चैनल से जुड़ें " + ic("arrow") + "</a></div></section>" +
      '<footer class="ftr"><div class="wrap ftr-grid"><div class="f-brand"><a class="logo" href="#/"><img src="../assets/logo-mark.jpg" alt=""><span><b>' + (b.name || "Job Alert") + "</b><small>" + (b.tag || "") + "</small></span></a><p>सरकारी नौकरी की तैयारी के लिए टाइपिंग टेस्ट, मॉक टेस्ट और जॉब अलर्ट, एक ही जगह।</p></div>" +
      '<div><h4>टाइपिंग</h4><a href="#/typing">टाइपिंग ज़ोन</a><a href="#/exams">परीक्षा-वार टेस्ट</a><a href="#/daily">Daily Live</a><a href="#/learn">टाइपिंग सीखें</a><a href="#/custom">अपना पैसेज</a></div>' +
      '<div><h4>तैयारी</h4><a href="#/mocks">मॉक टेस्ट</a><a href="#/leaderboard">Leaderboard</a><a href="#/jobs">जॉब अलर्ट</a><a href="#/courses">कोर्स और प्लान</a><a href="#/dashboard">डैशबोर्ड</a></div>' +
      '<div><h4>मदद</h4><a href="#/about">हमारे बारे में</a><a href="#/faq">FAQ</a><a href="#/contact">संपर्क</a><a href="#/admin">Admin</a><a href="../">तीनों डिज़ाइन</a></div></div>' +
      '<div class="wrap ftr-bot"><span>© ' + new Date().getFullYear() + " " + (b.name || "Job Alert") + "</span><span>Made for सरकारी परीक्षा अभ्यर्थी</span></div></footer>" +
      '<nav class="bnav">' + [["home", "home", "होम", "#/"], ["typing", "keyboard", "टाइपिंग", "#/typing"], ["mocks", "clip", "मॉक", "#/mocks"], ["jobs", "brief", "जॉब", "#/jobs"], ["dashboard", "user", "प्रोफ़ाइल", "#/dashboard"]].map(function (l) { return '<a href="' + l[3] + '" data-nav="' + l[0] + '">' + ic(l[1]) + "<span>" + l[2] + "</span></a>"; }).join("") + "</nav>";
    var topNav = document.querySelector(".bnav");
    var siteHeader = document.querySelector(".s-hdr");
    if (topNav && siteHeader) siteHeader.insertAdjacentElement("afterend", topNav);
    $app = $("app");
    function close() { document.body.classList.remove("menu-open"); }
    $("menuBtn").onclick = function () { document.body.classList.add("menu-open"); };
    $("drClose").onclick = close; $("scrim").onclick = close;
    $("themeBtn").onclick = function () { setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"); };
    function notificationRows(){
      var rows=[],now=Date.now(),seenAt=0;
      try{seenAt=+(localStorage.getItem(NS+"_notify_seen")||0);}catch(e){}
      notices().filter(function(n){return n.status!=="draft";}).forEach(function(n){
        var stamp=Date.parse(n.updatedAt||n.createdAt||n.d||"")||now;
        rows.push({id:"notice-"+n.id,title:n.title||n.t||"नई सूचना",desc:n.excerpt||n.t||"नया अपडेट प्रकाशित हुआ है",at:stamp,fresh:!!(n.updatedAt||n.createdAt)&&stamp>seenAt,href:n.kind==="article"?"#/notice/"+encodeURIComponent(n.id):"#/notices",kind:"Update"});
      });
      passages().filter(function(p){return p.custom&&p.createdAt;}).forEach(function(p){
        var stamp=Date.parse(p.createdAt)||0;
        if(stamp)rows.push({id:"passage-"+p.id,title:p.title||"नया Typing Passage",desc:"नया "+(p.lang==="en"?"English":"Hindi")+" typing passage उपलब्ध है",at:stamp,fresh:stamp>seenAt,href:"#/exams",kind:"New Passage"});
      });
      rows.sort(function(a,b){return b.at-a.at;});
      return {rows:rows.slice(0,12),unread:rows.filter(function(x){return x.fresh;}).length};
    }
    function renderNotifications(){
      var panel=$("jaNotifyPanel"),count=$("jaNotifyCount");if(!panel||!count)return;
      var data=notificationRows();count.hidden=!data.unread;count.textContent=data.unread>9?"9+":String(data.unread);
      panel.innerHTML='<div class="ja-notify-head"><b>'+ic("bell")+' Notifications</b><a href="#/notices">सभी देखें →</a></div>'+
        (data.rows.length?data.rows.map(function(n){return '<a class="ja-notify-item" href="'+n.href+'"><span class="ja-notify-dot"></span><span><b>'+esc(n.title)+'</b><small>'+esc(n.desc)+'</small><em>'+esc(n.kind)+' · '+fmtDate(new Date(n.at).toISOString())+'</em></span></a>';}).join(""):'<div class="ja-notify-empty">अभी कोई नया अपडेट नहीं है।</div>');
    }
    var notifyBtn=$("jaNotifyBtn"),notifyPanel=$("jaNotifyPanel");
    if(notifyBtn&&notifyPanel){
      renderNotifications();
      notifyBtn.onclick=function(ev){ev.stopPropagation();var opening=notifyPanel.hidden;if(opening){try{localStorage.setItem(NS+"_notify_seen",String(Date.now()));}catch(e){}renderNotifications();}notifyPanel.hidden=!opening;notifyBtn.setAttribute("aria-expanded",opening?"true":"false");};
      document.addEventListener("click",function(ev){if(!ev.target.closest(".ja-notify-wrap")){notifyPanel.hidden=true;notifyBtn.setAttribute("aria-expanded","false");}});
    }
    var saved = null; try { saved = localStorage.getItem(NS + "_theme"); } catch (e) {}
    setTheme(saved || C.theme || "light");
    window.addEventListener("scroll", function () { document.body.classList.toggle("scrolled", window.scrollY > 8); }, { passive: true });
  }

  /* ================= shared fragments ================= */
  function examCard(e, ts) {
    var c = ts.filter(function (t) { return t.exam === e.id; }).length;
    return '<a class="card exam-card" href="#/exam/' + e.id + '"><span class="ec-ic">' + ic(e.icon) + '</span><div class="ec-tx"><b>' + esc(e.name) + "</b><small>" + esc(e.en) + '</small></div><div class="ec-meta"><span>' + ic("layers") + c + " टेस्ट</span><span>" + ic("clock") + e.min + ' मिनट</span></div><div class="ec-tags">' + e.layouts.map(function (l) { return '<i class="lt lt-' + l + '">' + LAYOUT[l] + "</i>"; }).join("") + '</div><span class="ec-go">' + ic("arrow") + "</span></a>";
  }
  function mockCard(m) {
    var u1 = user(), done = mockAttempts().filter(function (a) { return a.mock === m.id && (u1 ? a.user === u1.id : !a.user); }).sort(function (a, b) { return b.score - a.score; })[0];
    return '<a class="card mock-card" href="#/mock/' + m.id + '"><div class="mc-top"><span class="ec-ic">' + ic("clip") + '</span><span class="pill">' + esc(m.tag || "मॉक") + "</span></div><b>" + esc(m.title) + "</b><small>" + esc(m.en || "") + '</small><div class="mc-meta"><span>' + ic("file") + m.qs.length + " प्रश्न</span><span>" + ic("clock") + m.min + " मिनट</span><span>" + ic("target") + (m.qs.length * m.plus) + " अंक</span></div>" +
      (done ? '<div class="mc-best">आपका best: <b>' + f2(done.score) + "/" + done.max + "</b> · AIR " + inr(mockRank(done).rank) + "*</div>" : '<div class="mc-free">' + ic("play") + " मुफ़्त · अभी दें</div>") + "</a>";
  }
  function historyTable(list) {
    if (!list.length) return '<div class="empty">' + ic("keyboard") + '<p>अभी कोई टाइपिंग टेस्ट नहीं दिया।</p><a class="btn btn-p sm" href="#/typing">पहला टेस्ट दें</a></div>';
    return '<div class="card table-wrap"><table class="table"><thead><tr><th>तारीख</th><th>टेस्ट</th><th>लेआउट</th><th>Net</th><th>Accuracy</th><th>AIR*</th><th></th></tr></thead><tbody>' +
      list.map(function (a) { return "<tr><td>" + fmtDate(a.at) + "</td><td>" + esc(a.title) + '</td><td><i class="lt lt-' + a.layout + '">' + LAYOUT[a.layout] + "</i></td><td><b>" + n2(a.net) + "</b></td><td>" + n2(a.acc) + "%</td><td>" + "—" + '</td><td><a class="lnk" href="#/result/' + a.id + '">देखें ' + ic("chev") + "</a></td></tr>"; }).join("") + "</tbody></table></div>";
  }
  function mockTable(list) {
    if (!list.length) return '<div class="empty">' + ic("clip") + '<p>अभी कोई मॉक टेस्ट नहीं दिया।</p><a class="btn btn-p sm" href="#/mocks">मॉक टेस्ट दें</a></div>';
    return '<div class="card table-wrap"><table class="table"><thead><tr><th>तारीख</th><th>मॉक</th><th>स्कोर</th><th>सही / गलत</th><th>AIR*</th><th></th></tr></thead><tbody>' +
      list.map(function (a) { return "<tr><td>" + fmtDate(a.at) + "</td><td>" + esc(a.title) + "</td><td><b>" + f2(a.score) + "</b>/" + a.max + "</td><td>" + a.right + " / " + a.wrong + "</td><td>" + inr(mockRank(a).rank) + '</td><td><a class="lnk" href="#/mockresult/' + a.id + '">देखें ' + ic("chev") + "</a></td></tr>"; }).join("") + "</tbody></table></div>";
  }
  function spark(vals, labels) {
    vals = vals.filter(function (v) { return v != null; });
    if (vals.length < 2) return '<div class="empty sm"><p>ग्राफ़ के लिए कम से कम 2 टेस्ट दें।</p></div>';
    var mx = Math.max.apply(null, vals) * 1.15 || 1;
    var pts = vals.map(function (v, i) { return [(i / (vals.length - 1)) * 590 + 5, 112 - (v / mx) * 100]; });
    var d = "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L");
    return '<svg class="spark" viewBox="0 0 600 120" preserveAspectRatio="none"><defs><linearGradient id="sg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--brand)" stop-opacity=".35"/><stop offset="1" stop-color="var(--brand)" stop-opacity="0"/></linearGradient></defs><path d="' + d + ' L595 120 L5 120Z" fill="url(#sg)"/><path class="sl" d="' + d + '" vector-effect="non-scaling-stroke"/></svg>' + (labels ? '<div class="spark-x"><span>' + labels[0] + "</span><span>" + labels[1] + "</span></div>" : "");
  }
  function rankCard(r, note, isLive) {
    return '<div class="card rank-card" id="airRankCard"><div class="rk-top">' + ic("trophy") + '<span>All India Rank</span><i class="pill">' + (isLive===false?"अनुमानित":"LIVE") + '</i></div><b class="rk-num" id="airRankNumber">' + (r ? "#"+inr(r.rank) : "—") + '</b><div class="rk-pct"><div class="bar"><i id="airRankBar" style="width:' + (r ? r.pct.toFixed(1) : "0") + '%"></i></div><span id="airRankPct">' + (r ? r.pct.toFixed(1)+" percentile · "+inr(r.total)+" में से" : "वास्तविक रैंक लोड हो रही है…") + '</span></div><small id="airRankNote">' + (note || "समान keyboard layout के वास्तविक छात्रों के best net speed के आधार पर।") + "</small></div>";
  }
  function paintLiveRank(r,err) {
    var num=$("airRankNumber"),bar=$("airRankBar"),pct=$("airRankPct"),note=$("airRankNote"); if(!num)return;
    if(err||!r){num.textContent="—";bar.style.width="0%";pct.textContent=err?"Live rank उपलब्ध नहीं है।":"अभी वास्तविक rank data नहीं है।";note.textContent=err?"Firestore read permission / connection जाँचें।":"पहला वास्तविक typing result आने पर रैंक बनेगी।";return;}
    num.textContent="#"+inr(r.rank);bar.style.width=Math.max(0,Math.min(100,r.pct)).toFixed(1)+"%";pct.textContent=r.pct.toFixed(1)+" percentile · "+inr(r.total)+" में से";note.textContent="समान keyboard layout के "+inr(r.total)+" वास्तविक छात्रों के best net speed के आधार पर।";
  }
  function layoutTabs(active, base, full) {
    return '<div class="seg">' + ["kruti", "inscript", "en"].map(function (l) { return '<a href="' + base + l + '" class="' + (l === active ? "on" : "") + '">' + (full ? LAYOUT_FULL[l] : LAYOUT[l]) + "</a>"; }).join("") + "</div>";
  }

  /* ================= views ================= */
  var VIEWS = {};

  /* ---------- home ---------- */
  VIEWS.home = function () {
    if (C.simple) return sHome();
    var ts = visibleTests(), ms = mocks(), daily = dailyTest(), hero = C.hero || {};
    var qCount = ms.reduce(function (s, m) { return s + m.qs.length; }, 0);
    var nt = notices().filter(function(n){return n.status!=="draft";}).slice(0, 5).map(function (n) { return '<li><span class="badge">' + esc(n.tag||"Notice") + "</span>" + (n.kind==="article"&&n.id?'<a href="#/notice/' + encodeURIComponent(n.id) + '"><b>' + esc(n.title||n.t) + "</b></a><p>" + esc(n.excerpt||"पूरा लेख पढ़ें") + "</p>": "<p>"+esc(n.t||n.title)+"</p>") + "<time>" + fmtDate(n.d) + "</time></li>"; }).join("");
    var js = jobs().slice(0, 4).map(jobRow).join("");
    var heroText = '<div class="hero-tx"><span class="eyebrow"><i class="dot"></i>' + (hero.eyebrow || "आज का Live पैसेज तैयार है") + "</span>" +
      "<h1>" + (hero.title || "सरकारी नौकरी की <em>टाइपिंग और मॉक</em>, एक ही जगह") + "</h1>" +
      "<p>" + (hero.sub || "कृतिदेव, मंगल और English में परीक्षा जैसे टाइपिंग टेस्ट, नेगेटिव मार्किंग वाले मॉक टेस्ट, All India Rank और रोज़ का जॉब अलर्ट।") + "</p>" +
      '<div class="cta"><a class="btn btn-p lg" href="#/typing">' + ic("keyboard") + ' टाइपिंग टेस्ट दें</a><a class="btn btn-g lg" href="#/mocks">' + ic("clip") + " मॉक टेस्ट दें</a></div>" +
      '<ul class="trust"><li>' + ic("check") + "कृतिदेव · मंगल · English</li><li>" + ic("check") + "All India Rank</li><li>" + ic("check") + "मोबाइल पर भी</li></ul></div>";
    var preview = '<div class="hero-vis"><div class="tp card"><div class="tp-head"><div><b>UPSSSC कनिष्ठ सहायक · हिंदी</b><small>कृतिदेव (Remington) · Test 3</small></div><span class="tp-timer" id="tpT">10:00</span></div>' +
      '<div class="tp-body lang-hi" id="tpB"></div><div class="tp-input"><span id="tpI"></span><i class="caret"></i></div>' +
      '<div class="tp-stats"><div><span>Speed</span><b id="tpS">0</b><small>WPM</small></div><div><span>Accuracy</span><b id="tpA">100</b><small>%</small></div><div><span>गलती</span><b id="tpE">0</b><small>शब्द</small></div></div></div>' +
      '<div class="float f1 card">' + ic("trophy") + '<div><small>All India Rank</small><b>#128</b></div></div><div class="float f2 card">' + ic("zap") + "<div><small>Net speed</small><b>34.6 WPM</b></div></div></div>";
    html(
      '<section class="hero hero--' + (hero.style || "split") + '"><div class="hero-bg"></div><div class="wrap hero-in">' + heroText + preview + "</div></section>" +
      '<section class="wrap quick">' + [["keyboard", "टाइपिंग टेस्ट", "परीक्षा-वार टेस्ट", "#/typing"], ["clip", "मॉक टेस्ट", qCount + " प्रश्न · रैंक", "#/mocks"], ["zap", "Daily Live", "आज का पैसेज", "#/daily"], ["book", "टाइपिंग सीखें", "18 कीबोर्ड पाठ", "#/learn"], ["brief", "जॉब अलर्ट", "नई भर्तियाँ", "#/jobs"], ["trophy", "Leaderboard", "टॉप टाइपिस्ट", "#/leaderboard"]].map(function (q) {
        return '<a class="card q-tile" href="' + q[3] + '"><span class="q-ic">' + ic(q[0]) + "</span><b>" + q[1] + "</b><small>" + q[2] + "</small></a>";
      }).join("") + "</section>" +
      '<section class="wrap stats-band"><div><b data-count="' + ts.length + '">' + ts.length + "</b><span>टाइपिंग टेस्ट</span></div><div><b>" + ms.length + "</b><span>मॉक टेस्ट</span></div><div><b>" + qCount + "</b><span>मॉक प्रश्न</span></div><div><b>" + shownExams().length + "</b><span>परीक्षाएँ</span></div><div><b>3</b><span>कीबोर्ड लेआउट</span></div><div><b>₹0</b><span>शुरुआत</span></div></section>" +
      '<section class="wrap sec"><div class="sec-head"><div><span class="kicker">टाइपिंग ज़ोन</span><h2>अपनी परीक्षा चुनें, उसी जैसा टेस्ट दें</h2></div><a class="lnk" href="#/typing">पूरा टाइपिंग ज़ोन ' + ic("arrow") + '</a></div><div class="grid g4">' + shownExams().map(function (e) { return examCard(e, ts); }).join("") +
      '<a class="card exam-card cta-card" href="#/custom"><span class="ec-ic">' + ic("pen") + '</span><div class="ec-tx"><b>अपना पैसेज</b><small>कोई भी पैसेज पेस्ट करें</small></div><span class="ec-go">' + ic("arrow") + "</span></a></div></section>" +
      '<section class="wrap sec"><div class="live-band card"><div class="lb-l"><span class="live-tag"><i class="dot"></i> LIVE</span><h3>Daily Live Typing</h3><p>' + esc(daily ? passage(daily.pid).title : "") + " · " + (daily ? LAYOUT_FULL[daily.layout] + " · " + daily.min + " मिनट" : "") + '</p></div><div class="lb-r"><div class="lb-k"><b>' + (daily ? daily.words : 0) + '</b><span>शब्द</span></div><div class="lb-k"><b>' + (daily ? daily.min : 0) + '</b><span>मिनट</span></div><a class="btn btn-p" href="#/daily">आज का टेस्ट दें ' + ic("arrow") + "</a></div></div></section>" +
      '<section class="wrap sec"><div class="sec-head"><div><span class="kicker">मॉक टेस्ट</span><h2>परीक्षा जैसा इंटरफ़ेस, हर मॉक पर रैंक</h2></div><a class="lnk" href="#/mocks">सभी मॉक ' + ic("arrow") + '</a></div><div class="grid g4">' + ms.slice(0, 4).map(mockCard).join("") + "</div></section>" +
      '<section class="wrap sec feat"><div class="feat-tx"><span class="kicker">रिज़ल्ट</span><h2>रिज़ल्ट जो सच में बताए कि सुधार कहाँ करना है</h2><ul class="ticks lg"><li>' + ic("check") + "<span><b>Gross, Net speed और Accuracy</b> परीक्षा वाले नियम से</span></li><li>" + ic("check") + "<span><b>पूरी और आधी गलती</b> अलग-अलग, शब्द-दर-शब्द रंग से</span></li><li>" + ic("check") + "<span><b>All India Rank और percentile</b> हर टेस्ट पर</span></li><li>" + ic("check") + "<span><b>Speed ग्राफ़ और PDF</b> प्रिंट या शेयर के लिए</span></li></ul><a class=\"btn btn-p\" href=\"#/typing\">टेस्ट देकर देखें " + ic("arrow") + "</a></div>" +
      '<div class="feat-vis"><div class="card rv-card"><div class="rv-row"><div class="rv-big"><span>Net speed</span><b>34.6</b><small>WPM · लक्ष्य 25 पूरा</small></div><div class="rv-rank">' + ic("trophy") + '<small>AIR</small><b>#128</b></div></div><div class="rv-k"><div><span>Gross</span><b>37.2</b></div><div><span>Accuracy</span><b>96.8%</b></div><div><span>पूरी गलती</span><b>3</b></div><div><span>आधी गलती</span><b>2</b></div></div><div class="rv-diff lang-hi"><span class="d-ok">सरकार ने</span> <span class="d-sub"><s>ग्रामीण</s> <b>ग्रमीण</b></span> <span class="d-ok">क्षेत्रों में</span> <span class="d-del">नई</span> <span class="d-ok">योजना शुरू की है</span><span class="d-half"><s>।</s> <b>,</b></span></div></div></div></section>' +
      '<section class="wrap sec two-col"><div class="card pad"><div class="sec-head sm"><h2>' + ic("brief") + ' जॉब अलर्ट</h2><a class="lnk" href="#/jobs">सभी ' + ic("arrow") + '</a></div><div class="job-list">' + js + "</div></div>" +
      '<div class="card pad"><div class="sec-head sm"><h2>' + ic("bell") + ' Notice Board</h2><a class="lnk" href="#/notices">सभी ' + ic("arrow") + '</a></div><ul class="notice-list">' + nt + "</ul></div></section>" +
      '<section class="wrap sec"><div class="sec-head center"><div><span class="kicker">कोर्स और प्लान</span><h2>मुफ़्त से शुरू करें, ज़रूरत हो तो अपग्रेड करें</h2></div></div><div class="grid g3 plans">' + planCards() + "</div></section>" +
      '<section class="wrap sec faq-sec"><div class="sec-head center"><div><span class="kicker">FAQ</span><h2>छात्र जो सवाल पूछते हैं</h2></div></div><div class="faq">' + FAQ.slice(0, 5).map(function (f, i) { return '<details class="card"' + (i === 0 ? " open" : "") + "><summary>" + esc(f[0]) + ic("plus") + "</summary><p>" + esc(f[1]) + "</p></details>"; }).join("") + "</div></section>", true);
    return heroAnim();
  };
  function heroAnim() {
    var text = "डिजिटल भारत के इस दौर में अधिकतर सरकारी सेवाएँ अब मोबाइल पर उपलब्ध हैं और कोई भी नागरिक घर बैठे आवेदन कर सकता है। ग्राम पंचायत से लेकर ज़िला कार्यालय तक हर दफ़्तर का काम अब कंप्यूटर पर होता है।";
    var b = $("tpB"), inp = $("tpI"); if (!b) return null;
    var words = text.split(" "), i = 0, ch = 0, sec = 600, typed = "", errs = 0, timer, clock;
    b.innerHTML = words.map(function (w, k) { return '<span data-k="' + k + '">' + w + "</span>"; }).join(" ");
    var spans = b.querySelectorAll("span");
    function step() {
      if (i >= words.length) { i = 0; ch = 0; typed = ""; errs = 0; [].forEach.call(spans, function (s) { s.className = ""; }); }
      var w = words[i]; spans[i].className = "cur";
      ch++; typed = words.slice(Math.max(0, i - 3), i).join(" ") + (i > 0 ? " " : "") + w.slice(0, ch);
      inp.textContent = typed;
      if (ch >= w.length) { spans[i].className = (i === 6 || i === 17) ? "bad" : "ok"; if (i === 6 || i === 17) errs++; i++; ch = 0; }
      var el = (600 - sec) || 1, wpm = Math.min(36, 18 + i * 0.9);
      $("tpS").textContent = Math.round(wpm); $("tpE").textContent = errs; $("tpA").textContent = i ? (100 - errs * 100 / Math.max(i, 1) / 3).toFixed(1) : "100";
    }
    timer = setInterval(step, 110);
    clock = setInterval(function () { sec = sec > 1 ? sec - 1 : 600; var t = $("tpT"); if (t) t.textContent = JA.fmtTime(sec); }, 1000);
    return { destroy: function () { clearInterval(timer); clearInterval(clock); } };
  }
  function planCards() {
    return '<div class="card plan"><span class="pl-name">Free</span><b class="price">₹0</b><small>हमेशा मुफ़्त</small><ul class="ticks">' + ["हर परीक्षा के चुनिंदा टेस्ट", "Daily Live Typing", "18 कीबोर्ड पाठ", "1 मॉक टेस्ट रोज़"].map(function (x) { return "<li>" + ic("check") + x + "</li>"; }).join("") + '</ul><a class="btn btn-g" href="#/register">फ्री रजिस्टर</a></div>' +
      '<div class="card plan hot"><span class="ribbon">सबसे लोकप्रिय</span><span class="pl-name">Premium</span><b class="price">₹199<small>/3 महीने</small></b><small>टाइपिंग + मॉक</small><ul class="ticks">' + ["सभी टाइपिंग टेस्ट, सभी लेआउट", "सभी मॉक टेस्ट और रैंक", "गलतियों का PDF विश्लेषण", "हर हफ़्ते नए पैसेज"].map(function (x) { return "<li>" + ic("check") + x + "</li>"; }).join("") + '</ul><a class="btn btn-p" href="#/subscribe/premium">प्लान देखें</a></div>' +
      '<div class="card plan"><span class="pl-name">Pro Combo</span><b class="price">₹299<small>/6 महीने</small></b><small>सब कुछ</small><ul class="ticks">' + ["Premium की सारी सुविधाएँ", "कोर्ट क्लर्क स्पेशल पैक", "Telegram पर स्पेशल अपडेट", "प्रगति रिपोर्ट"].map(function (x) { return "<li>" + ic("check") + x + "</li>"; }).join("") + '</ul><a class="btn btn-g" href="#/subscribe/pro">प्लान देखें</a></div>';
  }
  function jobRow(j) {
    return '<a class="job-row" href="#/job/' + j.id + '"><span class="jr-ic">' + ic("brief") + '</span><div><b>' + esc(j.t) + "</b><small>" + esc(j.org) + " · " + esc(j.q) + '</small></div><span class="st st-' + (j.st === "आवेदन जारी" ? "on" : j.st === "जल्द आएगी" ? "soon" : "info") + '">' + esc(j.st) + "</span>" + (j.sample ? '<i class="smp">नमूना</i>' : "") + '<span class="btn btn-p sm">अधिक जानकारी</span></a>';
  }

  /* ---------- typing hub ---------- */
  VIEWS.typing = function (lay) {
    lay = lay || get("lay", "kruti"); put("lay", lay);
    var ts = visibleTests(), daily = dailyTest();
    var exams = shownExams().filter(function (e) { return e.layouts.indexOf(lay) >= 0; });
    html('<div class="hub-hero card"><div><span class="kicker">टाइपिंग ज़ोन</span><h1>परीक्षा जैसी टाइपिंग स्क्रीन, परीक्षा से पहले</h1><p>' + ts.length + "+ टेस्ट · " + shownExams().length + " परीक्षाएँ · 2 से 20 मिनट · शब्द-दर-शब्द रिज़ल्ट और All India Rank</p></div>" +
      '<div class="hub-lay">' + ["kruti", "inscript", "en"].map(function (l) { return '<a href="#/typing/' + l + '" class="lay-card' + (l === lay ? " on" : "") + '"><b>' + (l === "en" ? "Aa" : l === "kruti" ? "क" : "अ") + "</b><span>" + LAYOUT[l] + "</span><small>" + LAYOUT_SUB[l] + "</small></a>"; }).join("") + "</div></div>" +
      '<div class="sec"><div class="sec-head"><div><span class="kicker">' + LAYOUT_FULL[lay] + '</span><h2>परीक्षा-वार टेस्ट</h2></div><a class="lnk" href="#/exams">सभी परीक्षाएँ ' + ic("arrow") + '</a></div><div class="grid g4">' + exams.map(function (e) { return examCard(e, ts); }).join("") + "</div></div>" +
      '<div class="sec"><div class="sec-head"><div><span class="kicker">फ्री प्रैक्टिस</span><h2>समय के अनुसार अभ्यास</h2></div></div><div class="dur-row">' + [2, 5, 10, 15, 20].map(function (m) { return '<a class="card dur" href="#/practice/' + lay + "/" + m + '"><b>' + m + "</b><span>मिनट</span><small>" + LAYOUT[lay] + "</small></a>"; }).join("") + "</div></div>" +
      '<div class="grid g3 sec">' +
      '<a class="card tool" href="#/daily"><span class="q-ic hot">' + ic("zap") + "</span><b>Daily Live Typing</b><p>" + esc(daily ? passage(daily.pid).title : "") + '</p><span class="lnk">आज का टेस्ट ' + ic("arrow") + "</span></a>" +
      '<a class="card tool" href="#/learn/' + lay + '"><span class="q-ic">' + ic("book") + "</span><b>टाइपिंग सीखें</b><p>होम रो से वाक्य तक, स्क्रीन पर कीबोर्ड के साथ।</p><span class=\"lnk\">पाठ शुरू करें " + ic("arrow") + "</span></a>" +
      '<a class="card tool" href="#/custom"><span class="q-ic">' + ic("pen") + "</span><b>अपना पैसेज</b><p>कोई भी पैसेज पेस्ट करके उसी पर टेस्ट दें।</p><span class=\"lnk\">पैसेज डालें " + ic("arrow") + "</span></a></div>" +
      '<div class="card pad rules"><h2>' + ic("shield") + ' जाँच के नियम</h2><div class="grid g4"><div><b>5 keystrokes</b><span>= 1 शब्द</span></div><div><b>पूरी गलती</b><span>गलत / छूटा / अतिरिक्त शब्द</span></div><div><b>आधी गलती</b><span>विराम चिह्न / capital</span></div><div><b>Net speed</b><span>Gross − गलतियाँ ÷ मिनट</span></div></div></div>');
  };
  VIEWS.practice = function (lay, min) {
    var list = tests().filter(function (t) { return t.exam === "practice" && t.layout === lay; });
    if (!list.length) return VIEWS.notfound();
    var t = list[Math.floor(Math.random() * list.length)];
    location.replace("#/test/" + encodeURIComponent(t.id) + "/m" + (+min || 10));
  };

  VIEWS.exams = function () {
    if (C.simple) return sExams(arguments[0]);
    var ts = visibleTests();
    html(head("सभी परीक्षाएँ", "अपनी परीक्षा चुनें। हर परीक्षा में हिंदी और English के अलग टेस्ट हैं।", '<a href="#/">होम</a> / <a href="#/typing">टाइपिंग</a> / परीक्षाएँ') +
      '<div class="grid g3">' + shownExams().map(function (e) { return examCard(e, ts); }).join("") + "</div>");
  };

  VIEWS.exam = function (id) {
    var e = exam(id); if (!e) return VIEWS.notfound();
    var ts = tests().filter(function (t) { return t.exam === id; }), done = attempts();
    function rows(f,difficulty) {
      return ts.filter(function (t) { return (f === "all" || t.layout === f) && (difficulty === "all" || t.difficulty === difficulty); }).map(function (t) {
        var best = done.filter(function (a) { return a.test === t.id; }).sort(function (a, b) { return b.net - a.net; })[0];
        return '<div class="card t-row"><div class="tr-l"><span class="tr-n">' + ic("file") + "</span><div><b>" + esc(t.title) + (t.custom ? ' <span class="badge">नया</span>' : "") + "</b><small>" + LAYOUT_FULL[t.layout] + " · " + t.min + " मिनट · " + t.words + " शब्द</small></div></div><div class=\"tr-r\">" + (best ? '<span class="best">Best ' + n2(best.net) + " WPM</span>" : "") + '<a class="btn btn-p sm" href="#/test/' + encodeURIComponent(t.id) + '">' + (best ? "फिर दें" : "शुरू करें") + "</a></div></div>";
      }).join("");
    }
    html(head(esc(e.name), esc(e.about), '<a href="#/">होम</a> / <a href="#/typing">टाइपिंग</a> / ' + esc(e.name)) +
      '<div class="kv-band card"><div><span>समय</span><b>' + e.min + ' मिनट</b></div><div><span>लक्ष्य (हिंदी)</span><b>' + e.target.hi + ' WPM</b></div><div><span>लक्ष्य (English)</span><b>' + e.target.en + ' WPM</b></div><div><span>कुल टेस्ट</span><b>' + ts.length + "</b></div></div>" +
      '<div class="seg" id="tabs"><button data-f="all" class="on">सभी</button>' + e.layouts.map(function (l) { return '<button data-f="' + l + '">' + LAYOUT[l] + "</button>"; }).join("") + "</div>" +
      '<div class="field sec difficulty-filter"><label for="difficultyFilter"><b>कठिनाई स्तर चुनें</b></label><select id="difficultyFilter"><option value="all" selected>All · सभी स्तर</option><option value="easy">Easy · आसान</option><option value="moderate">Moderate · मध्यम</option><option value="tough">Tough · कठिन</option></select></div>' +
      '<div class="t-list" id="rows">' + rows("all","all") + '</div><p class="muted small">लक्ष्य speed अभ्यास के लिए है। आधिकारिक मानक परीक्षा की अधिसूचना में देखें।</p>');
    on("#tabs button", "click", function () {
      var f = this.getAttribute("data-f");
      [].forEach.call($app.querySelectorAll("#tabs button"), function (b) { b.classList.toggle("on", b.getAttribute("data-f") === f); });
      $("rows").innerHTML = rows(f,$("difficultyFilter").value);
    });
    $("difficultyFilter").onchange=function(){var active=$app.querySelector("#tabs button.on"),f=active?active.getAttribute("data-f"):"all";$("rows").innerHTML=rows(f,this.value);};
  };

  function dailyTest() {
    var ts = tests().filter(function (t) { return t.exam === "upsssc" || !!(exam(t.exam) && exam(t.exam).ahc); });
    return ts.length ? ts[dayIndex() % ts.length] : null;
  }
  VIEWS.daily = function () {
    var t=dailyTest();if(!t)return VIEWS.notfound();
    var p=passage(t.pid),at=attempts().filter(function(a){return a.daily===new Date().toDateString();});
    var dailyKey=new Date().toLocaleDateString("en-CA");
    html(head("Daily Live Typing","आज का पैसेज सबके लिए एक जैसा है। टेस्ट दें और आज की रैंक देखें.",'<a href="#/">होम</a> / <a href="#/typing">टाइपिंग</a> / Daily Live')+
      '<div class="grid g2-1"><div class="card pad daily"><span class="live-tag"><i class="dot"></i> LIVE · '+new Date().toLocaleDateString("hi-IN",{day:"numeric",month:"long"})+"</span><h2>"+esc(p.title)+'</h2><div class="chips"><span>'+LAYOUT_FULL[t.layout]+"</span><span>"+t.min+" मिनट</span><span>"+t.words+' शब्द</span></div><p class="preview lang-'+langOf(t.layout)+'">'+esc(p.text.slice(0,300))+'…</p><a class="btn btn-p lg" href="#/test/'+encodeURIComponent(t.id)+'/daily">'+ic("play")+" आज का टेस्ट शुरू करें</a></div>"+
      '<div class="card pad"><h2>'+ic("trophy")+' आज की Live रैंक</h2><ol class="mini-board" id="dailyBoard"><li class="empty">Live results लोड हो रहे हैं…</li></ol></div></div>'+
      (at.length?'<div class="sec"><h2>आज के आपके प्रयास</h2>'+historyTable(at)+"</div>":""));
    var stopDaily=watchLiveCollection("typing_site_attempts",function(rows,err){
      var el=$("dailyBoard");if(!el)return;if(err){el.innerHTML='<li class="empty">Live leaderboard उपलब्ध नहीं है।</li>';return;}
      var best={};rows.filter(function(a){return a.dailyKey===dailyKey&&a.layout===t.layout;}).forEach(function(a){if(!best[a.userId]||best[a.userId].net<a.net)best[a.userId]=a;});
      var list=Object.keys(best).map(function(k){return best[k];}).sort(function(a,b){return b.net-a.net;}).slice(0,8);
      el.innerHTML=list.length?list.map(function(a,i){return '<li class="me"><span class="rank r'+(i+1)+'">'+(i+1)+'</span><b>'+esc(a.name)+'</b><em>'+n2(a.net)+' WPM</em></li>';}).join(""):'<li class="empty">आज अभी कोई वास्तविक result नहीं। पहला टेस्ट देकर शुरुआत करें।</li>';
    });
    return {destroy:stopDaily};
  };

  VIEWS.custom = function () {
    var c = get("customDraft", { text: "", layout: "en", min: 5 });
    html(head("अपना पैसेज", "कोई भी पैसेज पेस्ट करें (हिंदी यूनिकोड या English) और उसी पर टेस्ट दें।", '<a href="#/">होम</a> / <a href="#/typing">टाइपिंग</a> / अपना पैसेज') +
      '<div class="grid g2-1"><div class="card pad"><form id="cf" class="form"><label class="field"><span>पैसेज</span><textarea name="text" rows="10" required placeholder="यहाँ पैसेज पेस्ट करें…">' + esc(c.text) + '</textarea></label><p class="muted small" id="wc">0 शब्द</p>' +
      '<div class="row2"><label class="field"><span>लेआउट</span><select name="layout">' + ["kruti", "inscript", "en"].map(function (l) { return '<option value="' + l + '"' + (c.layout === l ? " selected" : "") + ">" + LAYOUT_FULL[l] + "</option>"; }).join("") + '</select></label><label class="field"><span>समय</span><select name="min">' + [2, 5, 10, 15, 20].map(function (m) { return '<option value="' + m + '"' + (c.min === m ? " selected" : "") + ">" + m + " मिनट</option>"; }).join("") + '</select></label></div><button class="btn btn-p lg">' + ic("play") + ' टेस्ट शुरू करें</button><p class="err" id="err"></p></form></div>' +
      '<div class="card pad"><h2>सुझाव</h2><ul class="ticks"><li>' + ic("check") + "हिंदी पैसेज यूनिकोड में डालें; कृतिदेव या मंगल, जिस लेआउट से टाइप करना है वह चुनें।</li><li>" + ic("check") + "20 मिनट के टेस्ट के लिए 1000+ शब्द का पैसेज रखें।</li><li>" + ic("check") + "रिज़ल्ट वैसा ही मिलेगा जैसा परीक्षा-वार टेस्ट में।</li></ul></div></div>");
    var f = $("cf");
    function wc() { $("wc").textContent = f.text.value.trim().split(/\s+/).filter(Boolean).length + " शब्द"; }
    f.text.addEventListener("input", wc); wc();
    f.onsubmit = function (ev) {
      ev.preventDefault();
      var text = f.text.value.replace(/\s+/g, " ").trim(), lay = f.layout.value, min = +f.min.value;
      if (text.split(" ").length < 10) { $("err").textContent = "कम से कम 10 शब्द का पैसेज डालें।"; return; }
      if (langOf(lay) === "hi" && !/[\u0900-\u097F]/.test(text)) { $("err").textContent = "हिंदी लेआउट के लिए पैसेज हिंदी (यूनिकोड) में होना चाहिए।"; return; }
      put("customDraft", { text: text, layout: lay, min: min });
      var t = { id: "custom", exam: "practice", pid: null, layout: lay, min: min, title: "अपना पैसेज", words: text.split(" ").length };
      current = runTest(t, { text: text }, { min: min, bs: true, hl: true }, false);
    };
  };

  function sscInstructions(examId){
    var common='<li>गलत/छूटा/जोड़ा/दोहराया/अधूरा शब्द या spelling error = Full Mistake.</li><li>Spacing, punctuation, English capitalisation और transposed words = Half Mistake; Hindi में capitalisation लागू नहीं होता. Paragraph indentation (Tab) SSC के वास्तविक test में लागू है; यह practice passage running-text format में है.</li><li>Practice error estimate = (Full Mistakes + Half Mistakes ÷ 2) ÷ Master Passage Words × 100; यह SSC द्वारा प्रकाशित कोई universal formula नहीं है. SSC errors को दो दशमलव तक calculate करता है.</li><li>पैसेज पूरा होने पर दोबारा शुरू से टाइप करने की जरूरत नहीं; शेष समय में सुधार कर सकते हैं.</li><li>यह practice result है; SSC का अंतिम qualifying निर्णय उसके cycle/post/category के आधिकारिक मानकों से होगा.</li>';
    if(examId==="ssc-cgl")return '<ol class="ins"><li>SSC CGL DEST की अवधि <b>15 मिनट</b> और master passage लगभग <b>2,000 key depressions</b> का है (8,000 KDPH). Scribe-eligible candidates को official test में 5 मिनट अतिरिक्त मिलते हैं.</li><li>DEST qualifying nature का है; यह CHSL की 35/30 WPM typing test जैसा नहीं है.</li>'+common+'</ol><div class="rule"><b>SSC CGL DEST error ceiling (2026 notice)</b> UR: 20% · OBC/EWS: 25% · अन्य श्रेणियाँ: 30%. कुछ निर्धारित posts के लिए higher standards लागू हो सकते हैं.</div>';
    if(examId==="chsl-deo")return '<ol class="ins"><li>यह <b>SSC CHSL LDC/JSA Hindi Typing Test</b> है, DEO Skill Test नहीं.</li><li>समय <b>10 मिनट</b>; न्यूनतम गति <b>30 WPM</b> = लगभग <b>1,500 key depressions</b> इस टेस्ट में (9,000 KDPH). Scribe-eligible candidates के लिए official duration 15 मिनट है.</li><li>Hindi medium में <b>Mangal font only</b> अनिवार्य है; practice input Unicode/Inscript पर आधारित है. SSC Hindi में Remington Gail या Inscript keyboard layout की अनुमति संबंधित notification/instructions के अनुसार जाँचें; यह module अभी Inscript देता है.</li><li>UR category का सामान्य error ceiling <b>7%</b> बताया जाता है; अन्य श्रेणियों के लिए संबंधित SSC notification लागू होगा.</li>'+common+'</ol><div class="rule"><b>CHSL LDC/JSA Hindi</b> 10 मिनट · लगभग 1,500 key depressions · 9,000 KDPH · qualifying test.</div>';
    if(examId==="chsl-deo-8000")return '<ol class="ins"><li>SSC CHSL DEO Skill Test Part B: <b>8,000 key depressions प्रति घंटा</b>.</li><li>समय <b>15 मिनट</b>; English printed passage लगभग <b>2,000–2,200 key depressions</b> (practice passage limit 2,200 characters). Scribe-eligible candidates के लिए official duration 20 मिनट है.</li><li>UR category का सामान्य error ceiling <b>5%</b> बताया जाता है; अन्य श्रेणियों के लिए संबंधित SSC notification लागू होगा.</li><li>अभ्यास में passage limit 2,200 characters है. गति का practice estimate final typed characters और elapsed time से निकलेगा.</li><li>Skill Test अनिवार्य और qualifying है; official evaluation में केवल सही entry का महत्व है.</li>'+common+'</ol><div class="rule"><b>DEO Part B</b> 15 मिनट · 8,000 KDPH · 2,000–2,200 key depressions.</div>';
    if(examId==="chsl-deo-15000")return '<ol class="ins"><li>SSC CHSL DEO Skill Test Part A: <b>15,000 key depressions प्रति घंटा</b> (निर्धारित विभागों के लिए).</li><li>समय <b>15 मिनट</b>; English printed passage लगभग <b>3,700–4,000 key depressions</b> (practice passage limit 4,000 characters). Scribe-eligible candidates के लिए official duration 20 मिनट है.</li><li>UR category का सामान्य error ceiling <b>5%</b> बताया जाता है; अन्य श्रेणियों के लिए संबंधित SSC notification लागू होगा.</li><li>अभ्यास में passage limit 4,000 characters है. गति का practice estimate final typed characters और elapsed time से निकलेगा.</li><li>Skill Test अनिवार्य और qualifying है; official evaluation में केवल सही entry का महत्व है.</li>'+common+'</ol><div class="rule"><b>DEO Part A</b> 15 मिनट · 15,000 KDPH · 3,700–4,000 key depressions.</div>';
    return '<ol class="ins"><li>SSC CHSL LDC/JSA English Typing Test की अवधि <b>10 मिनट</b> है; scribe-eligible candidates को official test में 15 मिनट मिलते हैं.</li><li>न्यूनतम गति <b>35 WPM</b> = लगभग <b>1,750 key depressions</b> इस टेस्ट में (10,500 KDPH).</li><li>UR category का सामान्य error ceiling <b>7%</b> बताया जाता है; अन्य श्रेणियों के लिए संबंधित SSC notification लागू होगा.</li>'+common+'</ol><div class="rule"><b>CHSL English</b> 10 मिनट · लगभग 1,750 key depressions · 10,500 KDPH · qualifying test.</div>';
  }

  /* ---------- subscription entitlements ---------- */
  var PLAN_CACHE = {};
  function getActivePlan(callback) {
    var u=user(), db=liveDb();
    if(!u){callback(null);return;}
    if(u.admin){callback({planId:"pro",status:"active",admin:true});return;}
    if(PLAN_CACHE[u.id] && PLAN_CACHE[u.id].checkedAt>Date.now()-60000){callback(PLAN_CACHE[u.id].plan);return;}
    if(!db){callback(null);return;}
    db.collection("typing_site_subscriptions").doc(u.id).get().then(function(doc){
      var x=doc.exists?(doc.data()||{}):null;
      var active=!!(x&&x.status==="active"&&Date.parse(x.expiresAt||"")>Date.now()&&["premium","pro"].indexOf(x.planId)>=0);
      var plan=active?x:null;
      PLAN_CACHE[u.id]={plan:plan,checkedAt:Date.now()};
      callback(plan);
    }).catch(function(err){console.warn("Subscription entitlement check failed",err);callback(null);});
  }
  function subscriptionGate(feature,returnHash,callback){
    getActivePlan(function(plan){
      var allowed=!!plan&&(plan.admin||plan.planId==="pro"||plan.planId==="premium");
      if(allowed){callback(plan);return;}
      html(head("Premium सुविधा", "यह सुविधा सक्रिय Premium या Pro subscription में उपलब्ध है।")+
        '<div class="card pad lock-box"><h2>Subscription आवश्यक है</h2><p>'+esc(feature)+'</p><p class="muted">Premium ₹199 / 3 महीने · Pro Combo ₹299 / 6 महीने</p><a class="btn btn-p block" href="#/courses">Premium / Pro प्लान देखें</a><a class="btn btn-g block" href="'+esc(returnHash||"#/")+'">वापस जाएँ</a></div>');
    });
  }

  /* ---------- typing test ---------- */
  function guestTypingTestAllowed(t){
    if(user())return true;
    var list=tests().filter(function(x){return x.exam===t.exam;});
    return !!list.length&&list[0].id===t.id;
  }
  function guestMockAllowed(m){
    if(user())return true;
    var key=String(m.category||m.exam||m.tag||"general").trim().toLowerCase();
    var list=mocks().filter(function(x){return String(x.category||x.exam||x.tag||"general").trim().toLowerCase()===key;});
    return !!list.length&&list[0].id===m.id;
  }
  VIEWS.test = function (id, flag, entitlementChecked) {
    var t = test(id); if (!t) return VIEWS.notfound();
    if(!user()&&!guestTypingTestAllowed(t)){html(head("Login आवश्यक है","Guest के लिए हर typing section से केवल एक sample test खुलता है।")+'<div class="card pad lock-box"><h2>बाकी tests के लिए Login करें</h2><p>Login करने के बाद सभी उपलब्ध Typing Tests बिना paid subscription के खोल सकते हैं।</p><a class="btn btn-p block" href="#/login">Login / Sign up</a><a class="btn btn-g block" href="#/typing">सभी Tests देखें</a></div>');return;}
    var e = exam(t.exam), p = passage(t.pid), u = user(), prefs = get("prefs", { bs: true, hl: true });
    if (!e || !p || typeof p.text !== "string") return VIEWS.notfound();
    var isPolice = !!e.policeType, isRailway = !!e.railway, isCpct = e.id === "cpct", isUpssscSection = e.id === "upsssc" || t.exam === "upsssc", isUpJr = e.id === "upsssc", isAhc = !!(e && e.ahc), isChslEnglish = e.id === "chsl-english", isChslHindi = e.id === "chsl-deo", isDeo = e.id === "chsl-deo-8000" || e.id === "chsl-deo-15000", isSscCgl = e.id === "ssc-cgl", isSscExam = isSscCgl || isChslEnglish || isChslHindi || isDeo, isTcsEligible = isAhc || isSscExam;
    if (isUpJr && t.wordLimit) p = Object.assign({}, p, { text: p.text.trim().split(/\s+/).slice(0, t.wordLimit).join(" ") });
    if (isAhc && t.wordLimit) p = Object.assign({}, p, { text: p.text.trim().split(/\s+/).slice(0, t.wordLimit).join(" ") });
    if ((isPolice || isRailway) && t.wordLimit) p = Object.assign({}, p, { text: p.text.trim().split(/\s+/).slice(0, t.wordLimit).join(" ") });
     if (isSscExam && t.charLimit) { var cglText=p.text.trim().slice(0,t.charLimit); cglText=cglText.slice(0,Math.max(0,cglText.lastIndexOf(" "))); p=Object.assign({},p,{text:cglText}); }
     if ((isChslEnglish || isChslHindi) && t.wordLimit) p=Object.assign({},p,{text:p.text.trim().split(/\s+/).slice(0,t.wordLimit).join(" ")});
    var customRules=t.custom&&t.rules?t.rules:null; var preset = customRules&&customRules.minutes ? +customRules.minutes : ((isUpJr || isAhc || isSscExam || isPolice || isRailway || isCpct) ? e.min : (flag && flag.charAt(0) === "m" ? +flag.slice(1) : t.min));
    html(head("टेस्ट निर्देश", "", '<a href="#/">होम</a> / <a href="#/typing">टाइपिंग</a> / ' + (e.hidden ? "फ्री प्रैक्टिस" : '<a href="#/exam/' + e.id + '">' + esc(e.name) + "</a>")) +
      '<div class="grid g2 pre"><div class="card pad"><span class="kicker">' + esc(e.name) + "</span><h2>" + esc(t.title) + '</h2>' + (isCpct ? '<div class="rule"><b>CPCT नियम</b><br>Computer Proficiency: MCQ-based theory test. Typing Test: English 15 मिनट (30 NWPM) और Hindi 15 मिनट (20 NWPM); दोनों sections में अलग-अलग 50% marks जरूरी। Backspace, Arrow और Delete allowed; Copy-Paste disabled. Hindi layouts: Mangal Unicode, Remington Gail और Inscript. केवल पूरी तरह सही शब्द गिने जाएँगे; गलत/अधूरे शब्द नहीं गिने जाएँगे और कोई negative deduction नहीं। NWPM = Correct Words ÷ 15 मिनट। Passage अपने आप scroll होगा; manual scroll बंद है।</div>' : (isRailway ? '<p class="muted small">RRB NTPC CBTST अभ्यास (2025 cycle): 10 मिनट · English 30 WPM या Hindi 25 WPM · न्यूनतम 300/250 शब्द · Backspace और spell-check नहीं। 2026 CEN 06/2026 एवं 07/2026 में भर्ती चरण से CBTST हटाया गया है।</p>' : "")) + '<div class="kv"><span>लेआउट</span><b>' + LAYOUT_FULL[t.layout] + "</b><span>शब्द</span><b>" + t.words + "</b><span>अभ्यर्थी</span><b>" + esc(u ? u.name : "Guest") + "</b></div>" +
      (isUpJr || isAhc || isSscExam || isPolice || isRailway || isCpct ? '<div class="field"><span>समय</span><div class="seg"><button type="button" class="on" disabled>' + e.min + ' मिनट · निर्धारित</button></div></div>' : '<div class="field"><span>समय</span><div class="seg" id="durSeg">' + [2, 5, 10, 15, 20].map(function (m) { return '<button type="button" data-m="' + m + '" class="' + (m === preset ? "on" : "") + '">' + m + " मि.</button>"; }).join("") + "</div></div>") +
      ((isUpJr || isAhc || isSscExam || isPolice || isRailway || isCpct) ? "" : '<label class="switch"><input type="checkbox" id="bs"' + (prefs.bs ? " checked" : "") + '><i></i><span>Backspace चालू</span></label>') + (isAhc ? "" : (isUpJr ? '<label class="switch"><input type="checkbox" id="hl" checked disabled><i></i><span>टाइप करते समय सही/गलत रंग (हमेशा चालू)</span></label>' : '<label class="switch"><input type="checkbox" id="hl"' + (prefs.hl ? " checked" : "") + "><i></i><span>टाइप करते समय सही/गलत रंग</span></label>")) +
      (u ? "" : '<p class="muted small">' + ic("lock") + ' Login करेंगे तो नतीजा आपके नाम से सेव होगा और Leaderboard में आएगा। <a href="#/login">Login</a></p>') +
      '<button class="btn btn-p lg block" id="go">' + ic("play") + " टेस्ट शुरू करें</button></div>" +
      '<div class="card pad"><h2>निर्देश</h2>' + (isPolice ? '<ol class="ins"><li>यह अभ्यास UP Police की '+(e.policeType==="clerk"?"ASI (लिपिक)":e.policeType==="accounts"?"ASI (लेखा)":"SI (गोपनीय)")+' typing के लिए है।</li><li>2026 की भर्ती सूचना में निर्धारित गति: '+(e.policeType==="accounts"?"हिंदी 15 WPM": "हिंदी 25 WPM और English 30 WPM")+'। हिंदी के लिए <b>Inscript Unicode</b> layout रखा गया है।</li><li>विस्तृत नई परीक्षा-प्रक्रिया बोर्ड द्वारा अलग से जारी की जानी है। तब तक पुराने विस्तृत typing procedure के अनुसार अवधि <b>15 मिनट</b>, '+(e.policeType==="accounts"?"250 हिंदी शब्द": "400 हिंदी शब्द और 500 English शब्द")+' रखे गए हैं।</li><li>पुराने विस्तृत निर्देशों में accuracy threshold <b>85%</b> और full/half mistakes की अलग गणना दी गई थी। यह साइट अभ्यास में गलती विश्लेषण दिखाती है; आधिकारिक मूल्यांकन बोर्ड के अंतिम निर्देशों से होगा।</li>'+(e.policeType==="confidential"?'<li>SI (गोपनीय) के लिए हिंदी shorthand dictation की निर्धारित गति <b>80 WPM</b> है। यह अलग skill test है; वर्तमान typing module केवल passage typing का अभ्यास कराता है, shorthand dictation/transcription का simulation नहीं।</li>':"")+'<li>समय पूरा होने पर टेस्ट अपने आप submit होगा।</li></ol><div class="rule"><b>UP Police '+(e.policeType==="clerk"?"ASI (लिपिक)":e.policeType==="accounts"?"ASI (लेखा)":"SI (गोपनीय)")+' pattern</b> · 15 मिनट · 85% accuracy benchmark · Inscript Unicode हिंदी.</div>' : (isSscExam ? sscInstructions(e.id) : (isChslEnglish ? '<ol class="ins"><li>English typing test की निर्धारित अवधि <b>10:00 मिनट</b> है। पहली key दबाने पर timer शुरू होगा।</li><li>लगभग <b>1800 key depressions</b> का master passage दिया जाएगा।</li><li>Typing word-based या keystroke-based दोनों तरह से की जा सकती है; 5 keystrokes लगभग 1 word के बराबर हैं।</li><li>एक बार passage पूरा होने पर उसे दोबारा शुरू से type करना आवश्यक नहीं है। शेष समय में अपनी गलतियाँ सुधार सकते हैं।</li><li>Comma, full stop, question mark आदि punctuation के बाद केवल <b>एक space</b> दें।</li><li>एक word alphanumeric characters और उसके बाद एक space से बनता है।</li><li>Backspace चालू रहेगा; passage में सुधार और revision कर सकते हैं।</li><li>अधिकतम <b>500 words</b> तक typing स्वीकार होगी; सीमा पूरी होने पर अतिरिक्त शब्द नहीं जुड़ेंगे।</li><li>समय पूरा होने पर test अपने आप submit होगा।</li></ol><div class="rule"><b>SSC CHSL English Pattern</b>10 मिनट · लगभग 1800 key depressions · one-space punctuation · revision allowed · 500 words maximum.</div>' : (isAhc ? '<ol class="ins"><li>AHC के इस पोस्ट का निर्धारित समय ' + e.min + ' मिनट है; पहली Key दबाने पर timer शुरू होगा।</li><li>ऊपर दिया पूरा passage नीचे दिए हरे typing box में टाइप करें।</li><li>5 वास्तविक typing keystrokes = 1 शब्द; Backspace दबाने से टाइप किए गए keystrokes का count घटेगा नहीं।</li><li>English target 30 WPM और Hindi Mangal Inscript target 25 WPM; RO/ARO qualifying speed 25 net WPM है।</li><li>Backspace बिना किसी word limit के चालू रहेगा। Copy/paste और cursor को mouse से बदलना बंद रहेगा।</li><li>हर शब्द, spelling, punctuation और capital/small letter का exact मिलान होगा; किसी भी deviation को पूरी गलती माना जाएगा।</li><li>Passage पर कोई live highlighting या automatic scrolling नहीं होगी; passage को स्वयं scroll कर सकते हैं।</li><li>समय पूरा होने पर test अपने आप submit होगा। Result आपकी Typing History में सुरक्षित होगा।</li></ol><div class="rule"><b>AHC pattern</b> ' + (e.ahc === "groupc" ? 'Group C: English 300 / Hindi 250 words, 10 minutes each. English: 30 Net WPM + कम-से-कम 10/25 अंक; Hindi: 25 Net WPM + कम-से-कम 10/25 अंक. दोनों sections अलग-अलग qualify करना अनिवार्य; marks = 25 − (पूरी गलतियाँ × 0.1), न्यूनतम 0.' : e.ahc === "roaro" ? 'RO/ARO/Computer Assistant: लगभग 500 English words, 20 minutes, 50 marks. दोनों शर्तें अनिवार्य: कम-से-कम 25.00 Net WPM और 25/50 अंक. Marks = 50 − (पूरी गलतियाँ × 0.1), न्यूनतम 0.' : 'Stenographer: English और Hindi typing practice. Stenography dictation/transcription अलग skill है।') + '</div>' : (isUpJr ?
      '<ol class="ins"><li>टेस्ट की अवधि निश्चित <b>5 मिनट</b> है। पहली Key दबाने पर टाइमर शुरू होगा; उससे पहले समय नहीं कटेगा।</li><li>ऊपर दिया गया पैसेज नीचे वाले बॉक्स में टाइप करें।</li><li>Copy, paste, right-click, drag और Ctrl shortcuts बंद हैं। केवल स्वयं टाइप किया गया text गिना जाएगा।</li><li>5 keystrokes = 1 शब्द। हिंदी में लक्ष्य <b>625 keystrokes / 25 WPM</b> और English में <b>750 keystrokes / 30 WPM</b> है।</li><li>पहली <b>5 weighted गलतियाँ माफ</b> हैं। छठी और उसके बाद हर पूरी गलती पर गलत टाइप हुआ 1 शब्द और अतिरिक्त <b>5 penalty शब्द</b> घटेंगे (कुल 6 शब्द का असर)। आधी गलती को 0.5 गिना जाएगा और penalty भी उसी अनुपात में लगेगी।</li><li>गलत, छूटा, अतिरिक्त, दोहराया या अधूरा शब्द = <b>पूरी गलती</b>।</li><li>दो शब्दों का गलत क्रम = <b>आधी गलती</b>।</li><li>शब्दों के बीच space छूटना/अतिरिक्त space, शब्द के अंदर गलत space, punctuation की गलती, English में गलत capital, दो शब्दों का क्रम बदलना और paragraph की गलत spacing = <b>आधी गलती</b>। Hindi में capital-letter वाली गलती लागू नहीं होती।</li><li>Backspace चालू रहेगा; टाइप किए गए शब्दों में जरूरत के अनुसार सुधार कर सकते हैं।</li><li>Ctrl key का उपयोग न करें। टेस्ट शुरू होने के बाद बीच में break नहीं होगा।</li><li>समय पूरा होने पर टेस्ट अपने आप submit होगा। जल्दी समाप्त करने के लिए Submit दो बार दबाएँ।</li><li>Cancel करने पर टेस्ट समाप्त होगा और result save नहीं होगा।</li><li>आधिकारिक परीक्षा में विषयवस्तु Refresh/Reload न करें; UPSSSC निर्देशों के अनुसार इससे परीक्षा से वंचित किया जा सकता है। इस अभ्यास साइट पर भी टेस्ट के दौरान पेज Reload न करें।</li><li>पैसेज के शब्द पूरे होने के बाद Space दबाने पर नया शब्द नहीं जुड़ेगा; बचा समय गलतियाँ सुधारने में लगाएँ।</li><li>Login रहने पर result Typing History में save होगा और आप बाद में फिर से टेस्ट दे सकेंगे।</li></ol><div class="rule"><b>Scoring</b> 5 keystrokes = 1 शब्द। पहली 5 weighted गलतियाँ माफ। उसके बाद हर weighted गलती पर 5 अतिरिक्त penalty शब्द; गलत टाइप शब्द सहित कुल 6 शब्द का असर। Net WPM = (Gross typed words − extra penalty words) ÷ 5 मिनट।</div>'
      : '<ol class="ins"><li>पहली Key दबाते ही समय शुरू होगा।</li><li>ऊपर का पैसेज नीचे के बॉक्स में हूबहू टाइप करें।</li><li>Copy, paste, arrow keys और mouse से cursor हटाना बंद है।</li>' +
      (t.layout === "kruti" ? "<li>सामान्य English कीबोर्ड पर कृतिदेव (Remington) लेआउट से टाइप करें। स्क्रीन पर यूनिकोड हिंदी बनेगी।</li>" : t.layout === "inscript" ? "<li>Inscript लेआउट साइट में है। कंप्यूटर का हिंदी कीबोर्ड भी चलेगा।</li>" : "<li>English में capital letters और विराम चिह्न भी जाँचे जाते हैं।</li>") +
      '<li>समय पूरा होते ही टेस्ट अपने आप जमा होगा।</li></ol><div class="rule"><b>Scoring</b>5 keystrokes = 1 शब्द · गलत/छूटा/अतिरिक्त = पूरी गलती · विराम चिह्न/capital = आधी गलती · Net = Gross − (गलतियाँ ÷ मिनट)</div>'))))) + "</div></div>");
    var dur = preset;
    if (!isUpJr && !isAhc && !isSscExam) on("#durSeg button", "click", function () { dur = +this.getAttribute("data-m"); [].forEach.call($app.querySelectorAll("#durSeg button"), function (b) { b.classList.toggle("on", +b.getAttribute("data-m") === dur); }); });
    $("go").onclick = function () {
      var cfg = { railwayRule: isRailway, sscCglRule: isSscExam, sscRule: isSscExam, sscType: isSscExam ? e.id : null, maxChars: t.charLimit || 0, min: dur, bs: customRules ? customRules.backspace!=="off" : (isUpssscSection ? true : ((isUpJr || isRailway) ? false : ((isAhc || isSscExam || isCpct) ? true : $("bs").checked))), backspaceWindow: customRules&&customRules.backspace==="prev2"?2:(isUpssscSection ? 2 : 0), maxWords: customRules&&customRules.maxWords ? +customRules.maxWords : ((isUpJr || isPolice || isRailway || (isSscExam && !isDeo)) ? t.words : 0), upssscRule: isUpJr, policeRule: isPolice, ahcRule: isAhc, ahcKind: isAhc ? e.ahc : null, cpctRule: isCpct, hl: isUpJr ? true : (isAhc ? false : $("hl").checked) };
      put("prefs", { bs: cfg.bs, hl: cfg.hl });
      current = runTest(t, p, cfg, flag === "daily");
    };
  };

  function runTest(t, p, cfg, isDaily) {
    var e = exam(t.exam), u = user(), samples = [], last = 0;
    // Keep the TCS layout eligibility local to runTest; it is not in VIEWS.test scope.
    var isTcsEligible = !!(e && (e.ahc || ["ssc-cgl","chsl-english","chsl-deo","chsl-deo-8000","chsl-deo-15000"].indexOf(e.id) >= 0));
    if (t.exam === "upsssc") { var upLimit = t.layout === "en" ? 300 : 250; p = Object.assign({}, p, { text: p.text.trim().split(/\s+/).slice(0, upLimit).join(" ") }); }
    var words = p.text.split(/\s+/).length;
    document.body.classList.add("testing");
    html('<div class="test-shell lang-' + langOf(t.layout) + (cfg.upssscRule ? ' upsssc-test' : '') + (cfg.ahcRule ? ' ahc-test' : '') + (cfg.sscCglRule || /^ssc-|^chsl-/.test(t.exam) ? ' ssc-cgl-test' : '') + (isTcsEligible ? ' tcs-eligible-test' : '') + '">' +
      '<div class="t-head"><div class="th-l"><span class="live-tag"><i class="dot"></i> TEST</span><div><b>' + esc(t.title) + "</b><small>" + esc(e ? e.name : "") + " · " + LAYOUT_FULL[t.layout] + '</small></div></div><div class="th-right"><div class="t-timer" id="timer">' + JA.fmtTime(cfg.min * 60) + '</div><div class="th-candidate"><div class="th-candidate-pic" aria-hidden="true">👤</div><span>' + esc(u ? u.name : "Candidate") + '</span></div></div></div>' +
      '<div class="typing-quick-tools" aria-label="Typing quick controls"><button type="button" id="quickSound" title="Sound on/off" aria-label="Sound on/off">◖♪</button><button type="button" id="quickFullscreen" title="Toggle fullscreen" aria-label="Toggle fullscreen">⛶</button><button type="button" id="quickFontDown" title="Decrease text size" aria-label="Decrease text size">A−</button><button type="button" id="quickFontReset" title="Reset text size" aria-label="Reset text size">↶</button><button type="button" id="quickFontUp" title="Increase text size" aria-label="Increase text size">A</button></div>' +
      '<div class="t-body"><aside class="t-side"><div class="ts-u"><span class="av">' + esc((u ? u.name : "G").charAt(0)) + "</span><div><small>अभ्यर्थी</small><b>" + esc(u ? u.name : "Guest") + '</b></div></div><div><span>Speed</span><b id="sp">0 <small>WPM</small></b></div><div><span>टाइप शब्द</span><b id="wd">0</b></div><div><span>गलत (live)</span><b id="wr">0</b></div><div><span>कुल शब्द</span><b>' + words + '</b></div><div class="ssc-only"><span>Keystrokes Count</span><b id="sscTotalKeys">0</b></div><div class="ssc-only"><span>Keystrokes Typed</span><b id="sscTypedKeys">0</b></div><div class="ssc-only"><span>Backspace Count</span><b id="sscBackspaces">0</b></div><div class="ssc-only"><span>Keystrokes Error</span><b id="sscKeyErrors">0</b></div><div class="ssc-only"><span>Total Word Error</span><b id="sscWordErrors">0</b></div><div class="ssc-only"><span>Pending Word Count</span><b id="sscPending">0</b></div><div class="prog"><i id="pg"></i></div></aside>' +
      '<div class="t-main"><div class="passage" id="passage"></div><textarea id="ta" aria-label="Typing area" placeholder="यहाँ टाइप करना शुरू करें…"></textarea>' +
      '<div class="t-bar"><span id="hint">' + ic("clock") + ' पहला अक्षर दबाते ही समय शुरू होगा।</span><button type="button" class="btn btn-g" id="quit">' + (cfg.upssscRule ? "Cancel" : "छोड़ें") + '</button><button type="button" class="btn btn-p" id="sub">Submit</button></div></div></div>' +
      (C.keyboard ? '<div class="kb" id="kb"></div>' : "") +
      '<button type="button" class="typing-settings-fab" id="typingSettingsBtn" aria-label="Typing Settings" title="Typing Settings">' + ic("gear") + '</button>' +
      '<section class="typing-settings" id="typingSettings" aria-label="Typing Settings" hidden><header><b>Typing Settings</b><button type="button" id="typingSettingsClose" aria-label="Close">×</button></header>' +
      '<div class="ts-group"><button type="button" class="ts-group-head" data-ts-group="appearance">▣　Appearance &amp; Layout <span>⌄</span></button><div class="ts-group-body" id="tsAppearance"><label>Font Size (<span id="tsFontValue">20</span> px)</label><div class="ts-font"><button type="button" id="tsFontDown">A−</button><button type="button" id="tsFontUp">A+</button></div><label class="ts-switch tcs-only"><span>TCS Layout</span><input type="checkbox" id="tsTcsLayout"><i></i></label></div></div>' +
      '<div class="ts-group"><button type="button" class="ts-group-head" data-ts-group="behavior">✎　Typing Behavior <span>⌄</span></button><div class="ts-group-body" id="tsBehavior" hidden>' +
      ((cfg.railwayRule || cfg.cpctRule) ? "" : '<label class="ts-switch"><span>BackSpace On</span><input type="checkbox" id="tsBackspace" checked><i></i></label>') +
      '<label class="ts-switch"><span>Word Highlight On</span><input type="checkbox" id="tsHighlight" checked><i></i></label>' +
      '<label class="ts-switch"><span>Current Word Highlight</span><input type="checkbox" id="tsCurrent" checked><i></i></label>' +
      '<label class="ts-switch"><span>Limit Cancel (On)</span><input type="checkbox" id="tsLimitCancel" checked><i></i></label></div></div>' +
      '<div class="ts-group"><button type="button" class="ts-group-head" data-ts-group="sound">▣　Sound &amp; View <span>⌄</span></button><div class="ts-group-body" id="tsSound" hidden>' +
      '<button type="button" class="ts-action" id="tsPlaySound">Play Typing Sound</button><button type="button" class="ts-action secondary" id="tsFullscreen">Toggle Fullscreen</button></div></div></section></div>');
    // Enter native fullscreen immediately from the user's Start click.
    // Keep the explicit fullscreen control available as a fallback.
    var testRoot = document.querySelector(".test-shell");
    var eng = null, upd = null, soundOn = false, fontSize = 20;
    var highlightEnabled = cfg.hl !== false, currentHighlight = true;
    function enterTypingFullscreen() {
      var target = testRoot;
      try {
        if (target && target.requestFullscreen) {
          var request = target.requestFullscreen({ navigationUI: "hide" });
          if (request && request.catch) request.catch(function () {
            try { if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {}); } catch (ignore) {}
          });
        } else if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(function () {});
        } else if (target && target.webkitRequestFullscreen) {
          target.webkitRequestFullscreen();
        }
      } catch (fsError) {
        try { if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {}); } catch (ignore) {}
      }
    }
    // Native fullscreen is attempted synchronously while Start's user activation is still active.
    enterTypingFullscreen();
    // Delegate controls immediately after the test DOM is created. This keeps every
    // control clickable even if optional engine/UI setup below encounters an error.
    testRoot.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
      if (!btn || !testRoot.contains(btn)) return;
      var id = btn.id;
      if (id === "typingSettingsBtn") { $("typingSettings").hidden = !$("typingSettings").hidden; }
      else if (id === "typingSettingsClose") { $("typingSettings").hidden = true; }
      else if (btn.hasAttribute("data-ts-group")) {
        var group = btn.getAttribute("data-ts-group");
        var panel = $(group === "appearance" ? "tsAppearance" : group === "behavior" ? "tsBehavior" : "tsSound");
        if (panel) { panel.hidden = !panel.hidden; btn.classList.toggle("open", !panel.hidden); }
      } else if (id === "quickSound") { soundOn = !soundOn; btn.classList.toggle("active", soundOn); btn.title = soundOn ? "Sound on" : "Sound off"; }
      else if (id === "quickFullscreen" || id === "tsFullscreen") {
        if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
        else enterTypingFullscreen();
      } else if (id === "quickFontDown" || id === "tsFontDown") { fontSize = Math.max(14, fontSize - 1); setTypingFont(); }
      else if (id === "quickFontReset") { fontSize = 20; setTypingFont(); }
      else if (id === "quickFontUp" || id === "tsFontUp") { fontSize = Math.min(32, fontSize + 1); setTypingFont(); }
      else if (id === "tsPlaySound") { playTypingTone(true); btn.textContent = "Sound Test Played"; window.setTimeout(function(){ if(btn.isConnected) btn.textContent = "Play Typing Sound"; }, 1100); }
      else if (id === "quit") { if ($("tsLimitCancel").checked && !window.confirm("क्या आप टेस्ट छोड़ना चाहते हैं? आपका रिज़ल्ट सेव नहीं होगा।")) return; if (eng) eng.destroy(); if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {}); go(t.id === "custom" ? "#/custom" : e && !e.hidden ? "#/exam/" + t.exam : "#/typing"); }
      else if (id === "sub") { if (!eng) return; if (cfg.upssscRule && !btn.dataset.armed) { btn.dataset.armed = "1"; btn.textContent = "Submit again"; return; } eng.finish("submit"); }
    });
    function setTypingFont() {
      var passage = $("passage"), input = $("ta"), value = $("tsFontValue");
      if (passage) passage.style.setProperty("font-size", (t.layout === "en" ? fontSize - 1 : fontSize) + "px", "important");
      if (input) input.style.removeProperty("font-size");
      if (value) value.textContent = fontSize;
    }
    var kb = C.keyboard ? keyboard($("kb"), t.layout) : null;
    var upd;
    eng = new JA.Engine({
      passage: p.text, mode: t.layout, minutes: cfg.min, backspace: cfg.bs, cpctRule: !!cfg.cpctRule, allowArrows: !!cfg.cpctRule, backspaceWindow: cfg.backspaceWindow || 0, maxWords: cfg.maxWords || 0, upssscRule: !!cfg.upssscRule, ahcRule: !!cfg.ahcRule, sscRule: !!cfg.sscRule, maxChars: cfg.maxChars || 0,
      onKey: function(key){if(kb)kb.onKey(key);playTypingTone();},
      onStart: function () { $("hint").innerHTML = ic("zap") + (cfg.backspaceWindow ? " टेस्ट चल रहा है। Backspace केवल वर्तमान और पिछले शब्द तक काम करेगा।" : (cfg.bs ? " टेस्ट चल रहा है।" : " टेस्ट चल रहा है। Backspace बंद है।")); },
      onTick: function (left, l) {
        $("timer").textContent = JA.fmtTime(left);
        $("timer").classList.toggle("low", left <= 60);
        $("sp").innerHTML = Math.round(l.gross) + " <small>WPM</small>";
        if(isSscExam){$("sscTypedKeys").textContent=eng.keystrokes;$("sscBackspaces").textContent=eng.backspaces;$("sscKeyErrors").textContent=Math.max(0,eng.keystrokes-eng.typedKeystrokes());$("sscWordErrors").textContent=l.wrongLive;$("sscPending").textContent=Math.max(0,words-(l.typedWords||0));}
        $("pg").style.width = (100 * (1 - left / (cfg.min * 60))) + "%";
        if (l.elapsed - last >= 5) { last = l.elapsed; samples.push([Math.round(l.elapsed), Math.round(l.gross * 10) / 10]); }
      },
      onUpdate: function (l) { upd(l, highlightEnabled); $("passage").classList.toggle("no-current-highlight", !currentHighlight); $("wd").textContent = l.typedWords; $("wr").textContent = highlightEnabled ? l.wrongLive : "—"; },
      onFinish: function (r) {
        samples.push([Math.round(r.elapsed), Math.round(r.gross * 10) / 10]);
        var ahcKind = e && e.ahc, ahcMarks = ahcKind === "roaro" ? Math.max(0, 50 - r.full * 0.1) : ahcKind === "groupc" ? Math.max(0, 25 - r.full * 0.1) : null;
        var ahcSpeedCutoff = ahcKind === "roaro" ? 25 : (ahcKind === "groupc" ? (t.layout === "en" ? 30 : 25) : 0);
        var ahcQualifies = ahcKind === "roaro" ? (r.net >= 25 && ahcMarks >= 25) : ahcKind === "groupc" ? (r.net >= ahcSpeedCutoff && ahcMarks >= 10) : null;
        var a = { id: uid(), at: new Date().toISOString(), test: t.id, exam: t.exam, layout: t.layout, title: t.title, sscRule: !!cfg.sscRule, sscType: cfg.sscType || null, cpctRule: !!cfg.cpctRule, masterWords: words, user: u ? u.id : null, name: u ? u.name : "Guest",
          min: cfg.min, net: +r.net.toFixed(2), gross: +r.gross.toFixed(2), acc: +r.accuracy.toFixed(2), ahcMarks: ahcMarks, ahcMaxMarks: ahcKind === "roaro" ? 50 : (ahcKind === "groupc" ? 25 : null), ahcQualifies: ahcQualifies, ahcSpeedCutoff: ahcSpeedCutoff, full: r.full, half: r.half, wrong: r.wrong, omitted: r.omitted, extra: r.extra, errors: +(r.errors || 0).toFixed(2), waivedErrors: +Math.min(5, r.errors || 0).toFixed(2), penaltyWords: +(r.penaltyWords || 0).toFixed(2),
          words: r.typedWords, correct: r.correct, ks: r.keystrokes, bsp: r.backspaces, elapsed: Math.round(r.elapsed), practiceKDPH: r.elapsed > 0 ? Math.round((r.keyDepressionsTyped || (r.text || "").length) * 3600 / r.elapsed) : 0, errPct: +r.errorPct.toFixed(2), reason: r.reason,
          ops: r.ops.slice(0, 2500), passage: p.text, typedText: r.text || "", totalKeyDepressions: r.totalKeyDepressions || r.keystrokes, keyDepressionsTyped: r.keyDepressionsTyped || (r.text || "").length, samples: samples, daily: isDaily ? new Date().toDateString() : null };
        var all = attempts(); all.unshift(a); put("attempts", all.slice(0, 60));
        saveLiveAttempt(a).catch(function(err){console.warn("Typing result cloud save failed",err);});
        go("#/result/" + a.id);
      }
    });
    upd = JA.renderPassage($("passage"), eng, !!cfg.ahcRule);
    if(cfg.cpctRule){var cpctPassage=$("passage");["wheel","touchmove"].forEach(function(ev){cpctPassage.addEventListener(ev,function(e){e.preventDefault();},{passive:false});});}
    eng.attach($("ta")); upd(eng.live(), highlightEnabled); fitPassage();
    if($("tsBackspace"))$("tsBackspace").checked = cfg.bs !== false;
    $("tsHighlight").checked = highlightEnabled;
    $("tsCurrent").checked = currentHighlight;
    $("tsLimitCancel").checked = true;
    if(isTcsEligible){$("tsTcsLayout").checked=false;} if(isSscExam){$("sscTotalKeys").textContent=p.text.length;$("sscPending").textContent=words;}
    function closeTypingSettings(){ $("typingSettings").hidden=true; }
    function playTypingTone(preview){if(!soundOn&&!preview)return;try{var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;var ac=new AC();var tone=function(){var osc=ac.createOscillator(),gain=ac.createGain();osc.type="sine";osc.frequency.value=preview?660:740;gain.gain.setValueAtTime(preview ? .045 : .018,ac.currentTime);gain.gain.exponentialRampToValueAtTime(.001,ac.currentTime+(preview ? .14 : .045));osc.connect(gain);gain.connect(ac.destination);osc.start();osc.stop(ac.currentTime+(preview ? .15 : .05));};if(ac.state==="suspended")ac.resume().then(tone).catch(function(){ac.close();});else tone();window.setTimeout(function(){ac.close().catch(function(){});},220);}catch(e){}}
    function fitPassage(){var box=$("passage"),base=(t.layout==="en"?fontSize-1:fontSize);box.classList.toggle("fit-compact",true);box.style.setProperty("font-size",base+"px","important");}
    window.addEventListener("resize",fitPassage);

    if($("tsBackspace"))$("tsBackspace").onchange=function(){eng.opt.backspace=this.checked;};
    if(isTcsEligible){
      function applySscTcsLayout(enabled){
        var shell=document.querySelector(".test-shell"), passageBox=$("passage"), typingBox=$("ta");
        shell.classList.toggle("tcs-layout",!!enabled);
        [passageBox,typingBox].forEach(function(node){if(!node)return;["height","min-height","max-height","flex","flex-basis"].forEach(function(prop){node.style.removeProperty(prop);});});
        if(enabled){
          passageBox.style.setProperty("height","150px","important");
          passageBox.style.setProperty("min-height","150px","important");
          passageBox.style.setProperty("max-height","150px","important");
          passageBox.style.setProperty("flex","0 0 150px","important");
          typingBox.style.setProperty("height","125px","important");
          typingBox.style.setProperty("min-height","125px","important");
          typingBox.style.setProperty("max-height","125px","important");
          typingBox.style.setProperty("flex","0 0 125px","important");
        }
        fitPassage();
      }
      $("tsTcsLayout").onchange=function(){applySscTcsLayout(this.checked);};
      applySscTcsLayout($("tsTcsLayout").checked);
    }
    $("tsHighlight").onchange=function(){highlightEnabled=this.checked;upd(eng.live(),highlightEnabled);$("wr").textContent=highlightEnabled?eng.live().wrongLive:"—";};
    $("tsCurrent").onchange=function(){currentHighlight=this.checked;$("passage").classList.toggle("no-current-highlight",!currentHighlight);};
    $("tsLimitCancel").onchange=function(){ $("quit").setAttribute("data-confirm-cancel",this.checked?"1":"0"); };
    $("tsPlaySound").onclick=function(){try{var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;var ac=new AC(),osc=ac.createOscillator(),gain=ac.createGain();osc.frequency.value=660;gain.gain.value=.045;osc.connect(gain);gain.connect(ac.destination);osc.start();osc.stop(ac.currentTime+.12);osc.onended=function(){ac.close();};}catch(e){}};
    setTimeout(function () { $("ta").focus(); }, 60);
    return { destroy: function () { eng.destroy(); } };
  }

  /* ---------- typing result ---------- */
  VIEWS.result = function (id) {
    var a = attempts().filter(function (x) { return x.id === id; })[0]; if (!a) return VIEWS.notfound();
    var e = exam(a.exam), tgt = e ? e.target[langOf(a.layout)] : 25;
    var pass = a.sscRule ? null : (a.ahcQualifies == null ? a.net >= tgt : !!a.ahcQualifies);
    var TY = { sub: "गलत शब्द", half: "आधी गलती", del: "छूटा शब्द", ins: "अतिरिक्त शब्द" };
    var ml = JA.mistakeList(a.ops, 80);
    var typedText = a.typedText || "", passageText = a.passage || "";
    var totalPresses = a.totalKeyDepressions == null ? (a.ks || 0) : a.totalKeyDepressions;
    var typedPresses = a.keyDepressionsTyped == null ? Array.from(typedText).length : a.keyDepressionsTyped;
    var fullMistakePresses = Math.max(0, totalPresses - typedPresses);
    var errorPercent = a.sscRule ? (a.errPct || 0) : (totalPresses ? (100 * fullMistakePresses / totalPresses) : (a.errPct || 0));
    var isDeoAttempt = a.sscType === "chsl-deo-8000" || a.sscType === "chsl-deo-15000";
    var isSscAttempt = !!a.sscRule;
    var sscTargetKDPH = a.sscType === "ssc-cgl" || a.sscType === "chsl-deo-8000" ? 8000 : a.sscType === "chsl-deo-15000" ? 15000 : a.sscType === "chsl-english" ? 10500 : a.sscType === "chsl-deo" ? 9000 : 0;
    var sscKeyRange = a.sscType === "chsl-deo-15000" ? "3,700–4,000" : a.sscType === "chsl-deo-8000" ? "2,000–2,200" : a.sscType === "ssc-cgl" ? "लगभग 2,000" : a.sscType === "chsl-english" ? "लगभग 1,750" : a.sscType === "chsl-deo" ? "लगभग 1,500" : "—";
    var extraWords = a.extra || 0;
    var halfMistakePresses = (a.ops || []).reduce(function(sum,o){return sum + (o[0] === "half" ? Array.from(o[2] || o[1] || "").length : 0);},0);
    var sideBySide = JA.renderSideBySide(a.ops || []);
    var ahcScoreCard = a.ahcMarks == null ? "" : '<div class="card kpi" style="background:#eef9f2;border:1px solid #d5efdf"><span>' + (e && e.ahc === "roaro" ? "AHC अंक (50 में)" : "AHC सेक्शन अंक (25 में)") + '</span><b>' + n2(a.ahcMarks) + (e && e.ahc === "roaro" ? "/50" : "/25") + '</b><small>' + (a.ahcQualifies ? "योग्यता की दोनों शर्तें पूरी" : (e && e.ahc === "roaro" ? "25 अंक और 25.00 Net WPM दोनों जरूरी" : "10 अंक और निर्धारित Net WPM दोनों जरूरी")) + '</small></div>';
    var again = a.test === "custom" ? "#/custom" : "#/test/" + encodeURIComponent(a.test) + (a.exam === "practice" ? "/m" + a.min : "");
    html(head("टेस्ट रिज़ल्ट", esc(a.title) + " · " + LAYOUT_FULL[a.layout] + " · " + fmtDate(a.at), '<a href="#/">होम</a> / <a href="#/dashboard">डैशबोर्ड</a> / रिज़ल्ट', '<div class="ph-act"><a class="btn btn-p" href="' + again + '">' + ic("refresh") + ' फिर से दें</a><button class="btn btn-g" id="errorPdfBtn">' + ic("printer") + " PDF</button></div>") +
      (a.sscRule ? "" : '<div class="card pad" role="status" aria-label="' + (pass ? "Qualified" : "Not Qualified") + '" style="margin:12px 0;padding:18px 22px;text-align:center;background:' + (pass ? "#e8f8ef" : "#fff0f0") + ';border:1px solid ' + (pass ? "#a8dfbd" : "#f2b9b9") + ';color:' + (pass ? "#16733b" : "#b42318") + '"><b style="font-size:24px;font-weight:800">' + (pass ? "QUALIFIED" : "NOT QUALIFIED") + '</b>' + (a.ahcQualifies == null ? "" : '<p style="margin:4px 0 0;font-size:13px">' + (e && e.ahc === "roaro" ? "आवश्यक: 25.00 Net WPM और 25/50 अंक।" : "आवश्यक: " + a.ahcSpeedCutoff + " Net WPM और 10/25 सेक्शन अंक।") + '</p>') + '</div>') +
      '<div class="res-grid">' + (a.sscRule ? '<div class="card res-main"><span>' + (isSscAttempt ? "Practice KDPH (estimated)" : "Practice Error Percentage (SSC pattern)") + '</span><b>' + (isSscAttempt ? n2(a.practiceKDPH || 0) : n2(a.errPct) + '%') + '</b><small>' + (isSscAttempt ? 'Target: ' + (sscTargetKDPH ? sscTargetKDPH.toLocaleString("en-IN") + " KDPH" : "—") + ' · Passage target: ' + sscKeyRange + ' key depressions · Error: ' + n2(a.errPct) + '%' : 'Practice estimate: Full + Half/2 ÷ Master Passage Words; SSC का official formula/cut-off cycle-specific') + '</small><em>' + (a.sscType === "ssc-cgl" ? 'CGL 2026 ceilings: UR 20% · OBC/EWS 25% · Others 30%; some posts require higher standards.' : 'Qualifying decision and official KDPH depend on SSC evaluation guidelines; this is a practice estimate only.') + '</em></div>' : '<div class="card res-main ' + (pass ? "pass" : "fail") + '"><span>' + (a.cpctRule ? "CPCT · Correct Words Based NWPM" : "Net speed") + '</span><b>' + n2(a.net) + "</b><small>WPM</small><em>" + (pass ? ic("check") + " लक्ष्य " + tgt + " WPM पूरा" : "लक्ष्य " + tgt + " WPM से " + (tgt - a.net).toFixed(1) + " कम") + "</em></div>") +
      rankCard(null) +
      '<div class="result-meta"><div><b>Correct Words Counted:</b> ' + (a.cpctRule ? n2(a.correct || 0) : "—") + '</div><div><b>Scoring Formula:</b> ' + (a.cpctRule ? "Correct Words ÷ 15 minutes; no negative deduction" : "—") + '</div><div><b>Exam Title:</b> ' + esc(e ? e.name : "") + '</div><div><b>Passage Title:</b> ' + esc(a.title || "") + '</div><div><b>Total Key Depression:</b> ' + n2(totalPresses) + '</div><div><b>Typing Date:</b> ' + esc(fmtDate(a.at)) + '</div><div><b>Time Duration:</b> ' + n2(a.min || 0) + ' min.</div><div><b>Time Taken:</b> ' + JA.fmtTime(a.elapsed || 0) + '</div></div>' +
      '<div class="kpis result-metrics"><div class="card kpi"><span>Key Depressions Typed</span><b>' + n2(typedPresses) + '</b></div><div class="card kpi"><span>Full Mistakes (key strokes)</span><b>' + n2(fullMistakePresses) + '</b></div><div class="card kpi"><span>Half Mistakes (key strokes)</span><b>' + n2(halfMistakePresses) + '</b></div><div class="card kpi"><span>Total Wrong Words</span><b>' + n2(a.wrong || 0) + '</b></div><div class="card kpi"><span>Net Wrong Words</span><b>' + n2(a.errors == null ? ((a.full || 0) + (a.half || 0)/2) : a.errors) + '</b></div><div class="card kpi"><span>Error %</span><b>' + n2(errorPercent) + '%</b></div><div class="card kpi"><span>' + (isSscAttempt ? "Practice KDPH (estimated)" : (a.sscRule ? "Practice Speed (WPM)" : "Gross Speed (WPM)")) + '</span><b>' + (isSscAttempt ? n2(a.practiceKDPH || 0) : n2(a.gross)) + '</b></div><div class="card kpi"><span>' + (isSscAttempt ? "Key Depressions Typed" : (a.sscRule ? "Practice Speed (WPM; not SSC Net Speed)" : "Net Speed (WPM)")) + '</span><b>' + (isSscAttempt ? n2(typedPresses) : n2(a.net)) + '</b></div><div class="card kpi"><span>Extra Words Typed</span><b>' + n2(extraWords) + '</b></div><div class="card kpi"><span>Backspace Count</span><b>' + n2(a.bsp || 0) + '</b></div>' + ahcScoreCard + "</div></div>" +
      '<div class="grid g2 top"><div class="card pad"><h2>पूरा विवरण</h2><table class="table kvt"><tr><th>अभ्यर्थी</th><td>' + esc(a.name) + "</td></tr><tr><th>परीक्षा</th><td>" + esc(e ? e.name : "") + "</td></tr><tr><th>कुल keystrokes</th><td>" + a.ks + "</td></tr><tr><th>टाइप शब्द</th><td>" + a.words + "</td></tr><tr><th>सही शब्द</th><td>" + a.correct + "</td></tr><tr><th>गलत / छूटे / अतिरिक्त</th><td>" + a.wrong + " / " + a.omitted + " / " + a.extra + "</td></tr><tr><th>कुल weighted गलतियाँ</th><td>" + (a.errors == null ? ((a.full || 0) + (a.half || 0) / 2) : a.errors) + "</td></tr><tr><th>अतिरिक्त penalty</th><td>" + (a.penaltyWords == null ? "—" : a.penaltyWords + " शब्द") + "</td></tr><tr><th>Backspace</th><td>" + a.bsp + " बार</td></tr><tr><th>जमा हुआ</th><td>" + (a.reason === "time" ? "समय पूरा होने पर" : "Submit से") + "</td></tr></table></div>" +
      '<div class="card pad"><h2>Speed ग्राफ़</h2>' + spark((a.samples || []).filter(function (s) { return s[0] > 0; }).map(function (s) { return s[1]; }), ["0:00", JA.fmtTime(a.elapsed)]) + "</div></div>" +
      '<div class="card comparison-card"><div class="card-h"><h2>Detailed Comparison</h2><div class="legend"><i class="l-sub"></i>गलत <i class="l-half"></i>आधी <i class="l-del"></i>छूटा <i class="l-ins"></i>अतिरिक्त</div></div><div class="comparison-grid lang-' + langOf(a.layout) + '"><section><h3>Original Passage</h3><div class="comparison-text original">' + (sideBySide.original || "<em>—</em>") + '</div></section><section><h3>Typed Passage</h3><div class="comparison-text typed">' + (sideBySide.typed || "<em>कुछ टाइप नहीं हुआ।</em>") + '</div></section></div><div class="comparison-legend"><span class="cmp-good">सही</span><span class="cmp-error">गलत / अतिरिक्त</span><span class="cmp-missing">छूटा हुआ</span></div></div>' +
      '<div class="card table-wrap"><div class="card-h"><h2>गलतियों की सूची</h2></div><table class="table lang-' + langOf(a.layout) + '"><thead><tr><th>#</th><th>होना था</th><th>टाइप हुआ</th><th>प्रकार</th></tr></thead><tbody>' +
      (ml.length ? ml.map(function (m, i) { return "<tr><td>" + (i + 1) + "</td><td>" + esc(m.expected) + "</td><td>" + esc(m.typed) + "</td><td>" + TY[m.type] + "</td></tr>"; }).join("") : '<tr><td colspan="4">कोई गलती नहीं 🎉</td></tr>') + "</tbody></table></div>" +
      (a.ahcMarks == null ? "" : (function () { var passageCount = (a.passage || "").trim().split(/\s+/).filter(Boolean).length, typedCount = a.words || 0, omittedCount = a.omitted || 0, fullCount = a.full || 0, markCut = e && e.ahc === "roaro" ? 25 : 10, speedCut = a.ahcSpeedCutoff || 0, allotted = a.min || 0; return '<section class="card pad" style="margin-top:18px;background:#f3f7ff;border:1px solid #d9e5ff"><h2>AHC Qualification Scenario</h2><p>अर्हता के लिए पूरा पैसेज, निर्धारित Net Speed और न्यूनतम अंक—तीनों शर्तें लागू हैं।</p><div class="grid g3"><div class="card kpi"><span>Passage words</span><b>' + passageCount + '</b></div><div class="card kpi"><span>Typed words</span><b>' + typedCount + '</b></div><div class="card kpi"><span>छूटे हुए शब्द</span><b>' + omittedCount + '</b></div></div><p><b>पूरी गलतियाँ:</b> ' + fullCount + ' · <b>प्रति गलती कटौती:</b> 0.10 अंक · <b>प्राप्त अंक:</b> ' + n2(a.ahcMarks) + (e && e.ahc === "roaro" ? "/50" : "/25") + '</p><p><b>Net Speed:</b> ' + n2(a.net) + ' WPM · <b>आवश्यक:</b> ' + speedCut + ' WPM · <b>समय गणना:</b> पूरे निर्धारित ' + allotted + ' मिनट के आधार पर, चाहे आपने पहले Submit किया हो।</p><p><b>Marks cutoff:</b> ' + markCut + (e && e.ahc === "roaro" ? "/50" : "/25") + ' · <b>Result:</b> ' + (a.ahcQualifies ? '<span style="color:#16834a">QUALIFIED — दोनों cutoff clear</span>' : '<span style="color:#c43b3b">NOT QUALIFIED — कम-से-कम एक cutoff clear नहीं</span>') + '</p>' + (e && e.ahc === "groupc" ? '<p><b>Group C नियम:</b> English और Hindi दोनों sections अलग-अलग qualify करना जरूरी है। यह परिणाम केवल इस भाषा के section का है; दूसरे section में भी निर्धारित speed और कम-से-कम 10/25 अंक चाहिए।</p>' : '<p><b>RO/ARO नियम:</b> 25.00 Net WPM और 25/50 अंक दोनों अनिवार्य हैं। आधा पैसेज छोड़ने पर हर छूटा शब्द full mistake गिना जाएगा और अंक कटेंगे।</p>') + '</section>'; })()));
    var pdfBtn=$("errorPdfBtn");if(pdfBtn)pdfBtn.onclick=function(){getActivePlan(function(plan){if(plan){window.print();}else{toast("PDF Error Analysis के लिए Premium या Pro subscription आवश्यक है।");go("#/courses");}});};
    var rankStop=watchLiveRank(function(rows,err){paintLiveRank(err?null:liveTypingRank(rows,a.user,a.layout),err);});
    return {destroy:rankStop};
  };

  /* ---------- mock tests ---------- */
  VIEWS.mocks = function () {
    var ms = mocks(), u0 = user(), at = mockAttempts().filter(function (x) { return u0 ? x.user === u0.id : !x.user; });
    html('<div class="hub-hero card mk"><div><span class="kicker">मॉक टेस्ट</span><h1>असली परीक्षा जैसा मॉक, हर टेस्ट पर All India Rank</h1><p>टाइमर, प्रश्न पैलेट, Mark for Review, नेगेटिव मार्किंग और प्रश्न-वार समीक्षा।</p></div><div class="hub-stats"><div><b>' + ms.length + "</b><span>मॉक</span></div><div><b>" + ms.reduce(function (s, m) { return s + m.qs.length; }, 0) + "</b><span>प्रश्न</span></div><div><b>" + at.length + "</b><span>आपके प्रयास</span></div></div></div>" +
      '<div class="grid g4 sec">' + ms.map(mockCard).join("") + "</div>" +
      (at.length ? '<div class="sec"><div class="sec-head"><h2>आपके पिछले मॉक</h2></div>' + mockTable(at.slice(0, 5)) + "</div>" : ""));
  };
  VIEWS.mock = function (id, entitlementChecked) {
    var m = mock(id); if (!m) return VIEWS.notfound();
    if(!user()&&!guestMockAllowed(m)){html(head("Login आवश्यक है","Guest के लिए हर Mock Test section से केवल एक sample test उपलब्ध है।")+'<div class="card pad lock-box"><h2>बाकी Mock Tests के लिए Login करें</h2><p>Login करने के बाद सभी उपलब्ध Mock Tests बिना paid subscription के खोल सकते हैं।</p><a class="btn btn-p block" href="#/login">Login / Sign up</a><a class="btn btn-g block" href="#/mocks">सभी Mock Tests देखें</a></div>');return;}
    var u = user();
    html(head(esc(m.title), esc(m.en || ""), '<a href="#/">होम</a> / <a href="#/mocks">मॉक टेस्ट</a> / ' + esc(m.title)) +
      '<div class="grid g2 pre"><div class="card pad"><span class="kicker">निर्देश</span><h2>टेस्ट शुरू करने से पहले पढ़ें</h2><div class="kv-band in"><div><span>प्रश्न</span><b>' + m.qs.length + "</b></div><div><span>समय</span><b>" + m.min + " मिनट</b></div><div><span>सही उत्तर</span><b>+" + m.plus + "</b></div><div><span>गलत उत्तर</span><b>−" + m.minus + "</b></div></div>" +
      '<ol class="ins"><li>टाइमर ऊपर दाईं ओर चलेगा। समय पूरा होते ही टेस्ट अपने आप जमा होगा।</li><li>किसी भी प्रश्न पर पैलेट से सीधे जा सकते हैं।</li><li>"Mark for Review" से प्रश्न बाद में देखने के लिए रखें।</li><li>बिना उत्तर वाले प्रश्न पर कोई अंक नहीं कटेगा।</li></ol>' +
      '<div class="legend-pal"><span><i class="p-ans"></i>उत्तर दिया</span><span><i class="p-na"></i>उत्तर नहीं दिया</span><span><i class="p-mk"></i>Review के लिए</span><span><i class="p-nv"></i>नहीं देखा</span></div>' +
      (u ? "" : '<p class="muted small">' + ic("lock") + ' Login करेंगे तो स्कोर आपके नाम से Leaderboard में आएगा। <a href="#/login">Login</a></p>') +
      '<button class="btn btn-p lg block" id="go">' + ic("play") + ' मॉक शुरू करें</button></div><div class="card pad"><h2>इस मॉक के विषय</h2><p class="muted">' + esc(m.tag || "") + '</p><ul class="ticks">' + m.qs.slice(0, 5).map(function (q) { return "<li>" + ic("check") + esc(q[0].length > 70 ? q[0].slice(0, 70) + "…" : q[0]) + "</li>"; }).join("") + "</ul><p class=\"muted small\">और " + Math.max(0, m.qs.length - 5) + " प्रश्न…</p></div></div>");
    $("go").onclick = function () { current = runMock(m); };
  };
  function runMock(m) {
    var u = user(), n = m.qs.length, ans = new Array(n).fill(null), mark = new Array(n).fill(false), seen = new Array(n).fill(false), cur = 0, total = m.min * 60, left = m.min * 60, t0 = Date.now(), done = false, tm = null, deadlineTimer = null;
    document.body.classList.add("testing");
    html('<div class="mock-shell"><div class="t-head"><div class="th-l"><span class="live-tag"><i class="dot"></i> MOCK</span><div><b>' + esc(m.title) + "</b><small>" + esc(u ? u.name : "Guest") + " · " + n + ' प्रश्न</small></div></div><div class="t-timer" id="mt">' + JA.fmtTime(left) + "</div></div>" +
      '<div class="mock-body"><div class="card q-area"><div class="q-top"><span id="qn"></span><span class="muted small">+' + m.plus + " / −" + m.minus + '</span></div><div class="q-text" id="qt"></div><div class="opts" id="qo"></div>' +
      '<div class="q-bar"><button class="btn btn-g" id="prev">' + ic("chev", "flip") + ' पिछला</button><button class="btn btn-g" id="clr">उत्तर हटाएँ</button><button class="btn btn-g mk-btn" id="mrk">Mark for Review</button><button class="btn btn-p" id="nxt">Save & Next ' + ic("chev") + "</button></div></div>" +
      '<aside class="card pal"><div class="pal-h"><b>प्रश्न पैलेट</b><small id="pc"></small></div><div class="pal-grid" id="pg"></div><div class="legend-pal sm"><span><i class="p-ans"></i>उत्तर</span><span><i class="p-na"></i>नहीं</span><span><i class="p-mk"></i>Review</span><span><i class="p-nv"></i>नहीं देखा</span></div><button class="btn btn-p block" id="msub">टेस्ट जमा करें</button></aside></div></div>');
    function draw() {
      seen[cur] = true;
      var q = m.qs[cur];
      $("qn").textContent = "प्रश्न " + (cur + 1) + " / " + n;
      $("qt").textContent = q[0];
      $("qo").innerHTML = q[1].map(function (o, i) { return '<button class="opt' + (ans[cur] === i ? " on" : "") + '" data-i="' + i + '"><i>' + "ABCD"[i] + "</i><span>" + esc(o) + "</span></button>"; }).join("");
      [].forEach.call($("qo").querySelectorAll(".opt"), function (b) { b.onclick = function () { ans[cur] = +this.getAttribute("data-i"); draw(); }; });
      $("pg").innerHTML = m.qs.map(function (_, i) { var c = mark[i] ? "p-mk" : ans[i] != null ? "p-ans" : seen[i] ? "p-na" : "p-nv"; return '<button class="' + c + (i === cur ? " cur" : "") + '" data-i="' + i + '">' + (i + 1) + "</button>"; }).join("");
      [].forEach.call($("pg").querySelectorAll("button"), function (b) { b.onclick = function () { cur = +this.getAttribute("data-i"); draw(); }; });
      $("pc").textContent = ans.filter(function (x) { return x != null; }).length + "/" + n + " हल";
      $("mrk").classList.toggle("on", mark[cur]);
    }
    $("prev").onclick = function () { if (cur > 0) { cur--; draw(); } };
    $("nxt").onclick = function () { if (cur < n - 1) { cur++; draw(); } else draw(); };
    $("clr").onclick = function () { ans[cur] = null; draw(); };
    $("mrk").onclick = function () { mark[cur] = !mark[cur]; if (cur < n - 1 && mark[cur]) cur++; draw(); };
    $("msub").onclick = function () {
      var a = ans.filter(function (x) { return x != null; }).length;
      modal("टेस्ट जमा करें?", "<p>आपने <b>" + a + "</b> प्रश्न हल किए हैं, <b>" + (n - a) + "</b> बाकी हैं। जमा करने के बाद उत्तर नहीं बदल सकते।</p>", "जमा करें", finish);
    };
    function finish(reason) {
      if (done) return; done = true;
      clearInterval(tm); clearTimeout(deadlineTimer);
      document.removeEventListener("visibilitychange", syncMockClock);
      var elapsed = Math.min(total, Math.max(0, (Date.now() - t0) / 1000));
      var right = 0, wrong = 0;
      ans.forEach(function (x, i) { if (x == null) return; if (x === m.qs[i][2]) right++; else wrong++; });
      var score = Math.max(0, right * m.plus - wrong * m.minus);
      var at = { id: uid(), at: new Date().toISOString(), mock: m.id, title: m.title, user: u ? u.id : null, name: u ? u.name : "Guest", ans: ans, right: right, wrong: wrong, skip: n - right - wrong, score: +score.toFixed(2), max: n * m.plus, secs: Math.round(elapsed), reason: reason || "submit" };
      var all = mockAttempts(); all.unshift(at); put("mockAttempts", all.slice(0, 60));
      saveLiveMockAttempt(at).catch(function(err){console.warn("Mock result cloud save failed",err);});
      go("#/mockresult/" + at.id);
    }
    function syncMockClock() {
      if (done) return;
      left = Math.max(0, total - (Date.now() - t0) / 1000);
      var el = $("mt");
      if (el) { el.textContent = JA.fmtTime(left); el.classList.toggle("low", left <= 60); }
      if (left <= 0) finish("time");
    }
    document.addEventListener("visibilitychange", syncMockClock);
    tm = setInterval(syncMockClock, 250);
    deadlineTimer = setTimeout(syncMockClock, total * 1000 + 50);
    draw();
    return { destroy: function () { clearInterval(tm); clearTimeout(deadlineTimer); document.removeEventListener("visibilitychange", syncMockClock); } };
  }
  VIEWS.mockresult = function (id) {
    var a = mockAttempts().filter(function (x) { return x.id === id; })[0]; if (!a) return VIEWS.notfound();
    var m = mock(a.mock), r = mockRank(a), att = a.right + a.wrong;
    html(head("मॉक रिज़ल्ट", esc(a.title) + " · " + fmtDate(a.at), '<a href="#/">होम</a> / <a href="#/mocks">मॉक टेस्ट</a> / रिज़ल्ट', '<div class="ph-act"><a class="btn btn-p" href="#/mock/' + a.mock + '">' + ic("refresh") + ' फिर से दें</a><button class="btn btn-g" onclick="window.print()">' + ic("printer") + " PDF</button></div>") +
      '<div class="res-grid"><div class="card res-main pass"><span>आपका स्कोर</span><b>' + f2(a.score) + "</b><small>/ " + a.max + " अंक</small><em>" + ic("clock") + " " + JA.fmtTime(a.secs) + " में</em></div>" + rankCard(r,null,false) +
      '<div class="kpis"><div class="card kpi ok"><span>सही</span><b>' + a.right + '</b></div><div class="card kpi bad"><span>गलत</span><b>' + a.wrong + '</b></div><div class="card kpi"><span>छोड़े</span><b>' + a.skip + '</b></div><div class="card kpi"><span>Accuracy</span><b>' + (att ? Math.round(a.right * 100 / att) : 0) + '%</b></div><div class="card kpi"><span>नेगेटिव</span><b>−' + f2(a.wrong * (m ? m.minus : 0)) + '</b></div><div class="card kpi"><span>प्रयास</span><b>' + att + "/" + (att + a.skip) + "</b></div></div></div>" +
      (m ? '<div class="card"><div class="card-h"><h2>प्रश्न-वार समीक्षा</h2><div class="legend"><i class="l-ok"></i>सही <i class="l-sub"></i>गलत <i class="l-skip"></i>छोड़ा</div></div><div class="review">' + m.qs.map(function (q, i) {
        var y = a.ans[i], st = y == null ? "skip" : y === q[2] ? "ok" : "bad";
        return '<div class="rq rq-' + st + '"><div class="rq-h"><span>Q' + (i + 1) + "</span><b>" + esc(q[0]) + '</b></div><div class="rq-o">' + q[1].map(function (o, k) { return '<span class="' + (k === q[2] ? "c" : k === y ? "w" : "") + '"><i>' + "ABCD"[k] + "</i>" + esc(o) + "</span>"; }).join("") + "</div></div>";
      }).join("") + "</div></div>" : ""));
  };

  /* ---------- leaderboard ---------- */
  VIEWS.leaderboard = function (kind) {
    kind=kind||"kruti";var isMock=kind==="mock",rows=[],profiles={},stop=function(){},stopProfiles=function(){};
    var tabs=[["kruti","कृतिदेव"],["inscript","मंगल"],["en","English"],["mock","मॉक टेस्ट"]];
    html(head("Live Leaderboard","वास्तविक logged-in students के नतीजे। नया result आते ही सूची update होगी।",'<a href="#/">होम</a> / Leaderboard')+
      '<div class="seg">'+tabs.map(function(x){return '<a href="#/leaderboard/'+x[0]+'" class="'+(x[0]===kind?"on":"")+'">'+x[1]+"</a>";}).join("")+"</div>"+
      '<div class="card pad" id="liveBoard">Live results लोड हो रहे हैं…</div>');
    function draw(err){var el=$("liveBoard");if(!el)return;if(err){el.innerHTML='<div class="empty">Leaderboard database से connect नहीं हो पाया। Firestore rules जाँचें।</div>';return;}
      var best={};rows.filter(function(a){return isMock?!!a.userId:a.layout===kind;}).forEach(function(a){var score=isMock?(a.max?(+a.score||0)/a.max*100:0):(+a.net||0),key=a.userId;if(!best[key]||score>best[key].score)best[key]={name:a.name,score:score,detail:isMock?(a.right+" सही"):(n2(a.accuracy)+"%")};});
      var list=Object.keys(best).map(function(k){var p=profiles[k]||{};best[k].district=p.district||"";best[k].name=p.name||best[k].name;return best[k];}).sort(function(a,b){return b.score-a.score;}).slice(0,50);
      if(!list.length){el.innerHTML='<div class="empty"><p>अभी कोई वास्तविक result नहीं है। Login करके पहला टेस्ट दें।</p><a class="btn btn-p" href="#/exams">टेस्ट शुरू करें</a></div>';return;}
      var unit=isMock?"%":" WPM",top=list.slice(0,3);
      el.innerHTML='<div class="podium">'+[1,0,2].map(function(i){var r=top[i];if(!r)return "";return '<div class="pod p'+(i+1)+'"><span class="av">'+esc(r.name.charAt(0))+'</span><b>'+esc(r.name)+'</b>'+(r.district?'<small>'+esc(r.district)+'</small>':'')+'<em>'+n2(r.score)+unit+'</em><div class="pod-bar"><span>'+(i+1)+'</span></div></div>';}).join("")+'</div>'+
      '<div class="card table-wrap"><table class="table board"><thead><tr><th>रैंक</th><th>नाम</th><th>'+(isMock?"स्कोर":"Net speed")+'</th><th>'+(isMock?"सही":"Accuracy")+'</th></tr></thead><tbody>'+
      list.map(function(r,i){return '<tr><td><span class="rank r'+(i+1)+'">'+(i+1)+'</span></td><td>'+esc(r.name)+(r.district?'<small class="muted" style="display:block">'+esc(r.district)+'</small>':'')+'</td><td><b>'+n2(r.score)+'</b>'+unit+'</td><td>'+r.detail+'</td></tr>';}).join("")+'</tbody></table></div><p class="muted small">Live · वास्तविक परिणामों से स्वतः अपडेट</p>';
    }
    stop=watchLiveCollection(isMock?"typing_site_mock_attempts":"typing_site_attempts",function(data,err){rows=data;draw(err);});stopProfiles=watchLiveCollection("typing_site_public_profiles",function(data,err){profiles={};if(!err)(data||[]).forEach(function(p){profiles[p.userId||p.id]=p;});draw(err||null);});
    return {destroy:function(){stop();stopProfiles();}};
  };

  /* ---------- learn ---------- */
  VIEWS.learn = function (lay) {
    lay = lay || "kruti";
    var done = get("lessons", {});
    html(head("Learn Typing", "होम रो से शुरू करके पूरे कीबोर्ड तक। हर पाठ छोटा है और स्क्रीन पर कीबोर्ड दिखता है।", '<a href="#/">होम</a> / Learn Typing') +
      layoutTabs(lay, "#/learn/", true) +
      '<div class="grid g3 lessons">' + LESSONS[lay].map(function (ls, i) {
        var d = done[lay + i];
        return '<a class="card lesson" href="#/lesson/' + lay + "/" + i + '"><span class="num">' + (i + 1) + "</span><div><b>" + esc(ls[0]) + '</b><small class="lang-' + langOf(lay) + '">' + esc(target(lay, ls[1]).slice(0, 46)) + "…</small></div>" + (d ? '<span class="badge ok">' + ic("check") + d.toFixed(0) + " WPM</span>" : '<span class="badge">शुरू करें</span>') + "</a>";
      }).join("") + "</div>" +
      '<div class="card pad tips"><h2>' + ic("target") + ' उँगलियों की सही जगह</h2><p>बाएँ हाथ की उँगलियाँ <b>A S D F</b> पर और दाएँ हाथ की <b>J K L ;</b> पर रखें। F और J पर उभरे निशान से बिना देखे जगह मिल जाती है। अंगूठा Space पर रहे। हर key दबाने के बाद उँगली वापस होम रो पर लाएँ।</p></div>');
  };
  function target(lay, raw) {
    if (lay === "kruti") return raw.split(" ").map(JA.krutiToUnicode).join(" ");
    if (lay === "inscript") return raw.split("").map(function (c) { return JA.INSCRIPT[c] || c; }).join("").normalize("NFC");
    return raw;
  }
  VIEWS.lesson = function (lay, n) {
    var ls = LESSONS[lay] && LESSONS[lay][+n]; if (!ls) return VIEWS.notfound();
    var text = (target(lay, ls[1]) + " ").repeat(3).trim();
    html(head("पाठ " + (+n + 1) + ": " + esc(ls[0]), LAYOUT_FULL[lay] + " · नीचे दिखे अक्षर टाइप करें। रंग से तुरंत पता चलेगा कि सही है या गलत।", '<a href="#/learn/' + lay + '">टाइपिंग सीखें</a> / पाठ ' + (+n + 1)) +
      '<div class="test-shell lesson-shell lang-' + langOf(lay) + '"><div class="t-main"><div class="passage" id="passage"></div><textarea id="ta" placeholder="यहाँ टाइप करें…"></textarea><div class="t-bar"><span id="hint">Speed: <b id="sp">0</b> WPM · गलत: <b id="wr">0</b></span><a class="btn btn-g" href="#/learn/' + lay + '">सभी पाठ</a><button class="btn btn-p" id="sub">पाठ पूरा करें</button></div></div><div class="kb" id="kb"></div></div>');
    var kb = keyboard($("kb"), lay), upd;
    var eng = new JA.Engine({ passage: text, mode: lay, minutes: 5, backspace: true, onKey: kb.onKey,
      onTick: function (left, l) { $("sp").textContent = Math.round(l.gross); },
      onUpdate: function (l) { upd(l, true); $("wr").textContent = l.wrongLive; if (l.current >= eng.pWords.length) eng.finish("done"); },
      onFinish: function (r) {
        var d = get("lessons", {}); d[lay + n] = Math.max(d[lay + n] || 0, r.net); put("lessons", d);
        $app.querySelector(".t-bar").innerHTML = "<span>" + ic("check") + " पाठ पूरा · Net " + r.net.toFixed(1) + " WPM · Accuracy " + r.accuracy.toFixed(0) + '%</span><a class="btn btn-g" href="#/lesson/' + lay + "/" + n + '">दोबारा</a>' + (LESSONS[lay][+n + 1] ? '<a class="btn btn-p" href="#/lesson/' + lay + "/" + (+n + 1) + '">अगला पाठ</a>' : '<a class="btn btn-p" href="#/typing">टेस्ट दें</a>');
      } });
    upd = JA.renderPassage($("passage"), eng); eng.attach($("ta")); upd(eng.live(), true);
    $("sub").onclick = function () { eng.finish("submit"); };
    setTimeout(function () { $("ta").focus(); }, 60);
    return { destroy: function () { eng.destroy(); } };
  };
  function keyboard(el, lay) {
    var ROWS = [["`1234567890-=", "Backquote Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal"],
      ["qwertyuiop[]\\", "KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight Backslash"],
      ["asdfghjkl;'", "KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote"],
      ["zxcvbnm,./", "KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash"]];
    var SH = { "`": "~", "1": "!", "2": "@", "3": "#", "4": "$", "5": "%", "6": "^", "7": "&", "8": "*", "9": "(", "0": ")", "-": "_", "=": "+", "[": "{", "]": "}", "\\": "|", ";": ":", "'": "\"", ",": "<", ".": ">", "/": "?" };
    var shift = false;
    function draw() {
      var h = "";
      ROWS.forEach(function (r, ri) {
        var codes = r[1].split(" "); h += '<div class="r">';
        if (ri === 1) h += '<div class="k w15" data-c="Tab">tab</div>'; if (ri === 2) h += '<div class="k w18" data-c="CapsLock">caps</div>'; if (ri === 3) h += '<div class="k w22" data-c="ShiftLeft">shift</div>';
        r[0].split("").forEach(function (ch, i) {
          var c = shift ? (SH[ch] || ch.toUpperCase()) : ch, u = lay === "en" ? "" : JA.keyLabel(lay, c);
          h += '<div class="k' + (/Key[FJ]/.test(codes[i]) ? " home" : "") + '" data-c="' + codes[i] + '"><i>' + esc(c) + "</i>" + (u && u !== c ? "<u>" + esc(u) + "</u>" : "") + "</div>";
        });
        if (ri === 0) h += '<div class="k w15" data-c="Backspace">⌫</div>'; if (ri === 2) h += '<div class="k w18" data-c="Enter">enter</div>'; if (ri === 3) h += '<div class="k w22" data-c="ShiftRight">shift</div>';
        h += "</div>";
      });
      el.innerHTML = h + '<div class="r"><div class="k space" data-c="Space">space</div></div>';
    }
    draw();
    return { onKey: function (e, down) {
      if (e.key === "Shift" && shift !== down) { shift = down; draw(); }
      var k = el.querySelector('[data-c="' + e.code + '"]'); if (k) k.classList.toggle("dn", down);
    } };
  }

  /* ---------- dashboard ---------- */
  VIEWS.dashboard = VIEWS.history = function () {
    var u = user();
    if (!u) return VIEWS.login("dashboard");
    var list = attempts().filter(function (a) { return a.user === u.id; }), ml = mockAttempts().filter(function (a) { return a.user === u.id; });
    var best = list.slice().sort(function (a, b) { return b.net - a.net; })[0], bestM = ml.slice().sort(function (a, b) { return b.score / b.max - a.score / a.max; })[0];
    var avg = list.length ? list.reduce(function (s, a) { return s + a.net; }, 0) / list.length : 0;
    var lessons = get("lessons", {}), today = new Date().toDateString();
    var tToday = list.some(function (a) { return new Date(a.at).toDateString() === today; }), mToday = ml.some(function (a) { return new Date(a.at).toDateString() === today; });
    var days = {}; list.concat(ml).forEach(function (a) { days[new Date(a.at).toDateString()] = 1; });
    var streak = 0, d = new Date(); if (!days[d.toDateString()]) d.setDate(d.getDate() - 1); while (days[d.toDateString()]) { streak++; d.setDate(d.getDate() - 1); }
    var trend = list.slice(0, 10).reverse().map(function (a) { return a.net; });
    var goalPct = ((tToday ? 1 : 0) + (mToday ? 1 : 0)) * 50;
    html('<div class="dash-hero card"><div class="dh-l"><span class="av big">' + esc(u.name.charAt(0)) + '</span><div><small>नमस्ते,</small><h1>' + esc(u.name) + "</h1><p>" + (u.admin ? '<span class="badge">Admin</span> <a class="lnk" href="#/admin">Admin Panel ' + ic("arrow") + "</a>" : "आज का अभ्यास पूरा करें और अपनी रैंक सुधारें।") + '</p></div></div><div class="dh-goal"><div class="ring" style="--p:' + goalPct + '"><b>' + goalPct + '%</b></div><div><b>आज का लक्ष्य</b><span class="' + (tToday ? "ok" : "") + '">' + ic("check") + " 1 टाइपिंग टेस्ट</span><span class=\"" + (mToday ? "ok" : "") + '">' + ic("check") + ' 1 मॉक टेस्ट</span></div></div><a class="btn btn-g sm" href="#/profile">मेरी Profile</a><button class="btn btn-g sm" id="out">' + ic("logout") + " Logout</button></div>" +
      '<div class="card pad" id="districtPrompt" style="display:none;margin:14px 0"><b>अपना जिला जोड़ें</b><p class="muted small">Leaderboard पर आपके नाम के नीचे जिला दिखाने के लिए Profile अपडेट करें।</p><a class="btn btn-p sm" href="#/profile">जिला जोड़ें / Update करें</a></div><div class="grid g6 kpis"><div class="card kpi"><span>टाइपिंग टेस्ट</span><b>' + list.length + '</b></div><div class="card kpi"><span>Best net speed</span><b>' + (best ? n2(best.net) : "—") + '</b></div><div class="card kpi"><span>औसत speed</span><b>' + (list.length ? n2(avg) : "—") + '</b></div><div class="card kpi"><span>मॉक दिए</span><b>' + ml.length + '</b></div><div class="card kpi"><span>Best AIR</span><b id="dashBestAir">' + (best ? "लोड हो रही है…" : "—") + '</b></div><div class="card kpi"><span>' + ic("flame") + ' Streak</span><b>' + streak + " दिन</b></div></div>" +
      '<div class="grid g2-1"><div class="card pad"><div class="sec-head sm"><h2>Net speed प्रगति</h2><span class="muted small">पिछले ' + trend.length + " टेस्ट</span></div>" + spark(trend, ["पहला", "नया"]) + '</div><div class="card pad"><h2>पाठ प्रगति</h2>' + ["kruti", "inscript", "en"].map(function (l) { var c = LESSONS[l].filter(function (_, i) { return lessons[l + i]; }).length; return '<div class="prog-row"><span>' + LAYOUT[l] + "</span><div class=\"bar\"><i style=\"width:" + (c / LESSONS[l].length * 100) + '%"></i></div><b>' + c + "/" + LESSONS[l].length + "</b></div>"; }).join("") + '<a class="btn btn-g sm" href="#/learn">पाठ जारी रखें</a></div></div>' +
      '<div class="grid g3 sec"><a class="card tool" href="#/daily"><span class="q-ic hot">' + ic("zap") + '</span><b>Daily Live</b><p>आज का पैसेज, आज की रैंक।</p></a><a class="card tool" href="#/mocks"><span class="q-ic">' + ic("clip") + "</span><b>मॉक टेस्ट</b><p>" + (bestM ? "आपका best: " + f2(bestM.score) + "/" + bestM.max : "पहला मॉक दें") + '</p></a><a class="card tool" href="#/leaderboard"><span class="q-ic">' + ic("trophy") + "</span><b>Leaderboard</b><p>देखें आप कहाँ हैं।</p></a></div>" +
      '<div class="sec"><div class="sec-head"><h2>मेरे टाइपिंग नतीजे</h2></div>' + historyTable(list.slice(0, 10)) + '</div>' + (C.simple ? "" : '<div class="sec"><div class="sec-head"><h2>मेरे मॉक नतीजे</h2></div>' + mockTable(ml.slice(0, 10)) + "</div>"));
    var profileDb=liveDb();if(profileDb&&window.JA_AUTH&&window.JA_AUTH.currentUser){profileDb.collection("typing_site_users").doc(u.id).get().then(function(doc){var p=doc.exists?doc.data()||{}:{};var prompt=$("districtPrompt");if(prompt&&!String(p.district||"").trim())prompt.style.display="block";}).catch(function(err){console.warn("District profile check failed",err);});}var batchShortcut=document.createElement("div");batchShortcut.className="sec";batchShortcut.innerHTML='<div class="sec-head"><h2>My Batches</h2><a class="btn btn-p sm" href="#/batches">Open My Batches '+ic("arrow")+'</a></div><p class="muted small">Approved paid courses और उनके study material एक जगह देखें।</p>';if($app)$app.appendChild(batchShortcut);
    var courseDb=liveDb(), courseHost=document.createElement("div"); courseHost.className="sec"; courseHost.innerHTML='<div class="sec-head"><h2>मेरे Courses</h2></div><div class="card pad" id="myCourseAccess">Approved courses लोड हो रहे हैं…</div>'; var dashMain=$app; if(dashMain)dashMain.appendChild(courseHost);
    if(u.admin){var adminCourseEl=$("myCourseAccess");if(adminCourseEl)adminCourseEl.innerHTML='<div class="notice-ok">Admin Access सक्रिय है — सभी Paid Courses के लिए approval की जरूरत नहीं है।</div><a class="btn btn-p sm" href="#/batches">Paid Batches खोलें</a>';}else if(courseDb)courseDb.collection("typing_site_course_access").where("userId","==",u.id).get().then(function(snap){var el=$("myCourseAccess");if(!el)return;var rows=snap.docs.map(function(d){return d.data()||{};}).filter(function(x){return x.status==="active";});el.innerHTML=rows.length?'<ul class="ticks">'+rows.map(function(x){return '<li>'+ic("check")+esc(x.courseTitle||x.courseId)+' · Active</li>';}).join("")+'</ul>':'अभी कोई course approve नहीं हुआ है। Enrollment के लिए Pricing देखें।';}).catch(function(){var el=$("myCourseAccess");if(el)el.textContent="Course access अभी लोड नहीं हो सका।";});
    $("out").onclick = function () { if (window.JA_AUTH) window.JA_AUTH.signOut().then(function () { put("session", null); toast("आप logout हो गए"); go("#/"); }).catch(function () { toast("Logout नहीं हो पाया"); }); else { put("session", null); go("#/"); } };
    var dashRankStop=watchLiveRank(function(rows,err){var el=$("dashBestAir");if(!el)return;var rr=err?null:liveTypingRank(rows,u.id,best?best.layout:"en");el.textContent=rr?"#"+inr(rr.rank):"—";});
    return {destroy:dashRankStop};
  };


  /* ---------- paid course batches ---------- */
  VIEWS.batches = function(){
    var u=user();if(!u)return VIEWS.login("batches");
    var admin=!!(u.role==="owner"||hasAdminPermission(u,"content"));
    html(head("My Batches",admin?"Admin Content Access · सभी Paid Courses के batches.":"आपके approved paid courses और course-wise study material.",'<a href="#/dashboard">Dashboard</a> / My Batches')+'<div id="myBatchesRoot" class="grid g2"><div class="card pad">Paid batches लोड हो रहे हैं…</div></div>');
    var db=liveDb(),root=$("myBatchesRoot");if(!db||!root){if(root)root.textContent="Firebase connection उपलब्ध नहीं है।";return;}
    var subscriptionHost=null;
    function renderSubscriptionCard(x){
      var pro=x.planId==="pro",weekly=passages().filter(function(p){return p.custom===true&&Array.isArray(p.exams)&&p.exams.indexOf("paid-c1")>=0;});
      var weekNo=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,1).getTime())/604800000),wp=weekly.length?weekly[weekNo%weekly.length]:null;
      var weeklyLink=wp?'<a class="btn btn-g sm" href="#/test/paid-c1~'+encodeURIComponent(wp.id)+'~'+(wp.lang==="en"?"en":"inscript")+'">इस सप्ताह का नया Passage शुरू करें</a>':'<span class="muted small">नया weekly passage जल्द उपलब्ध होगा।</span>';
      return '<section class="card pad" style="grid-column:1/-1"><h2>My Subscription</h2><span class="badge ok">'+esc(x.planTitle||x.planId)+' · Active</span><p>Valid till: <b>'+esc(x.expiresAt||"—")+'</b></p><div class="grid g2 sec"><div><b>Included features</b><ul class="ticks"><li>'+ic("check")+'सभी Typing Tests और Keyboard Layouts</li><li>'+ic("check")+'सभी Mock Tests और Rank</li><li>'+ic("check")+'गलतियों का PDF विश्लेषण</li><li>'+ic("check")+'हर हफ़्ते नया Passage</li>'+(pro?'<li>'+ic("check")+'Court Clerk Special Pack</li><li>'+ic("check")+'Progress Report</li>':"")+'</ul><p><b>Weekly Passage</b></p>'+weeklyLink+'</div>'+(pro?'<div><b>Pro Special Updates</b><p><a class="btn btn-p sm" href="https://t.me/+mpmb6UOz4XAwM2Q1" target="_blank" rel="noopener">Join Telegram Updates</a></p><a class="btn btn-g sm" href="#/progress-report">Open Pro Progress Report</a></div>':'<div><b>Premium Tools</b><p><a class="btn btn-g sm" href="#/dashboard">View typing progress</a></p></div>')+'</div></section>';
    }
    function renderGroups(groups){
      if(!groups.length){root.innerHTML='<div class="card pad">अभी इस course में कोई content प्रकाशित नहीं है। Admin Panel → Batch Content से सामग्री जोड़ें।</div>';return;}
      root.innerHTML=(subscriptionHost||"")+(admin?'<div class="notice-ok" style="grid-column:1/-1">Admin के लिए approval आवश्यक नहीं है। सभी paid course content यहाँ उपलब्ध है।</div>':"")+groups.map(function(g){var sections={};g.items.sort(function(a,b){return (+a.order||0)-(+b.order||0);}).forEach(function(x){var k=x.sectionTitle||"General";(sections[k]||(sections[k]=[])).push(x);});return '<section class="card pad"><h2>'+esc(g.access.courseTitle||g.access.courseId)+'</h2><span class="badge ok">'+(admin?"Admin Access":"Active Access")+'</span>'+Object.keys(sections).map(function(k){return '<div class="sec"><h3>'+esc(k)+'</h3>'+sections[k].map(function(x){var href=x.url||"",label=x.type==="pdf"?"PDF खोलें":x.type==="video"?"Video देखें":x.type==="link"?"Open Link":"पढ़ें";var action=x.type==="typing-test"&&x.testId?'<a class="btn btn-p sm" href="#/test/'+encodeURIComponent(x.testId)+'">टेस्ट शुरू करें</a>':(href?'<a class="btn btn-g sm" href="'+esc(href)+'" target="_blank" rel="noopener">'+label+'</a>':"");return '<article class="card pad" style="margin:7px 0"><b>'+esc(x.title)+'</b>'+(x.description?'<p>'+esc(x.description)+'</p>':"")+action+'</article>';}).join("")+'</div>';}).join("")+'</section>';}).join("");
    }
    function loadFor(active){
      if(!active.length){root.innerHTML=(subscriptionHost||"")+'<div class="card pad">अभी कोई active paid batch नहीं है। Course approval के बाद यहाँ सामग्री दिखेगी। <a class="btn btn-p sm" href="#/courses">Paid Courses देखें</a></div>';return;}
      function builtInCourseTests(a){
        var examId="paid-"+String(a.courseId||"").replace(/^c/,"c"),ex=exam(examId);
        if(!ex)return [];
        return passages().filter(function(p){return p.custom===true&&Array.isArray(p.exams)&&p.exams.indexOf(examId)>=0;}).map(function(p,index){
          var layout=p.lang==="en"?"en":"inscript";
          return {id:"builtin-"+p.id,courseId:a.courseId,type:"typing-test",title:p.title,sectionTitle:p.lang==="en"?"English Typing Tests":"Hindi Typing Tests",description:"500 शब्द · 10 मिनट",testId:examId+"~"+p.id+"~"+layout,order:index+1,active:true,builtIn:true};
        });
      }
      Promise.all(active.map(function(a){
        return db.collection("typing_site_course_content").where("courseId","==",a.courseId).where("active","==",true).get().then(function(q){
          var items=q.docs.map(function(d){return Object.assign({id:d.id},d.data()||{});});
          var existing={};items.forEach(function(x){if(x.testId)existing[x.testId]=true;});
          builtInCourseTests(a).forEach(function(x){if(!existing[x.testId])items.push(x);});
          return {access:a,items:items};
        }).catch(function(e){
          var built=builtInCourseTests(a);
          if(built.length)return {access:a,items:built};
          throw e;
        });
      })).then(renderGroups).catch(function(e){root.textContent="Batch content लोड नहीं हुआ: "+(e.code||e.message)+" · Admin का Content permission और Firestore rules जाँचें।";});
    }
    if(admin){
      db.collection("typing_site_courses").get().then(function(snap){
        var courses=snap.docs.map(function(d){var x=d.data()||{};return {courseId:d.id,courseTitle:x.title||x.t||d.id};});
        if(!courses.length)courses=allCourses().filter(function(x){return x.active!==false;}).map(function(x){return {courseId:x.id,courseTitle:x.t};});
        loadFor(courses);
      }).catch(function(e){root.textContent="Paid course list लोड नहीं हुई: "+(e.code||e.message);});
    }else{
      var activePlan=null;db.collection("typing_site_subscriptions").doc(u.id).get().then(function(doc){if(doc.exists){var sub=doc.data()||{};if(sub.status==="active"&&Date.parse(sub.expiresAt||"")>Date.now()&&["premium","pro"].indexOf(sub.planId)>=0){activePlan=sub;subscriptionHost=renderSubscriptionCard(sub);}}}).catch(function(e){console.warn("Subscription lookup failed",e);}).then(function(){return db.collection("typing_site_course_access").where("userId","==",u.id).get();}).then(function(snap){var active=snap.docs.map(function(d){return Object.assign({id:d.id},d.data()||{});}).filter(function(x){return x.status==="active";});if(activePlan){var ids=active.map(function(x){return x.courseId;});var entitled=["c1"];if(activePlan.planId==="pro")entitled.push("c2");entitled.forEach(function(cid){if(ids.indexOf(cid)<0)active.push({id:"subscription-"+u.id+"-"+cid,userId:u.id,courseId:cid,courseTitle:cid==="c1"?"Premium Typing Master Course":"Pro Court Clerk Special Pack",status:"active",subscription:true});});}loadFor(active);}).catch(function(e){root.textContent="Course access लोड नहीं हुआ: "+(e.code||e.message);});
    }
  };
  /* ---------- jobs ---------- */
  VIEWS.jobs = function (cat) {
    cat = cat || "सभी";
    var cats = ["सभी", "राज्य", "केंद्र", "कोर्ट", "पुलिस"];
    var list = jobs().filter(function (j) { return cat === "सभी" || j.cat === cat; });
    html(head("जॉब अलर्ट", "नई भर्तियाँ, एडमिट कार्ड और रिज़ल्ट। हर भर्ती के साथ उसकी टाइपिंग तैयारी का लिंक।", '<a href="#/">होम</a> / जॉब अलर्ट') +
      '<div class="seg">' + cats.map(function (c) { return '<a href="#/jobs/' + encodeURIComponent(c) + '" class="' + (c === cat ? "on" : "") + '">' + c + "</a>"; }).join("") + "</div>" +
      '<div class="grid g2-1"><div class="job-list big">' + (list.map(jobRow).join("") || '<div class="empty"><p>इस श्रेणी में अभी कोई सूचना नहीं।</p></div>') + '</div><div class="card pad"><h2>' + ic("bell") + ' Notice Board</h2><ul class="notice-list">' + notices().slice(0, 6).map(function (n) { return '<li><span class="badge">' + esc(n.tag) + "</span><p>" + esc(n.t) + "</p><time>" + fmtDate(n.d) + "</time></li>"; }).join("") + "</ul></div></div>" +
      "");
  };
  VIEWS.job = function (id) {
    var j = jobs().filter(function (x) { return x.id === id; })[0]; if (!j) return VIEWS.notfound();
    var e = exam(j.exam);
    var detailRows=Array.isArray(j.details)&&j.details.length?j.details:[{title:"महत्वपूर्ण तिथियां",content:j.dates||"तिथियां Admin Panel से अपडेट होंगी।"},{title:"आवेदन शुल्क",content:"आधिकारिक सूचना के अनुसार। विवरण Admin Panel से अपडेट करें।"},{title:"आयु सीमा",content:"आधिकारिक सूचना के अनुसार। विवरण Admin Panel से अपडेट करें।"},{title:"कुल पद",content:j.vacancies||"विवरण Admin Panel से अपडेट करें।"},{title:"शैक्षणिक योग्यता",content:j.q||"विवरण Admin Panel से अपडेट करें।"},{title:"चयन प्रक्रिया",content:"आधिकारिक भर्ती अधिसूचना के अनुसार।"},{title:"परीक्षा पैटर्न",content:"आधिकारिक सूचना के अनुसार।"},{title:"सिलेबस",content:"आधिकारिक सूचना के अनुसार।"},{title:"आवेदन कैसे करें",content:"आवेदन प्रक्रिया की जानकारी Admin Panel से अपडेट करें।"},{title:"महत्वपूर्ण लिंक",content:"आवश्यक लिंक और अपडेट Admin Panel से जोड़ें।"}];
    html(JOB_INFO_STYLES + head(esc(j.t), esc(j.org), '<a href="#/">होम</a> / <a href="#/jobs">जॉब अलर्ट</a> / ' + esc(j.t)) +
      (j.sample ? '<div class="notice-warn">' + ic("info") + "<span>यह नमूना सूचना है। विवरण Admin Panel से अपडेट करें।</span></div>" : "") +
      '<div class="grid g2-1"><div class="card pad"><table class="table kvt"><tr><th>पद</th><td>' + esc(j.t) + "</td></tr><tr><th>विभाग</th><td>" + esc(j.org) + "</td></tr><tr><th>श्रेणी</th><td>" + esc(j.cat) + "</td></tr><tr><th>योग्यता</th><td>" + esc(j.q) + "</td></tr>" + (j.vacancies ? "<tr><th>कुल पद</th><td>"+esc(j.vacancies)+"</td></tr>" : "") + (j.pay ? "<tr><th>वेतन</th><td>"+esc(j.pay)+"</td></tr>" : "") + (j.noticeType ? "<tr><th>नोटिस</th><td>"+esc(j.noticeType)+"</td></tr>" : "") + "<tr><th>स्थिति</th><td>" + esc(j.st) + "</td></tr><tr><th>आवेदन की तारीखें</th><td>" + esc(j.dates || "Admin Panel से अपडेट करें") + "</td></tr></table>" +
      '<section class="ja-more-info"><h2>अधिक जानकारी</h2><div class="ja-info-accordion">' + detailRows.map(function(s,i){return '<details class="ja-info-item"><summary>' + esc(s.title||"जानकारी") + '</summary><div class="ja-info-body">' + esc(s.content||"").replace(/\n/g,"<br>") + '</div></details>';}).join("") + '</div></section></div>' +
      '<div class="card pad prep"><h2>' + ic("target") + " इस भर्ती की तैयारी</h2>" + (e ? "<p>" + esc(e.about) + '</p><a class="btn btn-p block" href="#/exam/' + e.id + '">' + ic("keyboard") + " टाइपिंग टेस्ट दें</a>" : "") + '<a class="btn btn-g block" href="#/mocks">' + ic("clip") + " मॉक टेस्ट दें</a></div></div>");
  };
  VIEWS.notices = function (category) {
    var categories = ["Latest Vacancy","Admit Card","Results","Syllabus","Answer Key","Admission","Certificate Download"];
    var rows = notices().filter(function(n){return n.status!=="draft";});
    function norm(v){return String(v||"").toLowerCase().replace(/[^a-z0-9]+/g,"");}
    function categoryRows(c){var a=rows.filter(function(n){return norm(n.category||n.tag||"")===norm(c);});if(c==="Results")a.sort(function(x,y){return String(y.d||"").localeCompare(String(x.d||""));});return c==="Results"?a.slice(0,10):a;}
    var selected = category ? categories.filter(function(c){return norm(c)===norm(category);})[0] : "";
    var shown = selected ? categoryRows(selected) : rows;
    var tiles = categories.map(function(c){
      var count = categoryRows(c).length;
      return '<a class="card pad" href="#/notices/' + encodeURIComponent(c) + '" style="text-decoration:none;display:flex;align-items:center;justify-content:space-between;gap:12px"><span><b>' + esc(c) + '</b><small style="display:block;color:var(--muted);margin-top:5px">सूचनाएँ और अपडेट</small></span><span class="badge">' + count + '</span></a>';
    }).join("");
    var items = shown.map(function(n){var title=esc(n.title||n.t||"सूचना"),body=esc(n.excerpt||n.t||n.content||"");return n.kind==="article"&&n.id?'<a class="card pad" href="#/notice/' + encodeURIComponent(n.id) + '" style="text-decoration:none"><span class="badge">' + esc(n.category||n.tag||"Notice") + '</span><h2>' + title + '</h2><p>' + body + '</p><small>' + fmtDate(n.d) + " · " + esc(n.author||"JobAlerT Official") + "</small></a>" : '<div class="card pad"><span class="badge">' + esc(n.category||n.tag||"Notice") + '</span><h3>' + title + '</h3><p>' + body + '</p><time>' + fmtDate(n.d) + '</time></div>';}).join("");
    html(head(selected||"Notices & Updates", selected ? selected + " की नवीनतम सूचनाएँ।" : "UP और Central Government की ताज़ा सूचनाएँ।", '<a href="#/">होम</a> / <a href="#/notices">Notices</a>' + (selected ? " / " + esc(selected) : "")) +
      '<div class="grid g3" style="margin-bottom:22px">' + tiles + '</div>' +
      (selected ? '<p><a class="lnk" href="#/notices">← सभी Notices देखें</a></p>' : '') +
      '<div class="grid g2">' + (items || '<div class="empty"><p>इस सेक्शन में अभी कोई सूचना प्रकाशित नहीं है। Admin Panel से category चुनकर सूचना publish करें।</p></div>') + '</div>');
  };
  VIEWS.notice = function(id){
    var n=notices().filter(function(x){return x.id===id&&x.status!=="draft";})[0];
    if(!n){VIEWS.notfound();return;}
    var paragraphs=String(n.content||n.t||"").split(String.fromCharCode(10)+String.fromCharCode(10)).map(function(p){return "<p>"+esc(p).replace(/\n/g,"<br>")+"</p>";}).join("");
    html(head(esc(n.title||n.t),esc(n.excerpt||""), '<a href="#/">होम</a> / <a href="#/notices">Articles</a> / Article') + '<article class="card pad" style="max-width:850px;margin:auto">' + (n.image?'<img src="' + esc(n.image) + '" alt="' + esc(n.title||"Article") + '" style="width:100%;max-height:420px;object-fit:cover;border-radius:12px;margin-bottom:18px">':"") + '<div class="muted small">' + esc(n.author||"JobAlerT Official") + " · " + fmtDate(n.d) + "</div>" + paragraphs + "</article>");
  };

  /* ---------- courses ---------- */
  var EXTRA_COURSES = [];
  var COURSE_OVERRIDES = {};
  function normalizeCourse(id,x){x=x||{};return {id:id,t:x.title||x.t||"",sub:x.sub||"",price:+x.price||0,mrp:+x.mrp||+x.price||0,icon:x.icon||"award",f:Array.isArray(x.features)?x.features:(Array.isArray(x.f)?x.f:[]),active:x.active!==false};}
  function allCourses(){
    var base=COURSES.map(function(c){var o=COURSE_OVERRIDES[c.id];return o?Object.assign({},c,normalizeCourse(c.id,o),{hot:c.hot}):c;});
    return base.concat(EXTRA_COURSES||[]);
  }
  VIEWS.courses = function () {
    var db=liveDb();
    function draw(){html(head("कोर्स और प्लान", "अपनी परीक्षा के हिसाब से पैक चुनें। शुरुआत हमेशा मुफ़्त।", '<a href="#/">होम</a> / कोर्स')+
      '<div class="grid g4 courses">'+allCourses().filter(function(c){return c.active!==false;}).map(function(c){return '<div class="card course'+(c.hot?" hot":"")+'">'+(c.hot?'<span class="ribbon">बेस्टसेलर</span>':"")+'<span class="ec-ic">'+ic(c.icon)+'</span><b>'+esc(c.t)+'</b><small>'+esc(c.sub)+'</small><ul class="ticks">'+(c.f||[]).map(function(x){return "<li>"+ic("check")+esc(x)+"</li>";}).join("")+'</ul><div class="c-price"><b>₹'+c.price+'</b><s>₹'+c.mrp+'</s>'+(c.mrp>c.price?'<em>'+Math.round(100-c.price*100/c.mrp)+'% छूट</em>':"")+'</div><a class="btn btn-p block" href="#/enroll/'+encodeURIComponent(c.id)+'">Request for Enrollment</a></div>';}).join("")+'</div><div class="sec"><div class="sec-head center"><div><span class="kicker">प्लान</span><h2>सब्सक्रिप्शन</h2></div></div><div class="grid g3 plans">'+planCards()+'</div></div>');}
    if(db){db.collection("typing_site_courses").get().then(function(snap){COURSE_OVERRIDES={};EXTRA_COURSES=[];snap.docs.forEach(function(d){var data=d.data()||{};if(COURSES.some(function(c){return c.id===d.id;})){COURSE_OVERRIDES[d.id]=data;}else{var c=normalizeCourse(d.id,data);if(c.active)EXTRA_COURSES.push(c);}});draw();}).catch(function(err){console.warn("Course catalog unavailable",err);draw();});}else draw();
  };

  /* ---------- course enrollment ---------- */
  VIEWS.enroll = function (courseId) {
    var u=user(), c=allCourses().filter(function(x){return x.id===courseId;})[0], db=liveDb();
    if(!u){toast("Enrollment के लिए पहले Login करें");go("#/login");return;} if(u.admin){html(head("Admin Course Access","Admin खाते के लिए सभी Paid Courses स्वतः उपलब्ध हैं।",'<a href="#/courses">Courses</a> / Admin Access')+'<div class="card pad" style="max-width:680px;margin:18px auto"><div class="notice-ok">आप Admin के रूप में लॉगिन हैं। आपको payment, UTR या approval request भेजने की जरूरत नहीं है।</div><a class="btn btn-p block" href="#/batches">सभी Paid Batches खोलें</a></div>');return;}
    function renderCourse(course){
      if(!course||course.active===false){VIEWS.notfound();return;}
      html(head("Course Enrollment","भुगतान का विवरण भरकर आवेदन भेजें। Admin की मंजूरी के बाद course access मिलेगा।",'<a href="#/">होम</a> / <a href="#/courses">Courses</a> / Enrollment')+
        '<div class="card pad" style="max-width:680px;margin:18px auto"><div class="course-enroll-head"><span class="ec-ic">'+ic(course.icon||"award")+'</span><div><h2>'+esc(course.t)+'</h2><p class="muted">'+esc(course.sub||"")+'</p><b class="c-price">₹'+course.price+'</b></div></div><div class="notice-warn" style="margin:14px 0">भुगतान करने के बाद सही UTR / Transaction ID दर्ज करें। Admin भुगतान verify करने के बाद ही access देगा।</div><div id="enrollQr" class="card pad" style="text-align:center;margin:12px 0"><b>Payment QR Code</b><p class="muted small">Payment QR Code यहाँ जोड़ा जाएगा। QR Code आने तक भुगतान न करें।</p></div><form id="courseEnrollForm" class="form"><label class="field"><span>Student Name *</span><input name="name" required maxlength="80" value="'+esc(u.name||"")+'"></label><label class="field"><span>Mobile Number *</span><input name="mobile" type="tel" inputmode="numeric" pattern="[0-9]{10}" minlength="10" maxlength="10" required placeholder="10 अंकों का मोबाइल नंबर"></label><label class="field"><span>Email ID *</span><input name="email" type="email" required maxlength="120" value="'+esc(u.email||u.login||"")+'"></label><label class="field"><span>Sender Name (जिसके बैंक / UPI से भुगतान हुआ) *</span><input name="senderName" required maxlength="80" placeholder="Payment भेजने वाले का नाम"></label><label class="field"><span>UTR / Transaction ID *</span><input name="transactionId" required minlength="6" maxlength="40" pattern="[A-Za-z0-9-]{6,40}" placeholder="UTR या Transaction Reference ID"></label><button class="btn btn-p block" type="submit">Request for Approval</button><p class="muted small">सभी जानकारी सही भरें। Approval से पहले course access नहीं मिलेगा।</p></form><p id="enrollStatus" class="muted small"></p></div>');
      var form=$("courseEnrollForm");
      if(form)form.onsubmit=function(ev){ev.preventDefault();var fd=new FormData(form),name=String(fd.get("name")||"").trim(),mobile=String(fd.get("mobile")||"").trim(),email=String(fd.get("email")||"").trim().toLowerCase(),senderName=String(fd.get("senderName")||"").trim(),transactionId=String(fd.get("transactionId")||"").trim(),status=$("enrollStatus"),btn=form.querySelector('button[type="submit"]');
        if(!db){status.textContent="Firebase connection उपलब्ध नहीं है।";return;}
        if(!name||!/^[0-9]{10}$/.test(mobile)||!email||!senderName||!/^[A-Za-z0-9-]{6,40}$/.test(transactionId)){toast("सभी जानकारी सही तरीके से भरें");return;}
        btn.disabled=true;btn.textContent="Request भेजी जा रही है…";status.textContent="Payment details जमा हो रही हैं…";
        var ref=db.collection("typing_site_course_requests").doc();
        ref.set({userId:u.id,courseId:course.id,courseTitle:course.t,coursePrice:course.price,name:name,mobile:mobile,email:email,senderName:senderName,transactionId:transactionId,status:"pending",createdAt:new Date().toISOString(),createdAtMs:Date.now()}).then(function(){status.textContent="आपका enrollment request Admin को भेज दिया गया है।";toast("Request for Approval भेज दी गई");form.innerHTML='<div class="notice-ok">Request सफलतापूर्वक भेज दी गई। Admin payment verify करके approval देगा।</div><a class="btn btn-g block" href="#/dashboard">Dashboard देखें</a>';}).catch(function(err){console.error("Course enrollment failed",err);status.textContent="Request नहीं भेजी जा सकी: "+(err.code||err.message)+" · Firestore Rules जाँचें।";btn.disabled=false;btn.textContent="Request for Approval";});
      };
    }
    if(db&&courseId){db.collection("typing_site_courses").doc(courseId).get().then(function(doc){if(doc.exists){var saved=normalizeCourse(doc.id,doc.data());if(COURSES.some(function(x){return x.id===courseId;})){c=Object.assign({},COURSES.filter(function(x){return x.id===courseId;})[0],saved,{hot:(COURSES.filter(function(x){return x.id===courseId;})[0]||{}).hot});}else c=saved;}if(c&&c.active!==false)renderCourse(c);else VIEWS.notfound();}).catch(function(err){console.warn("Course override lookup failed",err);if(c)renderCourse(c);else VIEWS.notfound();});return;}
    if(c){renderCourse(c);return;}
    VIEWS.notfound();
  };

  VIEWS.subscribe=function(planId){
    var u=user(),plan=planId==="pro"?"pro":"premium",title=plan==="pro"?"Pro Combo":"Premium",price=plan==="pro"?299:199,months=plan==="pro"?6:3,db=liveDb();
    if(!u){toast("पहले Login करें");go("#/login");return;}
    html(head(title+" Subscription","Payment के बाद enrollment request भेजें।",'<a href="#/courses">Courses</a> / '+title)+'<div class="card pad" style="max-width:680px;margin:16px auto"><h2>'+title+' · ₹'+price+' / '+months+' महीने</h2><div class="notice-warn">Payment के बाद Sender Name और UTR / Transaction ID भरें। Admin verify करके plan activate करेगा।</div><form id="planRequestForm" class="form"><label class="field"><span>Student Name *</span><input name="name" required maxlength="80" value="'+esc(u.name||"")+'"></label><label class="field"><span>Mobile Number *</span><input name="mobile" required type="tel" pattern="[0-9]{10}" maxlength="10"></label><label class="field"><span>Email ID *</span><input name="email" required type="email" value="'+esc(u.email||u.login||"")+'"></label><label class="field"><span>Sender Name *</span><input name="senderName" required maxlength="80"></label><label class="field"><span>UTR / Transaction ID *</span><input name="transactionId" required minlength="6" maxlength="40" pattern="[A-Za-z0-9-]{6,40}"></label><button class="btn btn-p block" type="submit">Request for Approval</button></form><p id="planRequestStatus" class="muted small">Request Admin के Plan Subscriptions में जाएगी।</p></div>');
    var f=$("planRequestForm");if(f)f.onsubmit=function(ev){ev.preventDefault();var fd=new FormData(f),name=String(fd.get("name")||"").trim(),mobile=String(fd.get("mobile")||"").trim(),email=String(fd.get("email")||"").trim().toLowerCase(),sender=String(fd.get("senderName")||"").trim(),txn=String(fd.get("transactionId")||"").trim(),st=$("planRequestStatus"),btn=f.querySelector('button[type="submit"]');if(!db){st.textContent="Firebase connection उपलब्ध नहीं है।";return;}if(!name||!/^[0-9]{10}$/.test(mobile)||!email||!sender||!/^[A-Za-z0-9-]{6,40}$/.test(txn)){toast("सभी जानकारी सही भरें");return;}btn.disabled=true;btn.textContent="Request भेजी जा रही है…";db.collection("typing_site_subscription_requests").add({userId:u.id,planId:plan,planTitle:title,planPrice:price,validityMonths:months,name:name,mobile:mobile,email:email,senderName:sender,transactionId:txn,status:"pending",createdAt:new Date().toISOString(),createdAtMs:Date.now()}).then(function(){f.innerHTML='<div class="notice-ok">आपकी '+title+' request भेज दी गई। Admin approval के बाद plan सक्रिय होगा।</div><a class="btn btn-g block" href="#/dashboard">Dashboard देखें</a>';}).catch(function(e){st.textContent="Request नहीं भेजी जा सकी: "+(e.code||e.message)+" · Firestore Rules जाँचें।";btn.disabled=false;btn.textContent="Request for Approval";});};
  };
  /* ---------- account ---------- */
  function authShell(title, sub, form) {
    var brandName = ((C.brand || {}).name || "Job Alert");
    var ticks = ["एक ही Firebase खाते से Login", "हर टेस्ट का नतीजा आपके नाम से", "स्टूडेंट डैशबोर्ड और प्रगति", "JobAlert App वाला वही ID और Password"]
      .map(function (x) { return "<li>" + ic("check") + x + "</li>"; }).join("");
    return '<div class="auth"><div class="auth-side"><a class="logo" href="#/"><img src="../assets/logo-mark.jpg" alt=""><span><b>' +
      brandName + '</b></span></a><h2>तैयारी का पूरा हिसाब, एक खाते में</h2><ul class="ticks">' + ticks +
      '</ul></div><div class="auth-main card"><h1>' + title + '</h1><p class="muted">' + sub + '</p>' + form + '</div></div>';
  }
  function authError(err) {
    var code = err && err.code || "";
    return ({
      "auth/invalid-credential": "ईमेल या पासवर्ड सही नहीं है।",
      "auth/user-not-found": "इस ईमेल से कोई खाता नहीं मिला।",
      "auth/wrong-password": "पासवर्ड सही नहीं है।",
      "auth/email-already-in-use": "यह ईमेल पहले से रजिस्टर है। Login करें।",
      "auth/weak-password": "पासवर्ड कम से कम 6 अक्षर का रखें।",
      "auth/invalid-email": "सही ईमेल पता दर्ज करें।",
      "auth/too-many-requests": "कई बार कोशिश हुई है। कुछ देर बाद प्रयास करें।",
      "auth/network-request-failed": "इंटरनेट कनेक्शन जाँचें।"
    })[code] || (err && err.message) || "कुछ समस्या हुई। फिर कोशिश करें।";
  }
  VIEWS.login = function () {
    if (user()) return go("#/dashboard");
    if (!window.JA_AUTH) { html('<div class="empty big"><h2>Login सेवा लोड नहीं हुई</h2><p>पेज refresh करके फिर कोशिश करें।</p></div>'); return; }
    html(authShell("Student Login", "JobAlert App में इस्तेमाल होने वाले उसी Email और Password से Login करें।",
      '<form id="f" class="form"><label class="field"><span>Registered Email</span><input name="id" type="email" required autocomplete="username" placeholder="student@example.com"></label><label class="field"><span>Password</span><input name="pw" type="password" required autocomplete="current-password"></label><button class="btn btn-p block" id="authSubmit">Login</button><p class="err" id="err"></p><p class="muted small"><a href="#" id="forgot">पासवर्ड भूल गए?</a> · नया खाता? <a href="#/register">Register करें</a></p></form>'));
    $("forgot").onclick = async function (ev) { ev.preventDefault(); var id = String($("f").elements.id.value || "").trim(); if (!id) { $("err").textContent = "पहले अपना registered email दर्ज करें।"; return; } try { await window.JA_AUTH.sendPasswordResetEmail(id); $("err").textContent = "Password reset link आपके email पर भेज दिया गया है।"; } catch (e) { $("err").textContent = authError(e); } };
    $("f").onsubmit = async function (ev) {
      ev.preventDefault(); var fd = new FormData(this), id = String(fd.get("id")).trim().toLowerCase(), pw = String(fd.get("pw"));
      $("authSubmit").disabled = true; $("err").textContent = "Login हो रहा है…";
      try { var cred = await window.JA_AUTH.signInWithEmailAndPassword(id, pw); var saved=get("session",null);  put("session", { id: cred.user.uid, name: cred.user.displayName || cred.user.email, login: cred.user.email, admin: false }); go("#/dashboard"); saveLiveProfile(cred.user,cred.user.displayName||cred.user.email,saved&&saved.id===cred.user.uid?saved.exam:"").catch(function(e){console.warn("Profile sync delayed",e);}); }
      catch (e) { $("err").textContent = authError(e); }
      finally { $("authSubmit").disabled = false; }
    };
  };
  VIEWS.register = function () {
    if (user()) return go("#/dashboard");
    if (!window.JA_AUTH) { html('<div class="empty big"><h2>Register सेवा लोड नहीं हुई</h2><p>पेज refresh करके फिर कोशिश करें।</p></div>'); return; }
    html(authShell("Create Student Account", "एक बार Register करें। यही खाता JobAlert App और JobAlert Typing दोनों में चलेगा।",
      '<form id="f" class="form"><label class="field"><span>पूरा नाम</span><input name="name" required maxlength="40" autocomplete="name"></label><label class="field"><span>Email</span><input name="id" type="email" required maxlength="100" autocomplete="email" placeholder="student@example.com"></label><label class="field"><span>लक्ष्य परीक्षा</span><select name="exam">' + shownExams().map(function (e) { return '<option value="' + e.id + '">' + esc(e.name) + "</option>"; }).join("") + '</select></label><label class="field"><span>जिला (District)</span><input name="district" maxlength="80" autocomplete="address-level2" placeholder="अपना जिला दर्ज करें" required></label><label class="field"><span>Password (कम से कम 6 अक्षर)</span><input name="pw" type="password" minlength="6" required autocomplete="new-password"></label><button class="btn btn-p block" id="authSubmit">खाता बनाएँ</button><p class="err" id="err"></p><p class="muted small">पहले से खाता है? <a href="#/login">Login करें</a></p></form>'));
    $("f").onsubmit = async function (ev) {
      ev.preventDefault(); var fd = new FormData(this), name = String(fd.get("name")).trim(), id = String(fd.get("id")).trim().toLowerCase(), pw = String(fd.get("pw"));
      $("authSubmit").disabled = true; $("err").textContent = "खाता बनाया जा रहा है…";
      try {
        var cred = await window.JA_AUTH.createUserWithEmailAndPassword(id, pw);
        await cred.user.updateProfile({ displayName: name });
        
        put("session", { id: cred.user.uid, name: name, login: cred.user.email, exam: fd.get("exam"), admin: false });
        go("#/dashboard");
        saveLiveProfile(cred.user,name,fd.get("exam"),fd.get("district")).catch(function(e){console.warn("Profile sync delayed",e);});
      } catch (e) { $("err").textContent = authError(e); }
      finally { $("authSubmit").disabled = false; }
    };
  };
  VIEWS.profile = function () {var u=user(),fb=window.JA_AUTH&&window.JA_AUTH.currentUser,db=liveDb();if(!u||!fb||!db){go("#/login");return;}html(head("मेरी Profile","अपना जिला जोड़ें ताकि Leaderboard पर नाम के नीचे दिखे।",'<a href="#/dashboard">Dashboard</a> / Profile')+'<div class="card pad" style="max-width:560px"><form id="districtProfileForm" class="form"><label class="field"><span>पूरा नाम</span><input name="name" maxlength="60" required value="'+esc(u.name||"")+'"></label><label class="field"><span>Email</span><input value="'+esc(fb.email||"")+'" disabled></label><label class="field"><span>जिला (District)</span><input name="district" maxlength="80" required placeholder="अपना जिला दर्ज करें"></label><button class="btn btn-p" id="districtSave">जिला सेव करें</button><p class="muted small" id="districtStatus">आपका जिला केवल नाम के साथ Leaderboard पर दिखेगा।</p></form></div>');var form=$("districtProfileForm"),status=$("districtStatus"),btn=$("districtSave");db.collection("typing_site_users").doc(fb.uid).get().then(function(doc){var p=doc.exists?doc.data()||{}:{};form.elements.district.value=p.district||"";form.elements.name.value=p.name||u.name||"";if(!p.district)status.textContent="आपकी Profile में जिला अभी नहीं जुड़ा है। कृपया जिला भरकर सेव करें।";}).catch(function(){status.textContent="Profile लोड नहीं हुई। जिला भरकर सेव करने की कोशिश करें।";});form.onsubmit=function(ev){ev.preventDefault();var name=String(form.elements.name.value||"").trim(),district=String(form.elements.district.value||"").trim();if(!name||!district){status.textContent="नाम और जिला दोनों भरें।";return;}btn.disabled=true;status.textContent="सेव हो रहा है…";fb.updateProfile({displayName:name}).then(function(){return saveLiveProfile(fb,name,(get("session",{})||{}).exam||"",district);}).then(function(ok){if(!ok)throw new Error("profile-save-failed");var ss=get("session",{})||{};ss.name=name;put("session",ss);status.textContent="आपका जिला सेव हो गया है। Leaderboard पर अपडेट दिखाई देगा।";toast("Profile अपडेट हो गई");}).catch(function(err){console.error(err);status.textContent="सेव नहीं हुआ। Firebase Rules Publish होने के बाद फिर प्रयास करें।";}).then(function(){btn.disabled=false;});};};

  /* ---------- info ---------- */
  VIEWS.about = function () {
    html(head("हमारे बारे में", "सरकारी नौकरी की तैयारी करने वालों के लिए टाइपिंग, मॉक टेस्ट और जॉब अलर्ट का प्लेटफ़ॉर्म।", '<a href="#/">होम</a> / About') +
      '<div class="grid g2"><div class="card pad"><h2>हमारा उद्देश्य</h2><p>हर अभ्यर्थी को परीक्षा जैसा अभ्यास आसानी से मिले। गाँव हो या शहर, मोबाइल हो या कंप्यूटर, अभ्यास का तरीका वही रहे जो परीक्षा हॉल में होता है।</p><p>Telegram चैनल पर भर्तियों की सूचना और इस वेबसाइट पर उसी भर्ती की तैयारी, दोनों साथ-साथ।</p></div>' +
      '<div class="card pad"><h2>क्या मिलता है</h2><ul class="ticks">' + [visibleTests().length + "+ टाइपिंग टेस्ट, 3 लेआउट", mocks().length + " मॉक टेस्ट, नेगेटिव मार्किंग के साथ", "All India Rank और Leaderboard", "कीबोर्ड पाठ और Daily Live", "स्टूडेंट डैशबोर्ड", "जॉब अलर्ट और Notice Board"].map(function (x) { return "<li>" + ic("check") + x + "</li>"; }).join("") + "</ul></div></div>");
  };
  VIEWS.faq = function () {
    html(head("अक्सर पूछे जाने वाले सवाल", "", '<a href="#/">होम</a> / FAQ') + '<div class="faq">' + FAQ.map(function (f, i) { return '<details class="card"' + (i === 0 ? " open" : "") + "><summary>" + esc(f[0]) + ic("plus") + "</summary><p>" + esc(f[1]) + "</p></details>"; }).join("") + "</div>");
  };
  VIEWS.contact = function () {
    html(head("संपर्क करें", "सवाल, सुझाव या कोई समस्या हो तो लिखें।", '<a href="#/">होम</a> / संपर्क') + '<div class="contact-layout"><div class="card pad contact-form-card"><form id="f" class="form"><label class="field"><span>नाम</span><input name="name" required></label><label class="field"><span>मोबाइल या ईमेल</span><input name="from" required></label><label class="field"><span>संदेश</span><textarea name="msg" rows="5" required></textarea></label><button class="btn btn-p">' + ic("send") + ' संदेश भेजें</button><p class="ok" id="ok"></p></form></div></div>');
    $("f").onsubmit = function (ev) {
      ev.preventDefault();
      var form=this, btn=form.querySelector('button[type="submit"],button'), fd=new FormData(form), db=liveDb();
      var payload={name:String(fd.get("name")||"").trim().slice(0,80),from:String(fd.get("from")||"").trim().slice(0,120),msg:String(fd.get("msg")||"").trim().slice(0,4000),at:new Date().toISOString(),status:"new"};
      if(!payload.name||!payload.from||!payload.msg){$("ok").textContent="कृपया सभी विवरण भरें।";return;}
      if(!db){$("ok").textContent="अभी संदेश सेव नहीं हो पाया। कृपया कुछ देर बाद पुनः प्रयास करें।";return;}
      if(btn){btn.disabled=true;btn.textContent="भेजा जा रहा है…";}
      db.collection("typing_site_messages").add(payload).then(function(){
        form.reset();$("ok").textContent="धन्यवाद! आपका संदेश सुरक्षित रूप से भेज दिया गया है।";toast("संदेश Firebase में सेव हो गया।");
      }).catch(function(err){
        console.error("Contact message save failed",err);$("ok").textContent="संदेश सेव नहीं हुआ। कृपया पुनः प्रयास करें।";toast("Firebase में सेव नहीं हुआ: "+(err.code||"permission-denied"));
      }).then(function(){if(btn){btn.disabled=false;btn.innerHTML=ic("send")+" भेजें";}});
    };
  };
  VIEWS.plans = function () { go("#/courses"); };

  /* ---------- admin ---------- */
  VIEWS.admin = function (tab) {
    var u = user();
    if (!u || !u.admin) { html(head("Admin Panel", "सिर्फ़ अधिकृत Admin खाते के लिए।") + '<div class="card pad lock-box"><h2>Admin access आवश्यक है</h2><p>' + (u ? "आपका खाता Admin सूची में नहीं है या role verify नहीं हुआ।" : "पहले अपने registered Firebase खाते से Login करें।") + '</p><a class="btn btn-p lg" href="#/login">Login</a><p class="muted small">यदि Admin access की आवश्यकता है, तो साइट संचालक से संपर्क करें।</p></div>'); return; }
    tab = tab || "dash";
    var tabDefs=[["dash","grid","Dashboard","dash"],["passages","file","पैसेज / टेस्ट","content"],["jobs","brief","जॉब अलर्ट","content"],["notices","bell","Notices","content"],["mocksite","layers","Mock Website","mocksite"],["users","users","Students","students"],["results","chart","Results","results"],["messages","mail","संदेश","messages"],["enrollments","file","Course Requests","enrollments"],["subscriptions","award","Plan Subscriptions","content"],["batchcontent","layers","Batch Content","content"],["study","book","Study Material","content"],["courses","award","Course Management","owner"],["admins","shield","Admin Management","owner"]];
    var tabs=tabDefs.filter(function(x){return x[3]==="dash"?(u.role==="owner"||ADMIN_PERMISSIONS.some(function(p){return hasAdminPermission(u,p[0]);})):x[3]==="owner"?u.role==="owner":(x[0]==="subscriptions"?(hasAdminPermission(u,"enrollments")||hasAdminPermission(u,"content")):hasAdminPermission(u,x[3]));}).map(function(x){return x.slice(0,3);});
    if(!tabs.length){html(head("Admin Panel","इस खाते को अभी कोई Admin permission नहीं दी गई है।") + '<div class="card pad"><p>Owner से access देने का अनुरोध करें।</p></div>');return;}
    if(!tabs.some(function(x){return x[0]===tab;}))tab=tabs[0][0];
    var body = "", at = attempts(), mat = mockAttempts(), us = get("users", []);
    if (tab === "dash") {
      var days = []; for (var i = 6; i >= 0; i--) { var dd = new Date(); dd.setDate(dd.getDate() - i); var ds = dd.toDateString(); days.push([dd.toLocaleDateString("hi-IN", { weekday: "short" }), at.filter(function (a) { return new Date(a.at).toDateString() === ds; }).length + mat.filter(function (a) { return new Date(a.at).toDateString() === ds; }).length]); }
      var mx = Math.max.apply(null, days.map(function (x) { return x[1]; })) || 1;
      body = '<div class="grid g4 kpis"><div class="card kpi"><span>Students</span><b id="adminKpiStudents">' + us.length + '</b></div><div class="card kpi"><span>टाइपिंग प्रयास</span><b id="adminKpiTyping">' + at.length + '</b></div><div class="card kpi"><span>मॉक प्रयास</span><b id="adminKpiMocks">' + mat.length + '</b></div><div class="card kpi"><span>कुल टेस्ट</span><b>' + visibleTests().length + "</b></div></div>" +
        '<div class="grid g2-1"><div class="card pad"><h2>पिछले 7 दिन की गतिविधि</h2><div class="bars">' + days.map(function (x) { return '<div><i style="height:' + (x[1] / mx * 100) + '%"><em>' + x[1] + "</em></i><span>" + x[0] + "</span></div>"; }).join("") + '</div></div><div class="card pad"><h2>सामग्री</h2><table class="table kvt"><tr><th>पैसेज</th><td>' + passages().length + "</td></tr><tr><th>मॉक / प्रश्न</th><td>" + mocks().length + " / " + mocks().reduce(function (s, m) { return s + m.qs.length; }, 0) + "</td></tr><tr><th>जॉब अलर्ट</th><td>" + jobs().length + "</td></tr><tr><th>Notices</th><td>" + notices().length + "</td></tr><tr><th>संदेश</th><td>" + get("messages", []).length + "</td></tr></table></div></div>" +
        '<div class="sec"><h2>हाल के टाइपिंग टेस्ट</h2><div id="adminRecentTyping">' + historyTable(at.slice(0, 6)) + '</div></div>';
    }
    if (tab === "passages") body = '<div class="grid g2"><div class="card pad"><h2>नया पैसेज जोड़ें</h2><form id="pf" class="form"><label class="field"><span>शीर्षक</span><input name="title" required></label><label class="field"><span>भाषा</span><select name="lang"><option value="hi">हिंदी (यूनिकोड; कृतिदेव और मंगल दोनों में टेस्ट बनेंगे)</option><option value="en">English</option></select></label><label class="field"><span>परीक्षाएँ</span><select name="exams" multiple size="5">' + shownExams().map(function (e) { return '<option value="' + e.id + '">' + esc(e.name) + "</option>"; }).join("") + '</select><small class="muted">किसी एक/कुछ परीक्षा के लिए वही चुनें। कुछ भी select न करने पर पैसेज सभी परीक्षाओं में दिखेगा। मोबाइल में कई चुनने के लिए विकल्पों को एक-एक करके चुनें।</small></label><label class="field"><span>कठिनाई स्तर</span><select name="difficulty"><option value="easy">Easy (आसान)</option><option value="moderate" selected>Moderate (मध्यम)</option><option value="tough">Tough (कठिन)</option></select></label><label class="field"><span>समय (मिनट)</span><select name="min"><option value="">परीक्षा के अनुसार</option><option>5</option><option>10</option><option>15</option><option>20</option></select></label><label class="field"><span>पैसेज (बड़ा रखें, 20 मिनट के टेस्ट के लिए 1000+ शब्द)</span><textarea name="text" rows="8" required></textarea></label><p class="muted small" id="wc">0 शब्द</p><button class="btn btn-p">' + ic("plus") + ' पैसेज जोड़ें</button></form></div>' +
      '<div class="card table-wrap"><div class="card-h"><h2>सभी पैसेज</h2></div><table class="table"><thead><tr><th>शीर्षक</th><th>भाषा</th><th>शब्द</th><th></th></tr></thead><tbody>' + passages().map(function (p) { return "<tr><td>" + esc(p.title) + "</td><td>" + (p.lang === "hi" ? "हिंदी" : "English") + "</td><td>" + p.text.split(/\s+/).length + "</td><td>" + (p.custom ? '<button class="btn btn-g sm" data-del="' + p.id + '">हटाएँ</button>' : '<span class="muted small">built-in</span>') + "</td></tr>"; }).join("") + "</tbody></table></div></div>";

    if (tab === "jobs") body = '<div class="grid g2"><div class="card pad"><h2>नई भर्ती / सूचना</h2><form id="jf" class="form"><input type="hidden" name="jobId" value=""><label class="field"><span>पद का नाम</span><input name="t" required maxlength="80"></label><label class="field"><span>विभाग</span><input name="org" required maxlength="80"></label><div class="row2"><label class="field"><span>श्रेणी</span><select name="cat"><option>राज्य</option><option>केंद्र</option><option>कोर्ट</option><option>पुलिस</option></select></label><label class="field"><span>स्थिति</span><select name="st"><option>आवेदन जारी</option><option>जल्द आएगी</option><option>एडमिट कार्ड</option><option>रिज़ल्ट</option></select></label></div><label class="field"><span>योग्यता</span><input name="q" maxlength="80"></label><label class="field"><span>आवेदन की तारीखें</span><input name="dates" maxlength="80"></label><label class="field"><span>अधिक जानकारी के Subsections</span><textarea name="details" rows="10" placeholder="महत्वपूर्ण तिथियां :: आवेदन शुरू और अंतिम तिथि की जानकारी\nआवेदन शुल्क :: सामान्य / आरक्षित वर्ग का शुल्क\nआयु सीमा :: न्यूनतम और अधिकतम आयु\nकुल पद :: पदों का विवरण\nयोग्यता :: शैक्षणिक योग्यता\nचयन प्रक्रिया :: परीक्षा और चयन के चरण\nपरीक्षा पैटर्न :: विषय और अंक\nसिलेबस :: विषयवार पाठ्यक्रम\nआवेदन कैसे करें :: आवेदन की प्रक्रिया\nमहत्वपूर्ण लिंक :: आधिकारिक वेबसाइट"></textarea><small class="muted">हर नई लाइन पर एक Subsection लिखें: शीर्षक :: पूरी जानकारी।</small></label><label class="field"><span>टाइपिंग तैयारी</span><select name="exam">' + shownExams().map(function (e) { return '<option value="' + e.id + '">' + esc(e.name) + "</option>"; }).join("") + '</select></label><button class="btn btn-p">' + ic("plus") + ' जोड़ें</button></form></div><div class="card pad"><h2>सभी भर्तियाँ (Edit / Delete)</h2><div class="job-list">' + jobs().map(function(j){return '<article class="card pad" style="margin:8px 0"><b>'+esc(j.t)+'</b><p class="muted small">'+esc(j.org||"") +'</p><div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn btn-g sm" data-job-edit="'+esc(j.id)+'">Edit / Subsections</button><button type="button" class="btn btn-g sm" data-job-del="'+esc(j.id)+'">Delete</button><a class="btn btn-p sm" href="#/job/'+encodeURIComponent(j.id)+'">अधिक जानकारी देखें</a></div></article>';}).join("") + "</div></div></div>";
    if (tab === "notices") body = '<div class="grid g2"><div class="card pad"><h2>नया Article / Notice लिखें</h2><p class="muted small">यहाँ से पूरा लेख लिखें, फोटो लगाएँ और Publish करें। Draft केवल Admin में सेव रहेगा।</p><form id="nf" class="form"><input type="hidden" name="noticeId" value=""><label class="field"><span>Content Type</span><select name="kind"><option value="article">पूरा Article</option><option value="notice">छोटा Notice</option></select></label><label class="field"><span>Article Title / शीर्षक *</span><input name="title" required maxlength="140"></label><label class="field"><span>छोटा विवरण / Summary</span><textarea name="excerpt" rows="2" maxlength="260"></textarea></label><label class="field"><span>Cover Image URL (वैकल्पिक)</span><input name="image" type="url" placeholder="https://..."></label><label class="field"><span>Section / श्रेणी *</span><select name="category" required><option value="Latest Vacancy">Latest Vacancy</option><option value="Admit Card">Admit Card</option><option value="Results">Results</option><option value="Syllabus">Syllabus</option><option value="Answer Key">Answer Key</option><option value="Admission">Admission</option><option value="Certificate Download">Certificate Download</option></select></label><label class="field"><span>Source / Apply / Official Link *</span><input name="url" type="url" required placeholder="https://official-website.gov.in/..."></label><label class="field"><span>Category / छोटा टैग</span><input name="tag" value="Job Alert" maxlength="30"></label><label class="field"><span>पूरा Article Content *</span><textarea name="content" rows="14" required placeholder="पूरा लेख लिखें। नए पैराग्राफ के लिए Enter दबाएँ।"></textarea></label><label class="field"><span>लेखक</span><input name="author" value="JobAlerT Official" maxlength="60"></label><label class="field"><span>स्थिति</span><select name="status"><option value="published">Publish करें</option><option value="draft">Draft में रखें</option></select></label><button class="btn btn-p" type="submit">' + ic("plus") + ' Article सेव / Publish करें</button></form></div><div class="card pad"><h2>सभी Articles और Notices</h2><div class="job-list">' + notices().map(function (n) { return '<article class="card pad" style="margin:10px 0"><span class="badge">' + esc(n.tag||"Notice") + "</span><b>" + esc(n.title||n.t||"Untitled") + "</b><p>" + esc(n.excerpt||n.t||"") + "</p><small>" + fmtDate(n.d) + " · " + (n.status==="draft"?"Draft":"Published") + "</small>" + (n.id?'<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn btn-g sm" data-article-edit="' + esc(n.id) + '">Edit</button><button type="button" class="btn btn-g sm" data-article-del="' + esc(n.id) + '">हटाएँ</button></div>':"") + "</article>"; }).join("") + "</div></div></div>";
    if (tab === "mocksite") body = '<div class="grid g2"><div class="card pad"><h2>मौजूदा Section में प्रश्न जोड़ें</h2><p class="muted small">Mock Website के Firebase में मौजूद सभी Sections और Tests यहाँ चुनें। नया Section/Test केवल जरूरत होने पर बनाएँ। यह डेटा Typing Mock Tests से अलग रहेगा।</p><div id="mockSiteEditor"><p class="muted">Firebase से Sections और Tests लोड हो रहे हैं…</p></div></div><div class="card pad"><h2>Mock Website Content</h2><div id="mockSiteContentStatus">Firebase से डेटा लोड हो रहा है…</div><div id="mockSiteContentList"></div></div></div>';
    if (tab === "users") body = '<div class="card pad"><p class="muted small" id="adminStudentStatus">Firestore से छात्रों का डेटा लोड हो रहा है…</p><div class="table-wrap" id="adminStudentsTable"></div></div>';
    if (tab === "results") body = '<p class="muted small" id="adminResultsStatus">Firestore से परिणाम लोड हो रहे हैं…</p><div id="adminResultsTyping"></div><h2 class="mt">मॉक</h2><div id="adminResultsMock"></div>';
    if (tab === "enrollments") body = '<div class="card pad"><p class="muted small" id="courseRequestStatus">Enrollment requests लोड हो रहे हैं…</p><div class="table-wrap" id="courseRequestsTable"></div></div>';
    if (tab === "subscriptions") body = '<div class="grid g2"><div class="card pad"><h2>Subscription Activate / Update</h2><form id="subscriptionAdminForm" class="form"><label class="field"><span>Student Firebase UID *</span><input name="userId" required minlength="8" placeholder="Student UID"></label><label class="field"><span>Student Name</span><input name="name" maxlength="80"></label><label class="field"><span>Plan</span><select name="planId"><option value="premium">Premium · ₹199 / 3 महीने</option><option value="pro">Pro Combo · ₹299 / 6 महीने</option></select></label><label class="field"><span>Validity</span><select name="days"><option value="90">90 दिन</option><option value="180">180 दिन</option><option value="custom">Custom date</option></select></label><label class="field"><span>Expiry Date (Custom चुनने पर)</span><input name="expiresOn" type="date"></label><button class="btn btn-p" type="submit">Activate Subscription</button></form><p class="muted small" id="subscriptionAdminStatus">Admin activation से student के My Batches में plan दिखाई देगा।</p></div><div class="card pad"><h2>All Plan Subscriptions</h2><div id="subscriptionAdminList">लोड हो रहा है…</div></div></div>';
    if(tab==="batchcontent") body='<div class="grid g2"><div class="card pad"><h2>Course में सामग्री जोड़ें</h2><p class="muted small">पहले course चुनें। Section बनाने के लिए Type में Section चुनें; फिर उसी course में PDF, Video, Note या Link जोड़ें।</p><form id="batchContentForm" class="form"><label class="field"><span>Paid Course</span><select name="courseId" id="batchCourseSelect" required><option value="">Courses लोड हो रहे हैं…</option></select></label><label class="field"><span>Content Type</span><select name="type" id="batchContentType"><option value="section">Section / अध्याय</option><option value="typing-test">मौजूदा Typing Test</option><option value="new-passage">नया Passage / Test बनाएँ</option><option value="pdf">PDF Link</option><option value="video">Video URL</option><option value="link">Study Link</option><option value="note">Text Note</option></select></label><label class="field"><span>Section (मौजूदा या नया)</span><input name="sectionTitle" maxlength="100" placeholder="जैसे General Studies"></label><label class="field"><span>मौजूदा Typing Test</span><select name="testId" id="batchTestSelect"><option value="">पहले Type चुनें</option></select></label><label class="field" id="batchNewExamWrap" hidden><span>परीक्षा</span><select name="newExam" id="batchNewExam"><option value="">परीक्षा चुनें</option></select></label><label class="field" id="batchNewLangWrap" hidden><span>भाषा</span><select name="newLang"><option value="hi">हिंदी</option><option value="en">English</option></select></label><label class="field" id="batchNewTextWrap" hidden><span>नया Passage</span><textarea name="newPassageText" rows="8"></textarea></label><div id="batchNewRulesWrap" hidden><h3>Typing Test Rules</h3><div class="row2"><label class="field"><span>समय (मिनट)</span><select name="newMinutes"><option value="5">5 मिनट</option><option value="10" selected>10 मिनट</option><option value="15">15 मिनट</option><option value="20">20 मिनट</option></select></label><label class="field"><span>अधिकतम शब्द (0 = पूरा Passage)</span><input name="newMaxWords" type="number" min="0" max="3000" value="0"></label><label class="field"><span>कठिनाई स्तर</span><select name="newDifficulty"><option value="easy">Easy · आसान</option><option value="moderate" selected>Moderate · मध्यम</option><option value="tough">Tough · कठिन</option></select></label></div><label class="field"><span>Backspace नियम</span><select name="newBackspace"><option value="all">Allow (Unlimited)</option><option value="off">Disable</option><option value="prev2">केवल पिछले 2 शब्द</option></select></label><p class="muted small">ये नियम केवल इसी नए Passage/Test पर लागू होंगे। पुराने परीक्षा-विशेष नियम नहीं बदलेंगे।</p></div><label class="field"><span>Title</span><input name="title" maxlength="140"></label><label class="field"><span>Description / Note</span><textarea name="description" rows="4"></textarea></label><label class="field"><span>Video / External URL (PDF के लिए खाली छोड़ें)</span><input name="url" type="url" placeholder="https://..."></label><label class="field"><span>Display Order</span><input name="order" type="number" min="0" value="0"></label><button class="btn btn-p" type="submit">Publish Content</button></form><p class="muted small" id="batchContentStatus">Typing Test चुनकर मौजूदा टेस्ट Batch में जोड़ें। PDF के लिए public/share URL दें; Firebase Storage की जरूरत नहीं।</p></div><div class="card pad"><h2>Published Course Content</h2><div id="batchContentList">लोड हो रहा है…</div></div></div><div class="card pad sec"><h2>Plan Subscription और Course Access</h2><p class="muted small">Premium / Pro सुविधाएँ और Course पात्रता। Subscription activate / renew करने और requests approve करने के लिए Plan Subscriptions खोलें।</p><div class="table-wrap"><table class="table"><thead><tr><th>Plan</th><th>Course / सुविधा</th><th>अवधि</th></tr></thead><tbody><tr><td><b>Free</b></td><td>Free practice, Daily Live Typing, 18 keyboard lessons, 1 mock / day</td><td>मुफ्त</td></tr><tr><td><b>Premium</b></td><td>Typing Master Course (c1), सभी typing layouts/tests, सभी mock tests, PDF error analysis, weekly passages</td><td>3 महीने · ₹199</td></tr><tr><td><b>Pro Combo</b></td><td>Premium की सभी सुविधाएँ + Court Clerk Special Pack (c2), Telegram updates, Progress Report</td><td>6 महीने · ₹299</td></tr></tbody></table></div><a class="btn btn-p sm" href="#/admin/subscriptions">Plan Subscriptions खोलें</a></div>';
    if (tab === "messages") body = '<div class="card pad"><p class="muted small" id="adminMessagesStatus">Firebase से संदेश लोड हो रहे हैं…</p><ul class="notice-list full" id="adminMessagesList"><li><p>लोड हो रहा है…</p></li></ul></div>';
    if(tab==="messages"){
      var msgDb=liveDb(),msgList=$("adminMessagesList"),msgStatus=$("adminMessagesStatus");
      if(msgDb&&msgList){
        msgDb.collection("typing_site_messages").orderBy("at","desc").limit(100).onSnapshot(function(snap){
          var rows=[];snap.forEach(function(doc){var m=doc.data()||{};rows.push('<li><span class="badge">'+esc(m.name||"नाम नहीं दिया")+'</span><p>'+esc(m.msg||"")+' <span class="muted small">('+esc(m.from||"") +')</span></p><time>'+fmtDate(m.at)+'</time></li>');});
          msgList.innerHTML=rows.join("")||"<li><p>अभी कोई संदेश नहीं आया।</p></li>";
          if(msgStatus)msgStatus.textContent="Firebase में सुरक्षित संदेश: "+rows.length+" (अधिकतम 100 नवीनतम)";
        },function(err){console.error("Admin messages read failed",err);if(msgStatus)msgStatus.textContent="संदेश लोड नहीं हुए: "+(err.code||"Firestore Rules जाँचें");});
      }else if(msgStatus)msgStatus.textContent="Firebase कनेक्शन उपलब्ध नहीं है।";
    }
    var adminLiveRows={typing:[],mocks:[],users:[]}, adminLiveErrors=[];
    function toTypingRows(rows){return rows.map(function(a){return {id:a.id,user:a.userId,userId:a.userId,name:a.name||"Student",exam:a.exam||"practice",layout:a.layout||"en",title:a.title||"Typing Test",net:+a.net||0,gross:+a.gross||0,acc:+a.accuracy||0,at:a.at||new Date(a.atMs||Date.now()).toISOString(),atMs:+a.atMs||0};});}
    function toMockRows(rows){return rows.map(function(a){return {id:a.id,user:a.userId,userId:a.userId,name:a.name||"Student",mock:a.mock,title:a.title||"Mock Test",score:+a.score||0,max:+a.max||0,right:+a.right||0,wrong:+a.wrong||0,at:a.at||new Date(a.atMs||Date.now()).toISOString(),atMs:+a.atMs||0};});}
    function renderAdminLive(){
      var allAt=toTypingRows(adminLiveRows.typing),allMat=toMockRows(adminLiveRows.mocks), profiles=adminLiveRows.users.slice(), byId={};
      profiles.forEach(function(p){byId[p.userId||p.id]=Object.assign({},p,{id:p.userId||p.id,login:p.email||"",at:p.createdAt||p.updatedAt||new Date(p.atMs||Date.now()).toISOString()});});
      allAt.concat(allMat).forEach(function(a){var id=a.userId;if(!id)return;if(!byId[id])byId[id]={id:id,userId:id,name:a.name||"Student",login:"",exam:a.exam||"",at:a.at};else if(!byId[id].name&&a.name)byId[id].name=a.name;});
      var students=Object.keys(byId).map(function(id){var x=byId[id],tl=allAt.filter(function(a){return a.userId===id;}),ml=allMat.filter(function(a){return a.userId===id;}),best=tl.slice().sort(function(a,b){return b.net-a.net;})[0];return Object.assign({},x,{typingCount:tl.length,mockCount:ml.length,best:best?best.net:null});}).sort(function(a,b){return (b.atMs||Date.parse(b.at)||0)-(a.atMs||Date.parse(a.at)||0);});
      var k1=$("adminKpiStudents"),k2=$("adminKpiTyping"),k3=$("adminKpiMocks");
      if(k1)k1.textContent=students.length;if(k2)k2.textContent=allAt.length;if(k3)k3.textContent=allMat.length;
      var recent=$("adminRecentTyping");if(recent)recent.innerHTML=historyTable(allAt.slice().sort(function(a,b){return b.atMs-a.atMs;}).slice(0,6));
      var studentTable=$("adminStudentsTable");
      if(studentTable){studentTable.innerHTML=students.length?'<table class="table"><thead><tr><th>नाम</th><th>Login</th><th>जिला</th><th>परीक्षा</th><th>टाइपिंग</th><th>मॉक</th><th>Best Net</th><th>जुड़े</th></tr></thead><tbody>'+students.map(function(x){return '<tr><td>'+esc(x.name||"Student")+'</td><td>'+esc(x.login||"—")+'</td><td>'+esc(x.district||"—")+'</td><td>'+esc((exam(x.exam)||{}).name||x.exam||"—")+'</td><td>'+x.typingCount+'</td><td>'+x.mockCount+'</td><td>'+(x.best==null?"—":n2(x.best))+'</td><td>'+fmtDate(x.at)+'</td></tr>';}).join("")+'</tbody></table>':'<div class="empty">अभी कोई छात्र या टेस्ट परिणाम उपलब्ध नहीं है। नए Registration और टेस्ट सबमिट होने पर यहाँ दिखेंगे।</div>';}
      var status=$("adminStudentStatus");if(status)status.textContent=adminLiveErrors.length?"कुछ डेटा लोड नहीं हुआ: "+adminLiveErrors.join(" · "):"Live Firestore data · "+students.length+" students · "+allAt.length+" typing · "+allMat.length+" mock attempts";
      var rt=$("adminResultsTyping"),rm=$("adminResultsMock"),rs=$("adminResultsStatus");
      if(rt)rt.innerHTML="<h2>टाइपिंग</h2>"+historyTable(allAt.slice().sort(function(a,b){return b.atMs-a.atMs;}));
      if(rm)rm.innerHTML=mockTable(allMat.slice().sort(function(a,b){return b.atMs-a.atMs;}));
      if(rs)rs.textContent=adminLiveErrors.length?"कुछ परिणाम लोड नहीं हुए: "+adminLiveErrors.join(" · "):"Live Firestore results · "+allAt.length+" typing · "+allMat.length+" mock";
    }
    var stopAdminLive=[];
    if(["dash","users","results"].indexOf(tab)>=0){
      stopAdminLive.push(watchLiveCollection("typing_site_attempts",function(rows,err){adminLiveRows.typing=err?[]:rows;if(err)adminLiveErrors.push("typing: "+err.code);renderAdminLive();}));
      stopAdminLive.push(watchLiveCollection("typing_site_mock_attempts",function(rows,err){adminLiveRows.mocks=err?[]:rows;if(err)adminLiveErrors.push("mock: "+err.code);renderAdminLive();}));
      if(hasAdminPermission(u,"students"))stopAdminLive.push(watchLiveCollection("typing_site_users",function(rows,err){adminLiveRows.users=err?[]:rows;if(err)adminLiveErrors.push("students: "+err.code);renderAdminLive();}));
    }
    if(tab==="study"){
      body='<div class="grid g2"><div class="card pad"><h2>फ़ोल्डर बनाएँ</h2><form id="studyFolderForm" class="form"><label class="field"><span>Parent Folder</span><select name="parent_id" id="studyParent"><option value="">मुख्य फ़ोल्डर</option></select></label><label class="field"><span>नाम</span><input name="title" required maxlength="160"></label><label class="field"><span>विवरण</span><textarea name="description" rows="2"></textarea></label><label class="field"><span>क्रम</span><input name="sort_order" type="number" value="0"></label><label><input type="checkbox" name="is_published" checked> Publish करें</label><button class="btn btn-p" type="submit">Folder जोड़ें</button></form><hr><h2>PDF Upload</h2><form id="studyPdfForm" class="form"><label class="field"><span>Folder</span><select name="folder_id" id="studyPdfFolder" required></select></label><label class="field"><span>PDF Title</span><input name="title" required></label><label class="field"><span>Description</span><textarea name="description" rows="2"></textarea></label><label class="field"><span>PDF (max 50 MB)</span><input name="pdf" type="file" accept="application/pdf,.pdf" required></label><label><input type="checkbox" name="is_published" checked> Publish करें</label><button class="btn btn-p" type="submit">Upload PDF</button></form><p id="studyAdminStatus" class="muted small">सभी logged-in students को access मिलेगा; paid plan आवश्यक नहीं।</p></div><div class="card pad"><h2>फ़ोल्डर और PDFs</h2><div id="studyAdminList">लोड हो रहा है…</div></div></div>';
    }
    if (tab === "courses" && u.role === "owner") {
      body = '<div class="grid g2"><div class="card pad"><h2>Course Management</h2><p class="muted small">नीचे से कोई भी मौजूदा course चुनकर उसका नाम, विवरण, कीमत, MRP और features बदलें। बदलाव Pricing page पर भी दिखेंगे।</p><form id="newCourseForm" class="form"><label class="field"><span>कौन-सा Course edit करना है?</span><select name="courseSelect" id="courseEditorSelect"><option value="__new__">+ नया Course जोड़ें</option></select></label><label class="field"><span>Course Name *</span><input name="title" required maxlength="90"></label><label class="field"><span>Short Description *</span><input name="sub" required maxlength="140"></label><div class="row2"><label class="field"><span>Price (₹) *</span><input name="price" type="number" min="1" max="100000" required></label><label class="field"><span>MRP (₹)</span><input name="mrp" type="number" min="1" max="100000"></label></div><label class="field"><span>Course Features (हर line पर एक)</span><textarea name="features" rows="5" required placeholder="सभी टाइपिंग टेस्ट&#10;नए अभ्यास पैसेज&#10;रिजल्ट विश्लेषण"></textarea></label><label class="field"><span><input type="checkbox" name="active" checked> Pricing page पर Course Active रखें</span></label><div class="row2"><button class="btn btn-p" type="submit">Save / Publish Course</button><button class="btn btn-g" type="button" id="deleteCourseBtn">Delete Course</button></div></form><p id="newCourseStatus" class="muted small"></p></div><div class="card pad"><h2>सभी Courses</h2><p class="muted small">चारों पुराने courses और नए custom courses यहाँ दिखाई देंगे।</p><div id="ownerCourseList">Courses लोड हो रहे हैं…</div></div></div>';
    }
    if (tab === "admins" && u.role === "owner") {
      body = '<div class="grid g2"><div class="card pad"><h2>नया Admin जोड़ें</h2><p class="muted small">पहले से registered Firebase account का UID डालें।</p><form id="adminAdd" class="form"><label class="field"><span>Firebase UID</span><input name="uid" required minlength="8" placeholder="Firebase Authentication UID"></label><label class="field"><span>Email</span><input name="email" type="email" required placeholder="admin@example.com"></label><label class="field"><span>नाम</span><input name="name" maxlength="60" placeholder="Admin का नाम"></label><label class="field"><span>कौन-सा access देना है? (एक या अधिक चुनें)</span><select name="permissions" multiple size="6">' + ADMIN_PERMISSIONS.map(function(p){return '<option value="'+p[0]+'">'+p[1]+'</option>';}).join('') + '</select><small class="muted">मोबाइल में multiple access चुनने के लिए Ctrl की जरूरत नहीं; विकल्पों पर टैप करें।</small></label><button class="btn btn-p" type="submit">Admin जोड़ें</button></form><p class="muted small">UID Firebase Console → Authentication → Users में मिलेगा।</p></div><div class="card pad"><h2>Admin सूची</h2><div id="adminList">सूची लोड हो रही है…</div></div></div>';
    }
    html('<div class="admin"><aside class="ad-side card"><div class="ad-u"><span class="av">' + esc(u.name.charAt(0)) + "</span><div><b>" + esc(u.name) + "</b><small>Admin</small></div></div>" + tabs.map(function (x) { return '<a href="#/admin/' + x[0] + '" class="' + (x[0] === tab ? "on" : "") + '">' + ic(x[1]) + "<span>" + x[2] + "</span></a>"; }).join("") + '</aside><div class="ad-main">' + head("Admin Panel", (tabs.filter(function (x) { return x[0] === tab; })[0] || [])[2]) + body + "</div></div>");
    if(tab==="study"){
      var sf=$("studyFolderForm"),sl=$("studyAdminList"),ss=$("studyAdminStatus"),sp=$("studyParent"),sfp=$("studyPdfFolder");
      function loadStudyAdmin(){studyApi("admin_list").then(function(d){var fs=d.folders||[],ms=d.materials||[];
        sp.innerHTML='<option value="">मुख्य फ़ोल्डर</option>'+fs.map(function(x){return '<option value="'+esc(x.id)+'">'+esc(x.title)+'</option>';}).join("");
        sfp.innerHTML='<option value="">PDF folder चुनें</option>'+fs.map(function(x){return '<option value="'+esc(x.id)+'">'+esc(x.title)+'</option>';}).join("");
        sl.innerHTML=fs.map(function(x){return '<div class="card pad sec"><b>'+esc(x.title)+'</b> <small>'+(x.is_published?"Published":"Draft")+' · क्रम '+x.sort_order+'</small><p>'+esc(x.description||"")+'</p><button class="btn btn-p sm" data-sfe="'+esc(x.id)+'">Edit</button> <button class="btn btn-g sm" data-sdf="'+esc(x.id)+'">Delete folder</button>'+ms.filter(function(m){return m.folder_id===x.id;}).map(function(m){return '<div class="row sec"><span>'+esc(m.title)+' · '+(m.is_published?"Published":"Draft")+'</span><button class="btn btn-p sm" data-sme="'+esc(m.id)+'">Edit</button> <button class="btn btn-g sm" data-sdm="'+esc(m.id)+'">Delete PDF</button></div>';}).join("")+'</div>';}).join("")||"कोई फ़ोल्डर नहीं है।";
        [].forEach.call(sl.querySelectorAll("[data-sfe]"),function(b){b.onclick=function(){var x=fs.filter(function(z){return z.id===b.getAttribute("data-sfe");})[0];if(!x)return;var title=prompt("Folder का नाम",x.title);if(title===null)return;var desc=prompt("Description",x.description||"");if(desc===null)return;var order=prompt("क्रम संख्या",String(x.sort_order||0));if(order===null)return;var parent=prompt("Parent folder ID (खाली = main folder)",x.parent_id||"");if(parent===null)return;var pub=confirm("Publish करें? OK = Published, Cancel = Draft");studyApi("folder_update",{id:x.id,title:title,description:desc,sort_order:+order||0,parent_id:parent.trim()||null,is_published:pub}).then(loadStudyAdmin).catch(function(e){toast("Update नहीं हुआ: "+e.message);});};});
        [].forEach.call(sl.querySelectorAll("[data-sme]"),function(b){b.onclick=function(){var x=ms.filter(function(z){return z.id===b.getAttribute("data-sme");})[0];if(!x)return;var title=prompt("PDF title",x.title);if(title===null)return;var desc=prompt("Description",x.description||"");if(desc===null)return;var order=prompt("क्रम संख्या",String(x.sort_order||0));if(order===null)return;var pub=confirm("Publish करें? OK = Published, Cancel = Draft");studyApi("material_update",{id:x.id,folder_id:x.folder_id,title:title,description:desc,sort_order:+order||0,is_published:pub}).then(loadStudyAdmin).catch(function(e){toast("Update नहीं हुआ: "+e.message);});};});
        [].forEach.call(sl.querySelectorAll("[data-sdf]"),function(b){b.onclick=function(){if(confirm("Folder और उसके अंदर की सामग्री delete करें?"))studyApi("folder_delete",{id:b.getAttribute("data-sdf")}).then(loadStudyAdmin).catch(function(e){toast(e.message);});};});
        [].forEach.call(sl.querySelectorAll("[data-sdm]"),function(b){b.onclick=function(){if(confirm("PDF delete करें?"))studyApi("material_delete",{id:b.getAttribute("data-sdm")}).then(loadStudyAdmin).catch(function(e){toast(e.message);});};});
      }).catch(function(e){sl.textContent="Admin list error: "+e.message;});}
      if(sf)sf.onsubmit=function(ev){ev.preventDefault();var fd=new FormData(sf);studyApi("folder_create",{parent_id:fd.get("parent_id")||null,title:fd.get("title"),description:fd.get("description"),sort_order:+fd.get("sort_order")||0,is_published:!!fd.get("is_published")}).then(function(){toast("Folder बन गया");sf.reset();loadStudyAdmin();}).catch(function(e){toast(e.message);});};
      var pdfForm=$("studyPdfForm");if(pdfForm)pdfForm.onsubmit=function(ev){ev.preventDefault();var fd=new FormData(pdfForm),file=fd.get("pdf");if(!file||file.type!=="application/pdf"||file.size>50*1024*1024){toast("50 MB तक की सही PDF चुनें");return;}var btn=pdfForm.querySelector('button[type="submit"]');btn.disabled=true;studyApi("material_upload_url",{folder_id:fd.get("folder_id"),title:fd.get("title"),filename:file.name}).then(function(up){return fetch(up.signedUrl,{method:"PUT",headers:{"Content-Type":"application/pdf","x-upsert":"false"},body:file}).then(function(res){if(!res.ok)throw new Error("Storage upload failed");return studyApi("material_register",{folder_id:fd.get("folder_id"),title:fd.get("title"),description:fd.get("description"),storage_path:up.path,is_published:!!fd.get("is_published")});});}).then(function(){toast("PDF publish हो गई");pdfForm.reset();loadStudyAdmin();}).catch(function(e){ss.textContent=e.message;toast("Upload failed: "+e.message);}).then(function(){btn.disabled=false;});};
      loadStudyAdmin();
    }
    if(tab==="subscriptions"){
      var psdb=liveDb(),psform=$("subscriptionAdminForm"),psstatus=$("subscriptionAdminStatus"),pslist=$("subscriptionAdminList");
      function renderSubscriptions(){
        if(!psdb||!pslist){if(pslist)pslist.textContent="Firebase connection उपलब्ध नहीं है।";return;}
        psdb.collection("typing_site_subscriptions").orderBy("updatedAtMs","desc").limit(300).get().then(function(snap){
          var rows=snap.docs.map(function(d){return Object.assign({id:d.id},d.data()||{});});
          pslist.innerHTML=rows.length?'<div class="table-wrap"><table class="table"><thead><tr><th>Student</th><th>Plan</th><th>Validity</th><th>Status</th><th>Action</th></tr></thead><tbody>'+rows.map(function(x){return '<tr><td><b>'+esc(x.name||x.userId)+'</b><br><small>'+esc(x.userId)+'</small></td><td>'+esc(x.planTitle||x.planId)+'</td><td>'+esc(x.expiresAt||"—")+'</td><td>'+esc(x.status||"inactive")+'</td><td>'+(x.status==="active"?'<button class="btn btn-g sm" data-sub-off="'+esc(x.id)+'">Deactivate</button>':'<button class="btn btn-p sm" data-sub-on="'+esc(x.id)+'">Activate</button>')+'</td></tr>';}).join("")+'</tbody></table></div>':'अभी कोई subscription नहीं है।';
          [].forEach.call(pslist.querySelectorAll("[data-sub-off]"),function(b){b.onclick=function(){var x=rows.filter(function(z){return z.id===b.getAttribute("data-sub-off");})[0];if(!x||!confirm("इस subscription को deactivate करें?"))return;psdb.collection("typing_site_subscriptions").doc(x.id).update({status:"inactive",updatedAt:new Date().toISOString(),updatedAtMs:Date.now(),updatedBy:u.id}).then(renderSubscriptions).catch(function(e){toast("Deactivate नहीं हुआ: "+(e.code||e.message));});};});
          [].forEach.call(pslist.querySelectorAll("[data-sub-on]"),function(b){b.onclick=function(){var x=rows.filter(function(z){return z.id===b.getAttribute("data-sub-on");})[0];if(!x||!confirm("Subscription फिर activate करें?"))return;var end=Date.parse(x.expiresAt||"");if(!end||end<Date.now())end=Date.now()+((x.planId==="pro"?180:90)*86400000);psdb.collection("typing_site_subscriptions").doc(x.id).update({status:"active",expiresAt:new Date(end).toISOString(),updatedAt:new Date().toISOString(),updatedAtMs:Date.now(),updatedBy:u.id}).then(renderSubscriptions).catch(function(e){toast("Activate नहीं हुआ: "+(e.code||e.message));});};});
        }).catch(function(e){pslist.textContent="Subscriptions लोड नहीं हुईं: "+(e.code||e.message)+" · Firestore Rules जाँचें।";});
      }
      if(psform)psform.onsubmit=function(ev){ev.preventDefault();var fd=new FormData(psform),uid=String(fd.get("userId")||"").trim(),plan=String(fd.get("planId")||"premium"),days=String(fd.get("days")||"90"),expiry=days==="custom"?Date.parse(String(fd.get("expiresOn")||"")):Date.now()+(+days)*86400000;if(!uid||!expiry||expiry<=Date.now()){toast("Student UID और सही expiry date भरें");return;}var title=plan==="pro"?"Pro Combo":"Premium",now=Date.now(),doc={userId:uid,name:String(fd.get("name")||"Student").trim(),planId:plan,planTitle:title,status:"active",startsAt:new Date(now).toISOString(),expiresAt:new Date(expiry).toISOString(),updatedAt:new Date(now).toISOString(),updatedAtMs:now,updatedBy:u.id};psdb.collection("typing_site_subscriptions").doc(uid).set(doc,{merge:true}).then(function(){toast("Subscription activate हो गया");psstatus.textContent=title+" subscription सक्रिय है।";psform.reset();renderSubscriptions();}).catch(function(e){psstatus.textContent="Save नहीं हुआ: "+(e.code||e.message);});};
      renderSubscriptions();
      var reqBox=document.createElement("div");reqBox.className="card pad sec";reqBox.innerHTML='<h2>Subscription Enrollment Requests</h2><p id="subRequestStatus" class="muted small">लोड हो रहा है…</p><div id="subRequestList"></div>';pslist.parentNode.parentNode.parentNode.appendChild(reqBox);
      function renderSubscriptionRequests(){var box=$("subRequestList"),st=$("subRequestStatus");psdb.collection("typing_site_subscription_requests").orderBy("createdAtMs","desc").limit(200).get().then(function(snap){var rows=snap.docs.map(function(d){return Object.assign({id:d.id},d.data()||{});});box.innerHTML=rows.length?'<div class="table-wrap"><table class="table"><thead><tr><th>Student / Plan</th><th>Contact</th><th>Payment</th><th>Action</th></tr></thead><tbody>'+rows.map(function(x){return '<tr><td><b>'+esc(x.name||"")+'</b><br>'+esc(x.planTitle||x.planId||"")+' · ₹'+esc(x.planPrice||"")+'<br><small>'+esc(x.userId||"")+'</small></td><td>'+esc(x.mobile||"")+'<br>'+esc(x.email||"")+'</td><td>'+esc(x.senderName||"")+'<br>UTR: '+esc(x.transactionId||"")+'</td><td>'+esc(x.status||"pending")+'<br>'+(x.status==="pending"?'<button class="btn btn-p sm" data-plan-approve="'+esc(x.id)+'">Approve & Activate</button> <button class="btn btn-g sm" data-plan-reject="'+esc(x.id)+'">Reject</button>':"")+'</td></tr>';}).join("")+'</tbody></table></div>':'अभी कोई request नहीं है।';st.textContent="कुल requests: "+rows.length;[].forEach.call(box.querySelectorAll("[data-plan-approve]"),function(b){b.onclick=function(){var x=rows.filter(function(z){return z.id===b.getAttribute("data-plan-approve");})[0];if(!x||!confirm("UTR verify करके "+x.planTitle+" activate करें?"))return;var now=Date.now();psdb.collection("typing_site_subscriptions").doc(x.userId).set({userId:x.userId,name:x.name||"Student",planId:x.planId,planTitle:x.planTitle,status:"active",startsAt:new Date(now).toISOString(),expiresAt:new Date(now+(x.planId==="pro"?180:90)*86400000).toISOString(),updatedAt:new Date(now).toISOString(),updatedAtMs:now,updatedBy:u.id,requestId:x.id},{merge:true}).then(function(){return psdb.collection("typing_site_subscription_requests").doc(x.id).update({status:"approved",reviewedAt:new Date().toISOString(),reviewedBy:u.id});}).then(function(){PLAN_CACHE[x.userId]=null;toast("Subscription activate हो गया");VIEWS.admin("subscriptions");}).catch(function(e){toast("Activate नहीं हुआ: "+(e.code||e.message));});};});[].forEach.call(box.querySelectorAll("[data-plan-reject]"),function(b){b.onclick=function(){var x=rows.filter(function(z){return z.id===b.getAttribute("data-plan-reject");})[0];if(!x||!confirm("Request reject करें?"))return;psdb.collection("typing_site_subscription_requests").doc(x.id).update({status:"rejected",reviewedAt:new Date().toISOString(),reviewedBy:u.id}).then(function(){VIEWS.admin("subscriptions");}).catch(function(e){toast("Reject नहीं हुआ: "+(e.code||e.message));});};});}).catch(function(e){st.textContent="Requests लोड नहीं हुईं: "+(e.code||e.message)+" · Firestore Rules जाँचें।";});}
      renderSubscriptionRequests();
    }
    if(tab==="enrollments"){
      var erdb=liveDb(),erbox=$("courseRequestsTable"),erst=$("courseRequestStatus");
      function renderCourseRequests(){
        if(!erdb||!erbox){if(erst)erst.textContent="Firebase connection उपलब्ध नहीं है।";return;}
        if(erst)erst.textContent="Enrollment requests लोड हो रहे हैं…";
        erdb.collection("typing_site_course_requests").orderBy("createdAtMs","desc").limit(200).get().then(function(snap){
          if(!erbox.isConnected)return;
          var rows=snap.docs.map(function(d){return Object.assign({id:d.id},d.data()||{});});
          erbox.innerHTML=rows.length?'<table class="table"><thead><tr><th>Student / Course</th><th>Contact</th><th>Payment Verification</th><th>Status / Action</th></tr></thead><tbody>'+rows.map(function(r){return '<tr><td><b>'+esc(r.name||"")+'</b><br><small>'+esc(r.courseTitle||r.courseId||"")+' · ₹'+esc(r.coursePrice==null?"":r.coursePrice)+'</small></td><td>'+esc(r.mobile||"")+'<br>'+esc(r.email||"")+'</td><td><b>Sender:</b> '+esc(r.senderName||"")+'<br><b>UTR / Txn ID:</b> '+esc(r.transactionId||"")+'</td><td><b>'+esc(r.status||"pending")+'</b><br>'+(r.status==="pending"?'<button class="btn btn-p sm" data-approve="'+esc(r.id)+'">Approve</button> <button class="btn btn-g sm" data-reject="'+esc(r.id)+'">Reject</button>':r.status==="approved"?'<button class="btn btn-g sm" data-revoke="'+esc(r.id)+'">Revoke Access</button>':"")+'</td></tr>';}).join("")+'</tbody></table>':'<div class="empty">अभी कोई enrollment request नहीं है।</div>';
          if(erst)erst.textContent="कुल requests: "+rows.length;
          [].forEach.call(erbox.querySelectorAll("[data-approve]"),function(btn){btn.onclick=function(){var r=rows.filter(function(x){return x.id===btn.getAttribute("data-approve");})[0];if(!r||!confirm((r.name||"Student")+" को "+(r.courseTitle||"course")+" का access देना है? Transaction ID verify कर लें।"))return;var now=new Date().toISOString();erdb.collection("typing_site_course_access").doc(r.userId+"_"+r.courseId).set({userId:r.userId,courseId:r.courseId,courseTitle:r.courseTitle,status:"active",approvedAt:now,approvedBy:u.id,requestId:r.id}).then(function(){return erdb.collection("typing_site_course_requests").doc(r.id).update({status:"approved",reviewedAt:now,reviewedBy:u.id});}).then(function(){toast("Course approve हो गया");renderCourseRequests();}).catch(function(e){toast("Approve नहीं हुआ: "+(e.code||e.message));});};});
          [].forEach.call(erbox.querySelectorAll("[data-reject]"),function(btn){btn.onclick=function(){var r=rows.filter(function(x){return x.id===btn.getAttribute("data-reject");})[0];if(!r||!confirm("इस request को reject करना है?"))return;erdb.collection("typing_site_course_requests").doc(r.id).update({status:"rejected",reviewedAt:new Date().toISOString(),reviewedBy:u.id}).then(function(){toast("Request reject कर दी गई");renderCourseRequests();}).catch(function(e){toast("Reject नहीं हुआ: "+(e.code||e.message));});};});
          [].forEach.call(erbox.querySelectorAll("[data-revoke]"),function(btn){btn.onclick=function(){var r=rows.filter(function(x){return x.id===btn.getAttribute("data-revoke");})[0];if(!r||!confirm((r.name||"Student")+" का "+(r.courseTitle||"course")+" access बंद करना है?"))return;var accessRef=erdb.collection("typing_site_course_access").doc(r.userId+"_"+r.courseId),now=new Date().toISOString();btn.disabled=true;btn.textContent="Revoking…";accessRef.update({status:"revoked",revokedAt:now,revokedBy:u.id}).then(function(){toast("Course access revoke कर दिया गया");renderCourseRequests();}).catch(function(e){btn.disabled=false;btn.textContent="Revoke Access";toast("Access revoke नहीं हुआ: "+(e.code||e.message));});};});
        }).catch(function(e){console.error("Course requests load failed",e);if(erst)erst.textContent="Requests लोड नहीं हुईं: "+(e.code||e.message)+" · Enrollment permission और Firestore Rules जाँचें।";if(erbox)erbox.innerHTML='<div class="empty">डेटा लोड नहीं हो सका।</div>';});
      }
      renderCourseRequests();
    }
    if(tab==="courses"&&u.role==="owner"){
      var cdb=liveDb(),cf=$("newCourseForm"),cl=$("ownerCourseList"),cs=$("newCourseStatus"),selector=$("courseEditorSelect"),deleteBtn=$("deleteCourseBtn"),managedCourses=[];
      function courseDocData(c){return {title:c.t,sub:c.sub,price:+c.price,mrp:+c.mrp||+c.price,icon:c.icon||"award",features:c.f||[],active:c.active!==false,createdAt:c.createdAt||new Date().toISOString(),createdBy:c.createdBy||u.id};}
      function findManaged(id){return managedCourses.filter(function(x){return x.id===id;})[0];}
      function fillCourseEditor(id){
        if(!cf)return;
        var c=id==="__new__"?null:findManaged(id);
        cf.elements.title.value=c?c.t:"";cf.elements.sub.value=c?c.sub:"";cf.elements.price.value=c?c.price:"";cf.elements.mrp.value=c?c.mrp:"";cf.elements.features.value=c?(c.f||[]).join("\n"):"";cf.elements.active.checked=c?c.active!==false:true;
        var submit=cf.querySelector('button[type="submit"]');if(submit)submit.textContent=c?"Save Course Changes":"Publish New Course";
        if(deleteBtn)deleteBtn.disabled=!c;
      }
      function drawOwnerCourses(){
        if(!cdb||!cl){if(cl)cl.textContent="Firebase connection उपलब्ध नहीं है।";return;}
        cl.textContent="सभी Courses लोड हो रहे हैं…";
        cdb.collection("typing_site_courses").get().then(function(snap){
          if(!cl.isConnected)return;
          var saved={};snap.docs.forEach(function(d){saved[d.id]=d.data()||{};});
          managedCourses=COURSES.map(function(c){return saved[c.id]?Object.assign({},c,normalizeCourse(c.id,saved[c.id]),{hot:c.hot,createdAt:saved[c.id].createdAt,createdBy:saved[c.id].createdBy}):Object.assign({},c,{active:true});});
          snap.docs.forEach(function(d){if(!COURSES.some(function(c){return c.id===d.id;}))managedCourses.push(normalizeCourse(d.id,d.data()));});
          if(selector){var keep=selector.value;selector.innerHTML='<option value="__new__">+ नया Course जोड़ें</option>'+managedCourses.map(function(c){return '<option value="'+esc(c.id)+'">'+esc(c.t)+' · '+(c.active===false?"Inactive":"Active")+'</option>';}).join("");selector.value=findManaged(keep)?keep:"__new__";fillCourseEditor(selector.value);}
          cl.innerHTML=managedCourses.length?'<div class="table-wrap"><table class="table"><thead><tr><th>Course</th><th>Price / MRP</th><th>Plan Access</th><th>Status</th></tr></thead><tbody>'+managedCourses.map(function(x){var access=x.id==="c1"?"Premium + Pro":(x.id==="c2"?"Pro Combo":(x.id==="c3"?"Premium + Pro":(x.id==="c4"?"Assigned / course access":"Admin assigned")));return '<tr><td><b>'+esc(x.t)+'</b><br><small>'+esc(x.id)+'</small></td><td>₹'+(+x.price||0)+' / ₹'+(+x.mrp||0)+'</td><td>'+access+'</td><td>'+(x.active===false?"Inactive":"Active")+'</td></tr>';}).join("")+'</tbody></table></div>':'कोई Course उपलब्ध नहीं है।';
        }).catch(function(e){if(cl.isConnected)cl.textContent="Courses लोड नहीं हुए: "+(e.code||e.message);if(cs)cs.textContent="Firestore Rules में typing_site_courses का Owner access जाँचें।";});
      }
      if(selector)selector.onchange=function(){fillCourseEditor(selector.value);};
      drawOwnerCourses();
      if(cf)cf.onsubmit=function(ev){
        ev.preventDefault();if(!cdb){if(cs)cs.textContent="Firebase connection उपलब्ध नहीं है।";return;}
        var fd=new FormData(cf),selected=String(fd.get("courseSelect")||"__new__"),title=String(fd.get("title")||"").trim(),sub=String(fd.get("sub")||"").trim(),price=Number(fd.get("price")),mrp=Number(fd.get("mrp"))||price,features=String(fd.get("features")||"").split(/\r?\n/).map(function(x){return x.trim();}).filter(Boolean),active=!!fd.get("active");
        if(!title||!sub||!isFinite(price)||price<1||mrp<price||!features.length){toast("Course की जानकारी सही भरें; MRP, Price से कम नहीं हो सकता।");return;}
        var id=selected==="__new__"?"custom_"+Date.now().toString(36):selected,old=findManaged(id),data={title:title,sub:sub,price:price,mrp:mrp,icon:old&&old.icon||"award",features:features,active:active,createdAt:old&&old.createdAt||new Date().toISOString(),createdBy:old&&old.createdBy||u.id},btn=cf.querySelector('button[type="submit"]');
        if(btn){btn.disabled=true;btn.textContent="Save हो रहा है…";}
        cdb.collection("typing_site_courses").doc(id).set(data,{merge:true}).then(function(){COURSE_OVERRIDES[id]=data;if(!COURSES.some(function(c){return c.id===id;})){var updated=normalizeCourse(id,data),ix=EXTRA_COURSES.findIndex(function(c){return c.id===id;});if(ix>=0)EXTRA_COURSES.splice(ix,1);if(updated.active)EXTRA_COURSES.push(updated);}toast(selected==="__new__"?"नया Course Publish हो गया":"Course Update हो गया");if(cs)cs.textContent="Course का बदलाव Pricing page पर भी लागू हो गया।";drawOwnerCourses();}).catch(function(e){if(cs)cs.textContent="Course save नहीं हुआ: "+(e.code||e.message)+" · Owner Rules जाँचें।";}).then(function(){if(btn){btn.disabled=false;btn.textContent=selected==="__new__"?"Publish New Course":"Save Course Changes";}});
      };
      if(deleteBtn)deleteBtn.onclick=function(){
        var id=selector&&selector.value,c=findManaged(id);if(!c||!confirm(c.t+" को "+(COURSES.some(function(x){return x.id===id;})?"Pricing page से हटाना (inactive करना)":"स्थायी रूप से delete करना")+" चाहते हैं?"))return;
        var op=COURSES.some(function(x){return x.id===id;})?cdb.collection("typing_site_courses").doc(id).set({title:c.t,sub:c.sub,price:c.price,mrp:c.mrp,icon:c.icon||"award",features:c.f||[],active:false,createdAt:c.createdAt||new Date().toISOString(),createdBy:c.createdBy||u.id},{merge:true}):cdb.collection("typing_site_courses").doc(id).delete();
        op.then(function(){toast("Course हटाने का बदलाव सेव हो गया");drawOwnerCourses();if(selector){selector.value="__new__";fillCourseEditor("__new__");}}).catch(function(e){toast("Course delete नहीं हुआ: "+(e.code||e.message));});
      };
    }
    if (tab === "admins" && u.role === "owner") {
      var adb=liveDb(), listEl=$("adminList");
      function drawAdmins() {
        if (!adb || !listEl) return;
        adb.collection("typing_site_admins").get().then(function(snap) {
          if (!listEl.isConnected) return;
          var docs=snap.docs.map(function(d){return {id:d.id,data:d.data()||{}};});
          listEl.innerHTML = docs.length ? '<div class="table-wrap"><table class="table"><thead><tr><th>Email / Role</th><th>Permissions</th><th>Action</th></tr></thead><tbody>' + docs.map(function(x){var selected=Array.isArray(x.data.permissions)?x.data.permissions:[];return '<tr><td>'+esc(x.data.email||x.id)+'<br><small>'+esc(x.data.role||"admin")+'</small></td><td>'+(x.data.role==="admin"?'<select multiple size="5" data-admin-perms="'+esc(x.id)+'">'+ADMIN_PERMISSIONS.map(function(p){return '<option value="'+p[0]+'" '+(selected.indexOf(p[0])>=0?"selected":"")+'>'+p[1]+'</option>';}).join("")+'</select>':"Owner — Full access")+'</td><td>'+(x.data.role==="admin"?'<button class="btn btn-p sm" data-save-admin="'+esc(x.id)+'">Save access</button> <button class="btn btn-g sm" data-remove-admin="'+esc(x.id)+'">हटाएँ</button>':"Protected")+'</td></tr>';}).join("") + '</tbody></table></div>' : '<p class="muted">अभी कोई Admin नहीं जोड़ा गया।</p>';
          [].forEach.call(listEl.querySelectorAll("[data-save-admin]"),function(btn){btn.onclick=function(){var id=btn.getAttribute("data-save-admin"),sel=listEl.querySelector('[data-admin-perms="'+id+'"]'),permissions=Array.prototype.slice.call(sel.selectedOptions).map(function(o){return o.value;});adb.collection("typing_site_admins").doc(id).update({permissions:permissions}).then(function(){toast("Admin permissions update हो गईं");drawAdmins();}).catch(function(e){toast("Permissions save नहीं हुईं: "+(e.code||e.message));});};});
          [].forEach.call(listEl.querySelectorAll("[data-remove-admin]"),function(btn){btn.onclick=function(){var id=btn.getAttribute("data-remove-admin");if(!confirm("इस Admin का access हटाएँ?"))return;adb.collection("typing_site_admins").doc(id).delete().then(function(){toast("Admin access हटा दिया गया");drawAdmins();}).catch(function(){toast("Firestore Rules जाँचें।");});};});
        }).catch(function(){if(listEl.isConnected)listEl.textContent="Admin सूची नहीं खुली। Firestore Rules publish करें।";});
      }
      drawAdmins();
      var adminForm=$("adminAdd");
      if(adminForm)adminForm.onsubmit=function(ev){ev.preventDefault();var fd=new FormData(adminForm),id=String(fd.get("uid")).trim(),email=String(fd.get("email")).trim(),name=String(fd.get("name")||"").trim();if(id===u.id){toast("आप पहले से Owner हैं");return;}adb.collection("typing_site_admins").doc(id).set({role:"admin",email:email,name:name,permissions:Array.prototype.slice.call(adminForm.elements.permissions.selectedOptions).map(function(o){return o.value;}),createdAt:new Date().toISOString(),createdBy:u.id}).then(function(){toast("Admin जोड़ दिया गया");adminForm.reset();drawAdmins();}).catch(function(){toast("Admin नहीं जुड़ा। UID और Firestore Rules जाँचें।");});};
    }
    if (tab === "mocksite") {
      var msdb=liveDb(), msstatus=$("mockSiteContentStatus"), mslist=$("mockSiteContentList"), mseditor=$("mockSiteEditor"), msdata={categories:[],tests:[]}, msbusy=false;
      var msCatalog=[
        {id:"up_other_state",name:"UP & OTHER STATE EXAMS",subs:[{id:"upsssc",name:"UPSSSC EXAM",items:[{id:"up_special",name:"UP SPECIAL",tests:["UP SPECIAL — DAY 01","UP SPECIAL — DAY 02","UP SPECIAL — DAY 03"]},{id:"up_vpo_vdo",name:"VPO / VDO",tests:["UPSSSC COMBINED INTERMEDIATE — MOCK TEST 01"]},{id:"up_ja_steno",name:"JUNIOR ASSISTANT / STENOGRAPHER",tests:[]},{id:"up_other",name:"OTHER UPSSSC EXAMS",tests:[]}]},{id:"rajasthan",name:"RAJASTHAN STATE EXAM",items:[{id:"rajasthan",name:"Rajasthan State Exam",tests:[]}]},{id:"up_police",name:"UP POLICE EXAM",items:[{id:"up_police",name:"UP Police Exam",tests:[]}]},{id:"other_state",name:"OTHER STATE EXAMS",items:[{id:"other_state",name:"Other State Exams",tests:[]}]}]},
        {id:"ssc",name:"SSC EXAMS",subs:[{id:"ssc_mts",name:"SSC MTS",items:[{id:"ssc_mts",name:"SSC MTS",tests:["SSC MTS — FULL MOCK TEST 01"]}]},{id:"ssc_chsl",name:"SSC CHSL",items:[{id:"ssc_chsl",name:"SSC CHSL",tests:["SSC CHSL — FULL MOCK TEST 01","SSC CHSL — FULL MOCK TEST 02"]}]},{id:"ssc_cgl",name:"SSC CGL",items:[{id:"ssc_cgl",name:"SSC CGL",tests:["SSC CGL — FULL MOCK TEST 01","SSC CGL — FULL MOCK TEST 02"]}]},{id:"ssc_steno",name:"SSC STENOGRAPHER",items:[{id:"ssc_steno",name:"SSC Stenographer",tests:["SSC Stenographer — FULL MOCK TEST 01","SSC Stenographer — FULL MOCK TEST 02"]}]}]},
        {id:"railway",name:"RAILWAY EXAMS",subs:[{id:"rrb_ntpc",name:"RRB NTPC",items:[{id:"rrb_ntpc",name:"RRB NTPC",tests:["RRB NTPC — FULL MOCK TEST 01"]}]},{id:"rrb_group_d",name:"RRB GROUP D",items:[{id:"rrb_group_d",name:"RRB Group D",tests:["RRB Group D — FULL MOCK TEST 01"]}]},{id:"rrb_alp",name:"RRB ALP",items:[{id:"rrb_alp",name:"RRB ALP",tests:["RRB ALP — FULL MOCK TEST 01"]}]},{id:"rrb_technician",name:"RRB TECHNICIAN",items:[{id:"rrb_technician",name:"RRB Technician",tests:["RRB Technician — FULL MOCK TEST 01"]}]},{id:"rrb_je",name:"RRB JE",items:[{id:"rrb_je",name:"RRB JE",tests:["RRB JE — FULL MOCK TEST 01"]}]},{id:"rrb_rpf",name:"RPF CONSTABLE / SI",items:[{id:"rrb_rpf",name:"RPF Constable / SI",tests:["RPF — FULL MOCK TEST 01"]}]}]},
        {id:"teaching",name:"TEACHING EXAMS",subs:[{id:"tgt",name:"UP TGT",items:[{id:"tgt_gs",name:"UP TGT — GS",tests:["UP TGT GS — MOCK TEST 01"]},{id:"tgt_sst",name:"UP TGT — SST",tests:["UP TGT SST — MOCK TEST 01"]},{id:"tgt_biology",name:"UP TGT — BIOLOGY",tests:["UP TGT Biology — MOCK TEST 01"]},{id:"tgt_science",name:"UP TGT — SCIENCE",tests:["UP TGT Science — MOCK TEST 01"]},{id:"tgt_maths",name:"UP TGT — MATHS",tests:["UP TGT Maths — MOCK TEST 01"]},{id:"tgt_hindi",name:"UP TGT — HINDI",tests:["UP TGT Hindi — MOCK TEST 01"]}]},{id:"tet",name:"UP SUPER TET",items:[{id:"tet",name:"UP SUPER TET",tests:["UP SUPER TET — MOCK TEST 01","UP SUPER TET — MOCK TEST 02","UP SUPER TET — MOCK TEST 03","UP SUPER TET — MOCK TEST 04","UP SUPER TET — MOCK TEST 05","UP SUPER TET — MOCK TEST 06","UP SUPER TET — MOCK TEST 07","UP SUPER TET — MOCK TEST 08","UP SUPER TET — MOCK TEST 09","UP SUPER TET — MOCK TEST 10","UP SUPER TET — MOCK TEST 11","UP SUPER TET — MOCK TEST 12"]}]}]},
        {id:"pcs",name:"UP PCS",subs:[{id:"pcs",name:"UP PCS — GENERAL STUDIES",items:[{id:"pcs",name:"UP PCS — GENERAL STUDIES",tests:["UP PCS — MOCK TEST 01"]}]}]},
        {id:"live_test",name:"LIVE TEST",subs:[{id:"live_test",name:"LIVE TEST",items:[{id:"daily_quiz",name:"DAILY QUIZ",tests:["DAILY QUIZ — DAY 01","DAILY QUIZ — DAY 02","DAILY QUIZ — DAY 03"]},{id:"weekly_gs_test",name:"WEEKLY GS TEST",tests:["WEEKLY GS TEST — TEST 01"]}]}]}
      ];
      function safeMsData(){msdata.categories=Array.isArray(msdata.categories)?msdata.categories:[];msdata.tests=Array.isArray(msdata.tests)?msdata.tests:[];msdata.tests=msdata.tests.filter(function(x){return x&&x.id&&x.categoryId;});}
      function allCatalogItems(){var out=[];msCatalog.forEach(function(g){g.subs.forEach(function(sub){sub.items.forEach(function(it){out.push({sectionId:g.id,sectionName:g.name,subsectionId:sub.id,subsectionName:sub.name,id:it.id,name:it.name,tests:it.tests||[]});});});});return out;}
      function renderMockSiteAdmin(){
        safeMsData();
        var items=allCatalogItems();
        if(msstatus)msstatus.textContent="Exam catalogue · "+msCatalog.length+" मुख्य Sections · "+items.length+" Sub-sections · "+msdata.tests.length+" Admin-created Tests";
        if(mslist)mslist.innerHTML=msCatalog.map(function(g){return '<div class="card pad" style="margin-top:10px"><b>'+esc(g.name)+'</b>'+g.subs.map(function(sub){return '<p class="muted small" style="margin:7px 0 0"><b>'+esc(sub.name)+'</b> · '+sub.items.map(function(it){return esc(it.name);}).join(" / ")+'</p>';}).join("")+'</div>';}).join("");
        if(!mseditor)return;
        mseditor.innerHTML='<form id="mockSiteForm" class="form"><label class="field"><span>मुख्य Section चुनें</span><select name="sectionId" required><option value="">Section चुनें</option>'+msCatalog.map(function(g){return '<option value="'+g.id+'">'+esc(g.name)+'</option>';}).join("")+'</select></label><label class="field"><span>Sub-section / Exam चुनें</span><select name="subSectionId" required><option value="">पहले Section चुनें</option></select></label><label class="field"><span>Exam / विषय चुनें</span><select name="categoryId" required><option value="">पहले Sub-section चुनें</option></select></label><label class="field"><span>इस Exam का Test चुनें</span><select name="testId" required><option value="">पहले Sub-section चुनें</option></select></label><label class="field" id="msNewTestWrap" hidden><span>नए Test का नाम</span><input name="newTitle" maxlength="100" placeholder="जैसे UP Special Mock 04"></label><label class="field"><span>समय (मिनट)</span><input name="minutes" type="number" min="1" max="300" value="60" required></label><div class="rule small">A–D विकल्प अनिवार्य हैं। E वैकल्पिक है। सही उत्तर A–E में से चुनें।</div><label class="field"><span>प्रश्न</span><textarea name="question" rows="3" required placeholder="पूरा प्रश्न लिखें"></textarea></label><div class="row2"><label class="field"><span>विकल्प A</span><input name="o0" required></label><label class="field"><span>विकल्प B</span><input name="o1" required></label><label class="field"><span>विकल्प C</span><input name="o2" required></label><label class="field"><span>विकल्प D</span><input name="o3" required></label><label class="field"><span>विकल्प E (वैकल्पिक)</span><input name="o4"></label></div><label class="field"><span>सही उत्तर</span><select name="answer"><option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option><option value="4">E</option></select></label><button class="btn btn-p" type="submit">प्रश्न Publish करें</button></form>';
        var f=$("mockSiteForm");if(!f)return;
        function updateSubsections(){var g=msCatalog.filter(function(x){return x.id===f.elements.sectionId.value;})[0];f.elements.subSectionId.innerHTML='<option value="">Sub-section चुनें</option>'+(g?g.subs.map(function(sub,i){return '<option value="'+i+'">'+esc(sub.name)+'</option>';}).join(""):"");f.elements.categoryId.innerHTML='<option value="">पहले Sub-section चुनें</option>';f.elements.testId.innerHTML='<option value="">पहले Exam चुनें</option>';$("msNewTestWrap").hidden=true;}
        function updateCategories(){var g=msCatalog.filter(function(x){return x.id===f.elements.sectionId.value;})[0],sub=g&&g.subs[+f.elements.subSectionId.value];f.elements.categoryId.innerHTML='<option value="">Exam / विषय चुनें</option>'+(sub?sub.items.map(function(it){return '<option value="'+esc(it.id)+'">'+esc(it.name)+'</option>';}).join(""):"");f.elements.testId.innerHTML='<option value="">पहले Exam चुनें</option>';$("msNewTestWrap").hidden=true;}
        function updateTests(){var item=allCatalogItems().filter(function(x){return x.id===f.elements.categoryId.value;})[0];var existing=msdata.tests.filter(function(x){return x.categoryId===f.elements.categoryId.value;});var names=item?(item.tests||[]).slice():[];existing.forEach(function(x){if(names.indexOf(x.title)<0)names.push(x.title);});f.elements.testId.innerHTML='<option value="">Test चुनें</option>'+names.map(function(n){var found=existing.filter(function(x){return x.title===n;})[0];return '<option value="'+(found?esc(found.id):"__new:"+esc(n))+'">'+esc(n)+'</option>';}).join("")+'<option value="__new">+ नया Test बनाएँ</option>';$("msNewTestWrap").hidden=true;}
        f.elements.sectionId.onchange=updateSubsections;
        f.elements.subSectionId.onchange=updateCategories;
        f.elements.categoryId.onchange=updateTests;
        f.elements.testId.onchange=function(){$("msNewTestWrap").hidden=this.value!=="__new";var x=msdata.tests.filter(function(t){return t.id===this.value;},this)[0];if(x)f.elements.minutes.value=+x.minutes||60;};
        f.onsubmit=function(ev){
          ev.preventDefault();if(msbusy||!msdb)return;
          var fd=new FormData(f),cid=String(fd.get("categoryId")||""),tid=String(fd.get("testId")||""),title=String(fd.get("newTitle")||"").trim(),question=String(fd.get("question")||"").trim(),opts=[0,1,2,3,4].map(function(i){return String(fd.get("o"+i)||"").trim();});
          if(!question||opts.slice(0,4).some(function(x){return !x;})){toast("प्रश्न और A–D विकल्प भरना जरूरी है");return;}
          if(+fd.get("answer")===4&&!opts[4]){toast("सही उत्तर E चुना है, लेकिन E विकल्प खाली है");return;}
          opts=opts.filter(function(x){return !!x;});
          var item=allCatalogItems().filter(function(x){return x.id===cid;})[0];if(!item){toast("पहले वैध Sub-section चुनें");return;}
          var cat=msdata.categories.filter(function(c){return c.id===cid;})[0];if(!cat){cat={id:cid,name:item.name,sectionId:item.sectionId};msdata.categories.push(cat);}
          var test=null;
          if(tid==="__new"||tid.indexOf("__new:")===0){var existingName=tid.indexOf("__new:")===0?tid.slice(6):"";title=title||existingName;if(!title){toast("नए Test का नाम भरें");return;}test=msdata.tests.filter(function(x){return x.categoryId===cid&&String(x.title).toLowerCase()===title.toLowerCase();})[0];if(!test){test={id:"mock-"+uid(),categoryId:cid,sectionId:item.sectionId,title:title,minutes:+fd.get("minutes")||60,questions:[]};msdata.tests.push(test);}}
          else test=msdata.tests.filter(function(x){return x.id===tid&&x.categoryId===cid;})[0];
          if(!test){toast("यह built-in test अभी Admin database में नहीं है। नया Test चुनकर इसी Sub-section में publish करें।");return;}
          test.minutes=+fd.get("minutes")||test.minutes||60;test.questions=Array.isArray(test.questions)?test.questions:[];
          test.questions.push({id:"q-"+uid(),text:question,options:opts,answer:+fd.get("answer")});
          msbusy=true;var btn=f.querySelector('button[type="submit"]');if(btn){btn.disabled=true;btn.textContent="Publish हो रहा है…";}
          msdb.collection("mock_website_content").doc("public").set({categories:msdata.categories,tests:msdata.tests,updatedAt:new Date().toISOString(),updatedBy:u.id}).then(function(){toast("चुने हुए Sub-section में Mock Test प्रश्न Publish हो गया");f.reset();renderMockSiteAdmin();}).catch(function(e){console.error("Mock Website publish failed",e);toast("Publish नहीं हुआ: "+(e.code||e.message)+" · Firestore Rules जाँचें");}).then(function(){msbusy=false;});
        };
      }
      if(msdb){msdb.collection("mock_website_content").doc("public").get().then(function(d){if(d.exists)msdata=Object.assign(msdata,d.data()||{});renderMockSiteAdmin();}).catch(function(e){if(msstatus)msstatus.textContent="डेटा नहीं खुला: "+(e.code||e.message)+" · Firestore Rules जाँचें";if(mseditor)mseditor.textContent="Sections लोड नहीं हुए। Firebase Rules और connection जाँचें।";});}
      else if(msstatus)msstatus.textContent="Firebase कनेक्शन उपलब्ध नहीं है।";
    }

    if(tab==="batchcontent"){
      var bcdb=liveDb(),bcform=$("batchContentForm"),bcstatus=$("batchContentStatus"),bclist=$("batchContentList"),bcselect=$("batchCourseSelect");
      function loadBatchContent(){
        if(!bcdb){if(bcstatus)bcstatus.textContent="Firebase connection उपलब्ध नहीं है।";return;}
        if(bcselect)bcselect.innerHTML='<option value="">Courses लोड हो रहे हैं…</option>';
        if(bclist)bclist.textContent="Published content लोड हो रहा है…";
        var courses=[];
        // Course picker and published content load independently so one denied/slow query cannot freeze both.
        bcdb.collection("typing_site_courses").get().then(function(snap){
          courses=snap.docs.map(function(d){return normalizeCourse(d.id,d.data()||{});});
          if(!courses.length)courses=allCourses().filter(function(c){return c.active!==false;});
          if(bcselect)bcselect.innerHTML='<option value="">Course चुनें</option>'+courses.map(function(c){return '<option value="'+esc(c.id)+'">'+esc(c.t||c.id)+'</option>';}).join("");
          if(bcstatus)bcstatus.textContent="Course सूची लोड हो गई।";
          if(bclist){var old=bclist.querySelectorAll("[data-batch-delete]");[].forEach.call(old,function(b){b.disabled=false;});}
        }).catch(function(e){
          courses=allCourses().filter(function(c){return c.active!==false;});
          if(bcselect)bcselect.innerHTML='<option value="">Course चुनें</option>'+courses.map(function(c){return '<option value="'+esc(c.id)+'">'+esc(c.t||c.id)+'</option>';}).join("");
          if(bcstatus)bcstatus.textContent="Firestore course सूची नहीं खुली; उपलब्ध built-in courses दिखाए गए ("+(e.code||e.message)+").";
        });
        bcdb.collection("typing_site_course_content").get().then(function(snap){
          var rows=snap.docs.map(function(d){return Object.assign({id:d.id},d.data()||{});});
          rows.sort(function(a,b){return (+a.order||0)-(+b.order||0);});
          if(bclist)bclist.innerHTML=rows.length?rows.map(function(x){var c=courses.filter(function(z){return z.id===x.courseId;})[0];return '<div class="card pad" style="margin:8px 0"><b>'+esc(x.title||"Untitled")+'</b><p class="muted small">'+esc(c?c.t:x.courseId)+' · '+esc(x.type||"")+' · '+esc(x.sectionTitle||"General")+'</p><button class="btn btn-g sm" data-batch-delete="'+esc(x.id)+'">Delete</button></div>';}).join(""):'अभी कोई content publish नहीं हुआ है।';
        }).catch(function(e){if(bclist)bclist.textContent="Published content load नहीं हुआ: "+(e.code||e.message);});
      }
      loadBatchContent();
      var bctype=$("batchContentType"),bctest=$("batchTestSelect");
      function updateBatchTestPicker(){
        if(!bctype||!bctest)return;
        var show=bctype.value==="typing-test",create=bctype.value==="new-passage";
        bctest.parentElement.hidden=!show;
        ["batchNewExamWrap","batchNewLangWrap","batchNewTextWrap","batchNewRulesWrap"].forEach(function(id){var el=$(id);if(el)el.hidden=!create;});
        if(show){var ts=visibleTests();bctest.innerHTML='<option value="">Typing Test चुनें</option>'+ts.map(function(t){return '<option value="'+esc(t.id)+'">'+esc(t.title)+" · "+esc((exam(t.exam)||{}).name||t.exam)+" · "+esc(t.layout)+"</option>";}).join("");}
        if(create){var es=$("batchNewExam"),course=String(bcselect&&bcselect.value||""),courseExam={c1:"paid-c1",c2:"paid-c2",c3:"paid-c3",c4:"paid-c4"}[course];if(es)es.innerHTML=courseExam?'<option value="'+courseExam+'">केवल इस Paid Course के लिए</option>':'<option value="">पहले Paid Course चुनें</option>';}
      }
      if(bctype)bctype.onchange=updateBatchTestPicker;
      if(bcselect)bcselect.onchange=updateBatchTestPicker;
      updateBatchTestPicker();
      if(bcform)bcform.onsubmit=function(ev){
        ev.preventDefault();
        var fd=new FormData(bcform),courseId=String(fd.get("courseId")||""),type=String(fd.get("type")||"note"),title=String(fd.get("title")||"").trim(),url=String(fd.get("url")||"").trim(),testId=String(fd.get("testId")||"");
        if(!courseId){toast("Course चुनें");return;}
        var selectedTest=type==="typing-test"?test(testId):null;
        if(type==="typing-test"&&!selectedTest){toast("मौजूदा Typing Test चुनें");return;}
        if(type==="new-passage"){
          var examId=String(fd.get("newExam")||""),language=String(fd.get("newLang")||"hi"),passageText=String(fd.get("newPassageText")||"").trim(),courseExam={c1:"paid-c1",c2:"paid-c2",c3:"paid-c3",c4:"paid-c4"}[courseId];if(courseExam)examId=courseExam;var ex=exam(examId);
          if(!ex||!passageText){toast("Paid Course और पूरा Passage भरें");return;}var passageWordCount=passageText.split(/\s+/).filter(Boolean).length;if(courseExam&&(passageWordCount<450||passageWordCount>550)){toast("Paid Course passage 450–550 शब्द का रखें (लगभग 500 शब्द)। अभी "+passageWordCount+" शब्द हैं।");return;}
          var layout=(ex.layouts||[]).filter(function(l){return langOf(l)===language;})[0];
          if(!layout){toast("इस परीक्षा में चुनी हुई भाषा उपलब्ध नहीं है");return;}
          var pid="batch-"+uid(),customMinutes=Math.max(1,Math.min(60,+fd.get("newMinutes")||10)),customMaxWords=Math.max(0,Math.min(3000,+fd.get("newMaxWords")||0)),customBackspace=String(fd.get("newBackspace")||"all"),p={id:pid,custom:true,title:title||"New Passage",lang:language,text:passageText.replace(/\\s+/g," "),exams:[examId],min:customMinutes,difficulty:String(fd.get("newDifficulty")||"moderate"),rules:{minutes:customMinutes,maxWords:customMaxWords,backspace:["all","off","prev2"].indexOf(customBackspace)>=0?customBackspace:"all"},createdAt:new Date().toISOString()};
          var local=get("passages",[]);local.push(p);put("passages",local);
          saveAdminContent().then(function(ok){
            if(!ok){toast("Passage cloud में save नहीं हुआ; Firestore Rules जाँचें।");return;}
            var made=tests().filter(function(t){return t.exam===examId&&t.pid===pid&&t.layout===layout;})[0];
            if(!made){toast("Passage save हुआ, लेकिन Test generate नहीं हुआ।");return;}
            var item={courseId:courseId,type:"typing-test",title:made.title,sectionTitle:String(fd.get("sectionTitle")||"General").trim()||"General",description:String(fd.get("description")||"").trim(),url:"",testId:made.id,order:+fd.get("order")||0,active:true,createdAt:new Date().toISOString(),createdBy:u.id};
            bcdb.collection("typing_site_course_content").add(item).then(function(){toast("नया Passage/Test Course में जोड़ दिया गया");bcform.reset();updateBatchTestPicker();loadBatchContent();}).catch(function(e){toast("Passage save हुआ, Batch link नहीं जुड़ा: "+(e.code||e.message));});
          });return;
        }
        if(type!=="typing-test"&&!title){toast("Title भरें");return;}
        if((type==="pdf"||type==="video"||type==="link")&&!url){toast("इस Content के लिए URL भरें");return;}
        if(type==="typing-test")title=title||selectedTest.title;
        var payload={courseId:courseId,type:type,title:title,sectionTitle:String(fd.get("sectionTitle")||"General").trim()||"General",description:String(fd.get("description")||"").trim(),url:url,testId:type==="typing-test"?testId:"",order:+fd.get("order")||0,active:true,createdAt:new Date().toISOString(),createdBy:u.id};
        bcdb.collection("typing_site_course_content").add(payload).then(function(){toast("Course content publish हो गया");bcform.reset();updateBatchTestPicker();loadBatchContent();}).catch(function(e){toast("Publish नहीं हुआ: "+(e.code||e.message));});
      };
      if(bclist)bclist.addEventListener("click",function(ev){var b=ev.target.closest("[data-batch-delete]");if(!b||!confirm("यह content delete करें?"))return;var id=b.getAttribute("data-batch-delete");bcdb.collection("typing_site_course_content").doc(id).delete().then(function(){toast("Content delete हो गया");loadBatchContent();}).catch(function(e){toast("Delete नहीं हुआ: "+(e.code||e.message));});});
    }
    var pf = $("pf");
    if (pf) {
      pf.text.addEventListener("input", function () { $("wc").textContent = this.value.trim().split(/\s+/).filter(Boolean).length + " शब्द"; });
      pf.onsubmit = function (ev) {
        ev.preventDefault(); var fd = new FormData(pf), ps = get("passages", []);
        ps.push({ id: "c-" + uid(), custom: true, title: String(fd.get("title")).trim(), lang: fd.get("lang"), text: String(fd.get("text")).replace(/\s+/g, " ").trim(), exams: fd.getAll("exams"), difficulty: fd.get("difficulty") || "moderate", min: fd.get("min") ? +fd.get("min") : null, createdAt: new Date().toISOString() });
        put("passages", ps); saveAdminContent().then(function(ok){toast(ok?"पैसेज सभी छात्रों के लिए प्रकाशित":"पैसेज इस ब्राउज़र में सेव हुआ; Cloud publish जाँचें");route();});
      };
      on("[data-del]", "click", function () { var id = this.getAttribute("data-del"); put("passages", get("passages", []).filter(function (p) { return p.id !== id; })); CLOUD_ADMIN_CONTENT.passages=(CLOUD_ADMIN_CONTENT.passages||[]).filter(function(p){return p.id!==id;}); saveAdminContent().then(function(){route();}); });
    }
    var jf = $("jf");
    if (jf) jf.onsubmit = function (ev) {
      ev.preventDefault(); var fd=new FormData(jf), id=String(fd.get("jobId")||"").trim();
      var detailRows=String(fd.get("details")||"").split(/\r?\n/).map(function(line){var p=line.split("::");return {title:String(p.shift()||"").trim(),content:p.join("::").trim()};}).filter(function(x){return x.title&&x.content;});
      var row={id:id||"u-"+uid(),t:String(fd.get("t")||"").trim(),org:String(fd.get("org")||"").trim(),cat:fd.get("cat"),st:fd.get("st"),q:String(fd.get("q")||"").trim(),dates:String(fd.get("dates")||"").trim(),details:detailRows,exam:fd.get("exam")};
      var local=get("jobs",[]).filter(function(x){return x.id!==row.id;}); if(!id)local.unshift(row); else if(get("jobs",[]).some(function(x){return x.id===id;}))local.unshift(row);
      CLOUD_ADMIN_CONTENT.jobs=(CLOUD_ADMIN_CONTENT.jobs||[]).filter(function(x){return x.id!==row.id;}).concat([row]); put("jobs",local); CLOUD_ADMIN_CONTENT.deletedJobIds=(CLOUD_ADMIN_CONTENT.deletedJobIds||[]).filter(function(x){return x!==row.id;});
      saveAdminContent().then(function(ok){toast(ok?(id?"भर्ती और Subsections अपडेट हो गए":"नई भर्ती जोड़ दी गई"):"Cloud में सेव नहीं हुआ; Firestore Rules जाँचें");route();});
    };
    on("[data-job-edit]","click",function(){
      var id=this.getAttribute("data-job-edit"),j=jobs().filter(function(x){return x.id===id;})[0];if(!j||!jf)return;
      ["jobId","t","org","cat","st","q","dates","exam"].forEach(function(k){if(jf.elements[k])jf.elements[k].value=k==="jobId"?j.id:(j[k]||"");});
      jf.elements.details.value=(j.details||[]).map(function(x){return (x.title||"")+" :: "+(x.content||"");}).join("\n");
      jf.scrollIntoView({behavior:"smooth",block:"start"});toast("भर्ती Edit करने के लिए खुल गई");
    });
    on("[data-job-del]","click",function(){
      var id=this.getAttribute("data-job-del");if(!confirm("इस भर्ती को वेबसाइट से हटाएँ?"))return;
      put("jobs",get("jobs",[]).filter(function(x){return x.id!==id;}));
      CLOUD_ADMIN_CONTENT.jobs=(CLOUD_ADMIN_CONTENT.jobs||[]).filter(function(x){return x.id!==id;});
      if(JOBS.some(function(x){return x.id===id;})&&(CLOUD_ADMIN_CONTENT.deletedJobIds||[]).indexOf(id)<0)(CLOUD_ADMIN_CONTENT.deletedJobIds|| (CLOUD_ADMIN_CONTENT.deletedJobIds=[])).push(id);
      saveAdminContent().then(function(ok){toast(ok?"भर्ती हटाई गई":"Cloud में delete सेव नहीं हुआ");route();});
    });
    var nf = $("nf");
    if (nf) nf.onsubmit = function (ev) {
      ev.preventDefault();
      var fd = new FormData(nf), title=String(fd.get("title")||"").trim(), content=String(fd.get("content")||"").trim(), kind=String(fd.get("kind")||"article"), id=String(fd.get("noticeId")||"").trim();
      if(!title||!content){toast("शीर्षक और पूरा कंटेंट भरें");return;}
      var row={id:id||"article-"+uid(),kind:kind,title:title,excerpt:String(fd.get("excerpt")||"").trim(),image:String(fd.get("image")||"").trim(),content:content,url:String(fd.get("url")||"").trim(),category:String(fd.get("category")||"Latest Vacancy"),author:String(fd.get("author")||"JobAlerT Official").trim(),d:id?((notices().filter(function(x){return x.id===id;})[0]||{}).d||new Date().toISOString().slice(0,10)):new Date().toISOString().slice(0,10),tag:String(fd.get("tag")||"Job Alert").trim(),status:String(fd.get("status")||"published"),createdAt:id?((notices().filter(function(x){return x.id===id;})[0]||{}).createdAt||new Date().toISOString()):new Date().toISOString(),updatedAt:new Date().toISOString(),t:title,slug:title.toLowerCase().replace(/[^a-z0-9\\u0900-\\u097f]+/g,"-").replace(/^-|-$/g,"")};
      var all=mergeAdminRows(mergeAdminRows(DEFAULT_PUBLIC_NOTICES,CLOUD_ADMIN_CONTENT.notices||[]),get("notices",[])).filter(function(x){return x.id!==row.id;});
      all.unshift(row); put("notices",all); CLOUD_ADMIN_CONTENT.notices=all; CLOUD_ADMIN_CONTENT.deletedNoticeIds=(CLOUD_ADMIN_CONTENT.deletedNoticeIds||[]).filter(function(x){return x!==row.id;});
      saveAdminContent().then(function(ok){toast(ok?(id?"सूचना अपडेट हो गई":"सूचना Publish हो गई"):"Cloud में सेव नहीं हुआ; Firestore Rules जाँचें");route();});
    };
    on("[data-article-edit]", "click", function(){
      var id=this.getAttribute("data-article-edit"), n=notices().filter(function(x){return x.id===id;})[0]; if(!n||!nf)return;
      ["noticeId","kind","title","excerpt","image","category","url","tag","content","author","status"].forEach(function(k){var el=nf.elements[k];if(el)el.value=k==="noticeId"?n.id:(n[k]!==undefined?n[k]:(k==="kind"?"notice":k==="tag"?(n.tag||"Job Alert"):k==="status"?(n.status||"published"):""));});
      nf.scrollIntoView({behavior:"smooth",block:"start"}); toast("सूचना Edit करने के लिए खुल गई");
    });
    on("[data-article-del]", "click", function(){
      var id=this.getAttribute("data-article-del");
      if((CLOUD_ADMIN_CONTENT.deletedNoticeIds||[]).indexOf(id)<0)CLOUD_ADMIN_CONTENT.deletedNoticeIds=(CLOUD_ADMIN_CONTENT.deletedNoticeIds||[]).concat([id]);
      put("notices",get("notices",[]).filter(function(n){return n.id!==id;}));
      CLOUD_ADMIN_CONTENT.notices=(CLOUD_ADMIN_CONTENT.notices||[]).filter(function(n){return n.id!==id;});
      saveAdminContent().then(function(ok){toast(ok?"सूचना हटाई गई":"Cloud से delete नहीं हुआ; Firestore Rules जाँचें");route();});
    });
    if(stopAdminLive.length)return {destroy:function(){stopAdminLive.forEach(function(stop){if(typeof stop==="function")stop();});}};
  };


  /* ================= simple (blue) layout ================= */
  var SGROUP = { study: "study", home: "home", exams: "exams", aayog: "exams", exam: "exams", test: "exams", result: "results", results: "results", daily: "daily", courses: "courses", plans: "courses", login: "login", register: "login" };
  function keysFor(t) { var e = exam(t.exam); if (t.charLimit) return t.charLimit; var target = e ? e.target[langOf(t.layout)] : 25; if (target > 0) return t.min * target * 5; return t.min * 25 * 5; }
  function pickTests(n) {
    var seen = {}, out = [];
    visibleTests().forEach(function (t) { var k = t.exam + t.layout; if (!seen[k]) { seen[k] = 1; out.push(t); } });
    return n ? out.slice(0, n) : out;
  }
  function resultRows(data) {
    return (data||[]).filter(function(a){return a.exam!=="practice";}).map(function(a){var e=exam(a.exam);return {name:a.name,exam:(e?e.name:a.title)+" · "+(LAYOUT[a.layout]||a.layout),g:a.gross,n:a.net,id:null,ex:a.exam};}).sort(function(a,b){return b.n-a.n;});
  }
  function resultTable(rows, page, per) {
    var start = page * per, list = rows.slice(start, start + per), pages = Math.max(1, Math.ceil(rows.length / per));
    var cards = list.map(function (r, i) {
      var rank = start + i + 1, medal = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : "🏅";
      return '<article class="lb-entry"><div class="lb-rank"><span>' + medal + '</span><b>#' + rank + '</b></div><div class="lb-person"><strong>' + esc(r.name) + (r.sample ? ' <i class="smp-t">नमूना</i>' : '') + '</strong><small>' + esc(r.exam) + '</small></div><div class="lb-metrics"><div><small>Gross Speed</small><b>' + n2(r.g) + '</b></div><div><small>Net Speed</small><b>' + n2(r.n) + '</b></div></div></article>';
    }).join("");
    return '<div class="lb-board"><div class="lb-list">' + cards + '</div><div class="rt-pg"><button class="btn btn-g sm" data-pg="' + (page - 1) + '"' + (page <= 0 ? " disabled" : "") + '>पिछला</button><button class="btn btn-g sm" data-pg="' + (page + 1) + '"' + (page >= pages - 1 ? " disabled" : "") + '>अगला</button><span>पेज ' + (page + 1) + ' / ' + pages + '</span></div></div>';
  }
  function bindTable(el, rows, per) {
    function draw(p) { el.innerHTML = resultTable(rows, p, per); [].forEach.call(el.querySelectorAll("[data-pg]"), function (b) { b.onclick = function () { draw(+this.getAttribute("data-pg")); }; }); }
    draw(0);
  }
  function bindLiveTable(el,per) {
    if(!el)return function(){};
    return watchLiveCollection("typing_site_attempts",function(data,err){if(!el.isConnected)return;if(err){el.innerHTML='<div class="empty">Live speed board अभी उपलब्ध नहीं है। Firestore rules जाँचें।</div>';return;}var rows=resultRows(data);if(!rows.length){el.innerHTML='<div class="empty">अभी कोई वास्तविक typing result नहीं है। Login करके पहला टेस्ट दें।</div>';return;}bindTable(el,rows,per);});
  }
  function mascot(cls, wave) {
    return '<img class="mascot ja-brand-mark ' + (cls || "") + '" src="../assets/logo-mark.jpg" alt="JobAlert logo" loading="lazy">';
  }
  var KEYCAPS = '<div class="s-keys" aria-hidden="true"><span class="k1">क</span><span class="k2">A</span><span class="k3">म</span><span class="k4">⌫</span></div>';
  var TINTS = ["sky", "peach", "mint", "butter"];
  function testCard(t, i) {
    var e = exam(t.exam);
    return '<div class="xc t-' + TINTS[(i || 0) % 4] + '"><div class="xc-top"><i class="lt lt-' + t.layout + '">' + LAYOUT[t.layout] + '</i><small>' + esc(e ? e.en : "") + '</small></div><b>' + esc(e ? e.name : t.title) + '</b><p>' + esc(t.title.replace(/^Test \d+: /, "")) + '</p><div class="xc-k"><span>⌨ ' + inr(keysFor(t)) + ' keys</span><span>⏱ ' + t.min + ' मिनट</span></div><a class="xc-go" href="#/test/' + encodeURIComponent(t.id) + '">शुरू करें ' + ic("arrow") + "</a></div>";
  }
  function brandMark(b) { var n = b.name || "JobAlertTyping"; var m = n.match(/^(JobAlert)(Typing)$/); return m ? '<span class="wm"><b>JobAlert</b><em>Typing</em></span>' : '<span class="wm"><b>' + esc(n) + "</b></span>"; }

  var JA_LINKS = [
    ["yt", "YouTube", "@jobalert67", "https://www.youtube.com/@jobalert67", "rose"],
    ["send", "Telegram चैनल", "@JobAlert678", "https://t.me/JobAlert678", "sky"],
    ["send", "Study चैनल", "@jobalertstudy", "https://t.me/jobalertstudy", "lav"],
    ["wa", "WhatsApp चैनल", "Job Alert", "https://whatsapp.com/channel/0029VamXh9i6buMGfrBHeJ2z", "mint"],
    ["phone", "मोबाइल", "7880777471", "tel:+917880777471", "butter"],
    ["mail", "ईमेल", "jobalert316@gmail.com", "mailto:jobalert316@gmail.com", "peach"]
  ];
  function jaLink(l) { var ext = /^https/.test(l[3]); return '<a class="jl t-' + l[4] + '" href="' + l[3] + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + '><span class="jl-ic jl-' + l[0] + '">' + ic(l[0]) + '</span><span class="jl-t"><b>' + esc(l[1]) + "</b><small>" + esc(l[2]) + "</small></span>" + ic("chev") + "</a>"; }
  function joinBlock() { return '<section class="wrap s-sec s-join"><div class="s-head2"><div><h2>🔔 Job Alert से जुड़ें</h2><p>नई भर्ती, नोट्स और टाइपिंग की सूचना सबसे पहले पाने के लिए।</p></div></div><div class="jl-grid">' + JA_LINKS.map(jaLink).join("") + "</div></section>"; }
  function socialRow() { return '<div class="s-social">' + JA_LINKS.map(function (l) { var ext = /^https/.test(l[3]); return '<a class="so jl-' + l[0] + '" href="' + l[3] + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ' aria-label="' + esc(l[1]) + '" title="' + esc(l[1] + " · " + l[2]) + '">' + ic(l[0]) + "</a>"; }).join("") + "</div>"; }
  function sShell() {
    var b = C.brand || {};
    var nav = [["home", "होम", "#/"], ["exams", "Course Selection", "#/exams"], ["daily", "<i class=\"dot\"></i> Live Typing", "#/daily"], ["study", "Study Material", "#/study"], ["mocks", "मॉक टेस्ट", "#/mocks"], ["leaderboard", "Leaderboard", "#/leaderboard"], ["courses", "Pricing", "#/courses"]];
    var more = [["books", "book", "किताबें (Job Alert)", "#/books"], ["mocks", "clip", "मॉक टेस्ट", "#/mocks"], ["learn", "book", "टाइपिंग सीखें", "#/learn"], ["leaderboard", "trophy", "Leaderboard", "#/leaderboard"], ["jobs", "brief", "जॉब अलर्ट", "#/jobs"], ["dashboard", "user", "मेरा डैशबोर्ड", "#/dashboard"], ["custom", "pen", "अपना पैसेज", "#/custom"], ["faq", "file", "FAQ", "#/faq"], ["contact", "send", "Job Alert से जुड़ें / संपर्क", "#/contact"], ["admin", "gear", "Admin Panel", "#/admin"]];
    var logo = '<a class="logo" href="#/"><img src="../assets/logo-mark.jpg" alt="JobAlertTyping">' + brandMark(b) + "</a>";
    document.body.innerHTML =
      '<header class="hdr s-hdr"><div class="wrap hdr-in"><button class="iconbtn" id="menuBtn" aria-label="मेनू">' + ic("menu") + "</button>" + logo + '<nav class="nav">' + nav.map(function (n) { return '<a href="' + n[2] + '" data-nav="' + n[0] + '">' + n[1] + "</a>"; }).join("") + '</nav><div class="hdr-act"><a class="rbtn rb-res" href="#/results" aria-label="मेरे रिज़ल्ट" title="मेरे रिज़ल्ट">' + ic("chart") + '<span>मेरे रिज़ल्ट</span></a><div class="ja-notify-wrap"><button class="iconbtn ja-notify-btn" id="jaNotifyBtn" type="button" aria-label="Notifications" title="Notifications">' + ic("bell") + '<span class="ja-notify-count" id="jaNotifyCount" hidden></span></button><div class="ja-notify-panel" id="jaNotifyPanel" hidden></div></div><div id="userBox"></div></div></div></header>' +
      '<aside class="drawer" id="drawer"><div class="dr-head">' + logo + '<button class="iconbtn" id="drClose" aria-label="बंद करें">' + ic("x") + '</button></div><div id="drawerUser" class="dr-user"></div><nav>' +
      [["home", "home", "Home", "होम", "#/"], ["dashboard", "user", "Student Dashboard", "Student Dashboard", "#/dashboard"], ["exams", "grid", "Course Selection", "Course Selection", "#/exams"], ["courses", "award", "Paid Courses", "Paid Courses", "#/courses"], ["notices", "bell", "Notices", "Notices", "#/notices"]].map(function (l) { return '<a class="drawer-quick-link" href="' + l[4] + '" data-nav="' + l[0] + '">' + ic(l[1]) + "<span>" + l[3] + "</span>" + ic("chev", "ch") + "</a>"; }).join("") + '</nav></aside><div class="scrim" id="scrim"></div>' +
      '<main id="app"></main>' +
      '<footer class="s-ftr"><div class="s-ftr-body"><div class="s-ftr-main"><a class="s-ftr-cta" href="#/exams">और टेस्ट देखें <span>→</span></a><div class="s-ftr-brand">' + brandMark(b) + '<p>सरकारी परीक्षाओं की हिंदी और English टाइपिंग, रोज़ थोड़ा-थोड़ा।</p>' + socialRow() + '</div><div class="s-ftr-contact"><a href="tel:+917880777471">' + ic("phone") + ' 7880777471</a><a href="mailto:jobalert316@gmail.com">' + ic("mail") + ' jobalert316@gmail.com</a></div><div class="s-ftr-bottom"><div class="s-ftr-nav"><a href="#/about">हमारे बारे में</a><a href="#/faq">FAQ</a><a href="#/contact">संपर्क</a><a href="#/privacy">Privacy</a><a href="#/admin">Admin</a></div><p>© ' + new Date().getFullYear() + ' ' + esc(b.name || "JobAlertTyping") + ' · All rights reserved</p></div></div></div></footer>' +
      '<nav class="bnav">' + [["home", "home", "Home", "#/"], ["exams", "grid", "Course Selection", "#/exams"], ["study", "book", "Study Material", "#/study"], ["books", "book", "Books", "#/books"], ["mocks", "clip", "Mock Test", "#/mocks"], ["dashboard", "user", "Profile", "#/dashboard"]].map(function (l) { return '<a href="' + l[3] + '" data-nav="' + l[0] + '">' + ic(l[1]) + "<span>" + l[2] + "</span></a>"; }).join("") + "</nav>" + '<a class="side-res" href="#/results" data-nav="results">' + ic("chart") + "<span>मेरे रिज़ल्ट</span></a>";
    var topNav = document.querySelector(".bnav");
    var siteHeader = document.querySelector(".s-hdr");
    if (topNav && siteHeader) siteHeader.insertAdjacentElement("afterend", topNav);
    $app = $("app");
    function close() { document.body.classList.remove("menu-open"); }
    $("menuBtn").onclick = function () { document.body.classList.add("menu-open"); };
    $("drClose").onclick = close; $("scrim").onclick = close;
    var notifyBtn=$("jaNotifyBtn"),notifyPanel=$("jaNotifyPanel");
    function notificationRows(){
      var rows=[],seenAt=0;
      try{seenAt=+(localStorage.getItem(NS+"_notify_seen")||0);}catch(e){}
      notices().filter(function(n){return n.status!=="draft";}).forEach(function(n){
        var stamp=Date.parse(n.updatedAt||n.createdAt||n.d||"")||Date.now();
        rows.push({id:"notice-"+n.id,title:n.title||n.t||"नई सूचना",desc:n.excerpt||n.t||"नया अपडेट प्रकाशित हुआ है",at:stamp,fresh:!!(n.updatedAt||n.createdAt)&&stamp>seenAt,href:n.kind==="article"?"#/notice/"+encodeURIComponent(n.id):"#/notices",kind:"Update"});
      });
      passages().filter(function(p){return p.custom&&p.createdAt;}).forEach(function(p){
        var stamp=Date.parse(p.createdAt)||0;
        if(stamp)rows.push({id:"passage-"+p.id,title:p.title||"नया Typing Passage",desc:"नया "+(p.lang==="en"?"English":"Hindi")+" typing passage उपलब्ध है",at:stamp,fresh:stamp>seenAt,href:"#/exams",kind:"New Passage"});
      });
      rows.sort(function(a,b){return b.at-a.at;});
      return {rows:rows.slice(0,12),unread:rows.filter(function(x){return x.fresh;}).length};
    }
    function renderNotifications(){
      if(!notifyPanel||!notifyBtn)return;
      var count=$("jaNotifyCount"),data=notificationRows();
      count.hidden=!data.unread;count.textContent=data.unread>9?"9+":String(data.unread);
      notifyPanel.innerHTML='<div class="ja-notify-head"><b>'+ic("bell")+' Notifications</b><a href="#/notices">सभी देखें →</a></div>'+
        (data.rows.length?data.rows.map(function(n){return '<a class="ja-notify-item" href="'+n.href+'"><span class="ja-notify-dot"></span><span><b>'+esc(n.title)+'</b><small>'+esc(n.desc)+'</small><em>'+esc(n.kind)+' · '+fmtDate(new Date(n.at).toISOString())+'</em></span></a>';}).join(""):'<div class="ja-notify-empty">अभी कोई नया अपडेट नहीं है।</div>');
    }
    if(notifyBtn&&notifyPanel){
      renderNotifications();
      notifyBtn.onclick=function(ev){ev.preventDefault();ev.stopPropagation();var opening=notifyPanel.hidden;if(opening){try{localStorage.setItem(NS+"_notify_seen",String(Date.now()));}catch(e){}renderNotifications();}notifyPanel.hidden=!opening;notifyBtn.setAttribute("aria-expanded",opening?"true":"false");};
      document.addEventListener("click",function(ev){if(!ev.target.closest(".ja-notify-wrap")){notifyPanel.hidden=true;notifyBtn.setAttribute("aria-expanded","false");}});
    }
    document.documentElement.setAttribute("data-theme", "light");
    ["result", "mockresult"].forEach(function (k) {
      var orig = VIEWS[k]; if (!orig) return;
      VIEWS[k] = function () { var r = orig.apply(null, arguments); var m = $app.querySelector(".res-main"); if (m && !m.querySelector(".mascot")) m.insertAdjacentHTML("beforeend", mascot("res", true)); return r; };
    });
  }


  var AAYOG = [
    { id: "upsssc", short: "UPSSSC", name: "उ.प्र. अधीनस्थ सेवा चयन आयोग", ini: "UP", tint: "sky", posts: [["upsssc", "कनिष्ठ सहायक / लिपिक"], ["deo", "कंप्यूटर व डेटा एंट्री ऑपरेटर"]] },
    { id: "court", short: "AHC", name: "Allahabad High Court (AHC)", ini: "AHC", tint: "peach", posts: [["ahc-groupc", "Junior Assistant / Paid Apprentice"], ["ahc-steno", "Stenographer Grade-III"], ["ahc-roaro", "RO / ARO / Computer Assistant"]] },
    { id: "ssc", short: "SSC", name: "कर्मचारी चयन आयोग", ini: "SSC", tint: "mint", posts: [["ssc-cgl", "CGL Data Entry Skill Test (DEST)"], ["chsl-deo", "CHSL LDC/JSA Hindi Typing"], ["chsl-english", "CHSL LDC/JSA English Typing"], ["chsl-deo-8000", "CHSL DEO Skill Test · Part B (8,000 KDPH)"], ["chsl-deo-15000", "CHSL DEO Skill Test · Part A (15,000 KDPH)"]] },
    { id: "police", short: "UP Police", name: "पुलिस भर्ती एवं प्रोन्नति बोर्ड", ini: "UPP", tint: "butter", posts: [["police-asi-clerk", "ASI (लिपिक)"], ["police-asi-accounts", "ASI (लेखा)"], ["police-si-confidential", "SI (गोपनीय)"]] },
    { id: "railway", short: "Railway", name: "Railway Recruitment Boards (RRB)", ini: "RRB", tint: "sky", posts: [["rail-junior-clerk", "Junior Clerk cum Typist"], ["rail-accounts-clerk", "Accounts Clerk cum Typist"], ["rail-senior-clerk", "Senior Clerk cum Typist"], ["rail-junior-accounts", "Junior Accounts Assistant cum Typist"]] },
    { id: "cpct", short: "CPCT", name: "कंप्यूटर दक्षता प्रमाणन टेस्ट", ini: "CP", tint: "lav", posts: [["cpct", "CPCT टाइपिंग"]] },
    { id: "long", short: "Long Passage", name: "20 मिनट के बड़े पैसेज वाले टेस्ट", ini: "20", tint: "rose", posts: [["endurance", "लंबा पैसेज टेस्ट"]] }
  ];
  function aayog(id) { return AAYOG.filter(function (a) { return a.id === id; })[0]; }
  function aTests(a) { var ids = a.posts.map(function (p) { return p[0]; }); return visibleTests().filter(function (t) { return ids.indexOf(t.exam) >= 0; }); }
  function aCard(a) {
    var ts = aTests(a);
    return '<a class="jd-exam-box t-' + a.tint + '" href="#/aayog/' + a.id + '"><span class="jd-exam-initial">' + esc(a.ini) + '</span><span class="jd-exam-name"><b>' + esc(a.short) + '</b><small>' + esc(a.name) + '</small></span><span class="jd-exam-count">' + a.posts.length + ' परीक्षा · ' + ts.length + ' टेस्ट</span><span class="jd-exam-open">खोलें ' + ic("arrow") + '</span></a>';
  }
  function aGrid(skip) { return '<div class="agrid">' + AAYOG.filter(function (a) { return a.id !== skip; }).map(aCard).join("") + "</div>"; }

  function sHome() {
    var daily = dailyTest(), n = visibleTests().length, b = C.brand || {};
    var dp = daily ? passage(daily.pid) : null;
    var live = daily ? '<a class="jd-live" href="#/daily"><span class="jd-live-dot"></span><span><b>आज का <span class="jd-live-label">Live</span> Typing पैसेज</b><small>' + esc(dp ? dp.title : daily.title) + ' · ' + LAYOUT[daily.layout] + ' · ' + daily.min + ' मिनट</small></span><strong>अभी टाइप करें ' + ic("arrow") + '</strong></a>' : '';
    var srch = '<form class="s-search jd-search" id="hsf" role="search"><span class="ss-ic">' + ic("search") + '</span><input id="hsq" placeholder="टेस्ट खोजें — UPSSSC, कोर्ट, SSC, मंगल..." aria-label="टेस्ट खोजें"><button class="btn s-main">खोजें</button></form>';
    var chips = [["UPSSSC","UPSSSC"],["SSC CHSL/CGL","SSC"],["High Court","AHC"],["UP Police","UP Police"],["Railway","Railway"],["CPCT","CPCT"]];
    var quick = chips.map(function(x){return '<a class="jd-chip" href="#/exams/' + encodeURIComponent(x[1]) + '">' + x[0] + '</a>';}).join("");
    var feats = [
      ["notices","bell","Notices","New vacancy information / results / admit cards will be shown here.","#/notices","View Notices","rose"],
      ["game","gamepad","Typing Game","Play a game and test your typing speed...","typing-game.html","Play Now","mint"],
      ["notes","file","Study Material","परीक्षा की तैयारी के लिए उपयोगी सामग्री और नोट्स।","#/study","खोलें","blue"],
      ["layout","repeat","KrutiDev ↔ Mangal","हिंदी टाइपिंग के दोनों लेआउट में अभ्यास करें।","#/exams/kruti","लेआउट चुनें","gold"]
    ];
    var featureHtml=feats.map(function(f){return '<a class="jd-feature jd-' + f[6] + '" href="' + f[4] + '"><span class="jd-feature-ic">' + ic(f[1]) + '</span><b>' + f[2] + '</b><p>' + f[3] + '</p><small>' + f[5] + ' →</small></a>';}).join("");
    var rooms=[
      ["users","UPSSSC Junior Assistant","हिंदी (कृतिदेव/मंगल) · English · परीक्षा आधारित अभ्यास","UPSSSC"],
      ["landmark","Allahabad High Court (AHC)","English typing · Court pattern practice","AHC"],
      ["check","SSC CHSL / CGL","English typing · Speed और accuracy practice","SSC"]
    ];
    var roomHtml=rooms.map(function(r){return '<article class="jd-room"><span class="jd-room-ic">' + ic(r[0]) + '</span><h3>' + r[1] + '</h3><p>' + r[2] + '</p><a href="#/exams/' + encodeURIComponent(r[3]) + '">Course खोलें ' + ic("arrow") + '</a></article>';}).join("");
    var u=user();
    var greeting=u&&u.name?('नमस्ते, '+esc(u.name.split(" ")[0])+'!'):'राधे राधे 🙏';
    var lipibot='<div class="jd-assistant"><div class="jd-assistant-head"><span class="jd-bot-icon"><img src="/assets/lipibot-rabbit.svg" alt="Lipibot rabbit"></span><span><b>Lipibot</b><small>आपका स्मार्ट टाइपिंग साथी</small></span><span class="jd-online">● Online</span></div><h3>'+greeting+'</h3><p>मैं आपकी टाइपिंग तैयारी में किस प्रकार सहायता करूँ?</p><div class="jd-thinking">🤔 💭 ✨</div><div class="jd-assistant-links"><a href="#/learn">टाइपिंग सीखें</a><a href="#/study">Study Material</a></div></div>';
    html('<section class="jd-hero"><div class="wrap jd-hero-grid"><div class="jd-hero-copy"><div class="jd-kicker jd-welcome-marquee"><marquee behavior="scroll" direction="left" scrollamount="6" onmouseover="this.stop();" onmouseout="this.start();" style="color:red;font-weight:bold;font-size:18px;">EXAM SKILL PLATFORM JOBALERT OFFICIAL (TYPING WEBSITE) में आपका स्वागत है | आपकी मेहनत, हमारी प्रैक्टिस: लक्ष्य सरकारी नौकरी।</marquee></div><div class="jd-search-wrap jd-search-in-hero jd-live-above-selector">'+live+'</div><div class="jd-quick-lipi-row"><section class="jd-quick-panel"><div class="jd-quick-label"><span class="jd-quick-symbol">✦</span><span>अपनी परीक्षा चुनें</span></div><div class="jd-chips">'+quick+'</div></section><div class="jd-lipi-mini">'+lipibot+'</div></div><div class="jd-search-wrap jd-search-in-hero jd-search-below-selector">'+srch+'</div><h1>टाइपिंग अब आसान,<br><em>प्रैक्टिस बिल्कुल एग्जाम जैसी</em></h1><p class="jd-hero-subline" aria-label="रियल पैटर्न हिंदी (कृतिदेव, मंगल) और English के '+n+' typing tests के साथ रोज़ की प्रैक्टिस, लाइव स्कोर और सबमिट करते ही तुरंत रिजल्ट पाएँ..."><span class="jd-sub-word" style="--sub-i:0">रियल</span> <span class="jd-sub-word" style="--sub-i:1">पैटर्न</span> <span class="jd-sub-word" style="--sub-i:2">हिंदी</span> <span class="jd-sub-word" style="--sub-i:3">(कृतिदेव,</span> <span class="jd-sub-word" style="--sub-i:4">मंगल)</span> <span class="jd-sub-word" style="--sub-i:5">और</span> <span class="jd-sub-word" style="--sub-i:6">English</span> <span class="jd-sub-word" style="--sub-i:7">के</span> <span class="jd-sub-word" style="--sub-i:8">'+n+'</span> <span class="jd-sub-word" style="--sub-i:9">typing</span> <span class="jd-sub-word" style="--sub-i:10">tests</span> <span class="jd-sub-word" style="--sub-i:11">के</span> <span class="jd-sub-word" style="--sub-i:12">साथ</span> <span class="jd-sub-word" style="--sub-i:13">रोज़</span> <span class="jd-sub-word" style="--sub-i:14">की</span> <span class="jd-sub-word" style="--sub-i:15">प्रैक्टिस,</span> <span class="jd-sub-word" style="--sub-i:16">लाइव</span> <span class="jd-sub-word" style="--sub-i:17">स्कोर</span> <span class="jd-sub-word" style="--sub-i:18">और</span> <span class="jd-sub-word" style="--sub-i:19">सबमिट</span> <span class="jd-sub-word" style="--sub-i:20">करते</span> <span class="jd-sub-word" style="--sub-i:21">ही</span> <span class="jd-sub-word" style="--sub-i:22">तुरंत</span> <span class="jd-sub-word" style="--sub-i:23">रिजल्ट</span> <span class="jd-sub-word" style="--sub-i:24">पाएँ...</span></p><div class="jd-hero-actions"><a class="btn s-main" href="#/daily">Live Typing Test ' + ic("arrow") + '</a><a class="btn s-soft" href="#/exams">सभी ' + n + ' टेस्ट देखें</a></div></div><aside class="jd-course-column"><div class="jd-section-title"><span>▦</span><div><h2>Course Selection</h2><p>अपनी परीक्षा चुनें</p></div></div><a class="jd-all-tests" href="#/exams">सभी ' + n + ' टेस्ट देखें ' + ic("arrow") + '</a>'+aGrid()+'</aside></div></section>' +
      '<section class="wrap s-sec"><div class="jd-section-title"><span>✦</span><div><h2>Unique Features · JobAlert Typing की खास सुविधाएँ</h2><p>बेहतर typing speed और accuracy के लिए उपयोगी tools</p></div></div><div class="jd-feature-grid">'+featureHtml+'</div></section>' +
      '<section class="wrap s-sec"><div class="jd-workspace-grid"><div class="jd-workspace-main"><div class="jd-section-title"><span>⌘</span><div><h2>Interactive Center · Exam Practice Rooms</h2><p>अपनी परीक्षा के अनुसार अभ्यास शुरू करें</p></div></div><div class="jd-room-grid">'+roomHtml+'</div></div></div></section>' +
      '<section class="wrap s-sec"><div class="s-board card"><div class="s-board-h"><div><h2><span class="ffh-trophy" aria-hidden="true">🏆</span> Fast Finger Holders</h2><p>छात्रों के हाल के टेस्ट: Gross और Net speed।</p></div><a class="btn s-soft" href="#/leaderboard">पूरा Leaderboard ' + ic("arrow") + '</a></div><div id="rtHome"></div></div></section>' +
      bookStrip(), true);
    var stopHomeBoard=bindLiveTable($("rtHome"),5);
    runStrip($("bmq"));
    $("hsf").onsubmit=function(ev){ev.preventDefault();var q=$("hsq").value.trim();location.hash="#/exams/"+encodeURIComponent(q||"");};
    return {destroy:stopHomeBoard};
  }
  function sExams(pre) {
    var all = visibleTests();
    function hay(t) { var ex = exam(t.exam), ay = AAYOG.filter(function (a) { return a.posts.some(function (p) { return p[0] === t.exam; }); }); return (ex.name + " " + ex.en + " " + t.title + " " + LAYOUT[t.layout] + " " + (LAYOUT_FULL[t.layout] || "") + " " + ({ kruti: "kruti krutidev remington hindi हिंदी", inscript: "mangal inscript unicode hindi हिंदी", en: "english अंग्रेज़ी" })[t.layout] + " " + ay.map(function (a) { return a.short + " " + a.name + " " + a.posts.map(function (p) { return p[1]; }).join(" "); }).join(" ")).toLowerCase(); }
    html('<div class="s-pagehead">' + mascot("tiny") + '<h1>Course Selection करें</h1><p>सर्च बार में अपना मनपसंदीदा कोर्स चुनें और आज ही तैयारी शुरू करें।</p></div>' +
      '<div class="s-filter card s-filter-top"><span class="ss-ic">' + ic("search") + '</span><input id="q" placeholder="टेस्ट खोजें, जैसे UPSSSC, कोर्ट, SSC, मंगल, Banking" aria-label="टेस्ट खोजें"><select id="fl" aria-label="भाषा / लेआउट चुनें"><option value="">सभी भाषा / लेआउट</option><option value="kruti">हिंदी कृतिदेव</option><option value="inscript">हिंदी मंगल</option><option value="en">English</option></select><select id="courseDifficulty" aria-label="कठिनाई स्तर चुनें"><option value="all" selected>All · सभी स्तर</option><option value="easy">Easy · आसान</option><option value="moderate">Moderate · मध्यम</option><option value="tough">Tough · कठिन</option></select></div><p class="muted small" id="cnt"></p><div class="xgrid" id="xg"></div>' +
      '<h2 class="s-h3" id="ayh">Course Selection</h2>' + aGrid());
    function draw() {
      var q = $("q").value.trim().toLowerCase(), l = $("fl").value, d = $("courseDifficulty").value;
      if (!q && !l && d === "all") { $("cnt").textContent = ""; $("xg").innerHTML = ""; return; }
      var words = q.split(/\s+/).filter(Boolean);
      var list = all.filter(function (t) { var h = hay(t).split(/[\s\/·:(),.-]+/); return (!l || t.layout === l) && (d === "all" || t.difficulty === d) && words.every(function (w) { return h.some(function (x) { return x.indexOf(w) === 0; }); }); });
      $("cnt").textContent = list.length + " टेस्ट मिले";
      $("xg").innerHTML = list.map(testCard).join("") || '<div class="empty">कोई टेस्ट नहीं मिला। दूसरा शब्द लिखकर देखिए।</div>';
    }
    ["q", "fl", "courseDifficulty"].forEach(function (id) { $(id).addEventListener("input", draw); });
    if (pre && /^(kruti|inscript|en)$/.test(pre)) $("fl").value = pre; else if (pre) $("q").value = pre;
    draw();
  }
  VIEWS.aayog = function (id) {
    var a = aayog(id); if (!a) return sExams();
    var lay = "", difficultyFilter = "all", selected = 0, page = 1;
    function filtered() {
      var p = a.posts[selected], ts = visibleTests().filter(function (t) { return t.exam === p[0] && (!lay || t.layout === lay) && (difficultyFilter === "all" || t.difficulty === difficultyFilter); });
      return ts;
    }
    function body() {
      var p = a.posts[selected], e = exam(p[0]), ts = filtered(), pages = Math.max(1, Math.ceil(ts.length / 5));
      page = Math.min(page, pages);
      var shown = ts.slice((page - 1) * 5, page * 5);
      var chips = a.posts.map(function (x, i) {
        return '<button type="button" class="ay-quick-chip ' + (i === selected ? 'on' : '') + '" data-post="' + i + '">' + esc(x[1]) + '</button>';
      }).join("");
      var pager = pages > 1 ? '<div class="ay-pager"><button type="button" data-page="' + Math.max(1, page - 1) + '"' + (page === 1 ? ' disabled' : '') + '>← Previous</button><span>' + page + ' / ' + pages + '</span><button type="button" data-page="' + Math.min(pages, page + 1) + '"' + (page === pages ? ' disabled' : '') + '>Next →</button></div>' : '';
      var other = a.posts.map(function (x, i) { return '<option value="' + i + '"' + (i === selected ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join("");
      return '<section class="ay-choice"><h2>' + esc(a.short) + ' में अपनी पसंदीदा परीक्षा चुनें</h2><div class="ay-quick-list">' + chips + '</div></section>' +
        '<section class="ay-post"><div class="ay-ph"><span class="ay-num">' + (selected + 1) + '</span><div><b>' + esc(p[1]) + '</b><small>' + esc(e.name) + ' · लक्ष्य हिंदी ' + e.target.hi + ' / English ' + e.target.en + ' WPM · ' + e.min + ' मिनट</small></div><span class="ay-c">' + ts.length + ' टेस्ट</span></div>' +
        '<label class="field ay-difficulty"><b>कठिनाई स्तर</b><select id="ayDifficulty"><option value="all">All · सभी</option><option value="easy">Easy · आसान</option><option value="moderate">Moderate · मध्यम</option><option value="tough">Tough · कठिन</option></select></label><div class="xgrid">' + (shown.map(testCard).join("") || '<div class="empty">इस परीक्षा और चुने गए लेआउट में अभी टेस्ट उपलब्ध नहीं हैं।</div>') + '</div>' + pager + '</section>' +
        '<section class="ay-other"><h3>' + esc(a.short) + ' की अन्य परीक्षाएँ</h3><label for="ayOther">दूसरी परीक्षा चुनें</label><select id="ayOther">' + other + '</select></section>';
    }
    html('<div class="ay-crumb"><a href="#/">होम</a> / <a href="#/exams">Course Selection</a> / ' + esc(a.short) + '</div>' +
      '<div class="ay-head t-' + a.tint + '"><span class="ac-ini lg">' + a.ini + '</span><div><h1>' + esc(a.short) + '</h1><p>' + esc(a.name) + ' · ' + a.posts.length + ' परीक्षाएँ · ' + aTests(a).length + ' टेस्ट</p></div>' + mascot("tiny ay-m", true) + '</div>' +
      '<div class="seg ay-seg" id="ayl"><button data-l="" class="on">सभी</button><button data-l="kruti">कृतिदेव</button><button data-l="inscript">मंगल</button><button data-l="en">English</button></div><div id="ayb">' + body() + '</div><h2 class="s-h3">दूसरे Course</h2>' + aGrid(a.id));
    function refresh() { $("ayb").innerHTML = body(); bind(); }
    function bind() {
      [].forEach.call(document.querySelectorAll("#ayb [data-post]"), function (b) {
        b.onclick = function () { selected = Number(this.getAttribute("data-post")); page = 1; refresh(); };
      });
      [].forEach.call(document.querySelectorAll("#ayb [data-page]"), function (b) {
        b.onclick = function () { page = Number(this.getAttribute("data-page")); refresh(); };
      });
      var other = $("ayOther");
      if (other) other.onchange = function () { selected = Number(this.value); page = 1; refresh(); };
      var df=$("ayDifficulty");if(df){df.value=difficultyFilter;df.onchange=function(){difficultyFilter=this.value;page=1;refresh();};}
    }
    [].forEach.call(document.querySelectorAll("#ayl button"), function (b) {
      b.onclick = function () {
        lay = this.getAttribute("data-l"); page = 1;
        [].forEach.call(document.querySelectorAll("#ayl button"), function (x) { x.classList.toggle("on", x === b); });
        refresh();
      };
    });
    bind();
  };
  VIEWS.results = function () {
    var u = user();
    var mine = attempts().filter(function (a) { return u ? a.user === u.id : !a.user && !a.sample; });
    var mm = C.simple ? [] : mockAttempts().filter(function (a) { return u ? a.user === u.id : !a.user && !a.sample; });
    function dt(s) { return new Date(s).toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }); }
    var rows = mine.map(function (a) { var e = exam(a.exam); return '<a class="mr" href="#/result/' + a.id + '"><span class="tgl tgl-' + a.layout + '">' + LAYOUT[a.layout] + '</span><div><b>' + esc(e ? e.name : a.title) + (a.sample ? ' <i class="smp-t">नमूना</i>' : "") + "</b><small>" + dt(a.at) + " · " + a.min + ' मिनट</small></div><span class="mr-n"><small>Gross</small>' + n2(a.gross || 0) + '</span><span class="mr-n"><small>Net</small>' + n2(a.net) + '</span><span class="mr-n mr-acc"><small>Accuracy</small>' + n2(a.acc) + "%</span>" + ic("chev") + "</a>"; }).join("");
    var mrows = mm.map(function (a) { return '<a class="mr" href="#/mockresult/' + a.id + '"><span class="tgl tgl-en">मॉक</span><div><b>' + esc(a.title) + (a.sample ? ' <i class="smp-t">नमूना</i>' : "") + "</b><small>" + dt(a.at) + '</small></div><span class="mr-n"><small>Score</small>' + n2(a.score) + "/" + a.max + "</span>" + ic("chev") + "</a>"; }).join("");
    html('<div class="s-pagehead">' + mascot("tiny") + '<h1>मेरे रिज़ल्ट</h1><p>' + (u ? esc(u.name) + " के" : "इस ब्राउज़र में दिए गए") + ' टेस्ट। किसी पर क्लिक करके पूरा रिज़ल्ट फिर से खोलिए।</p></div>' +
      '<div class="card mr-box"><h3>' + ic("keyboard") + " टाइपिंग टेस्ट <small>" + mine.length + "</small></h3>" + (rows || '<div class="empty">अभी कोई टेस्ट नहीं दिया। <a href="#/exams">टेस्ट शुरू करें</a></div>') + "</div>" +
      (mrows ? '<div class="card mr-box"><h3>' + ic("clip") + " मॉक टेस्ट <small>" + mm.length + "</small></h3>" + mrows + "</div>" : "") +
      "");
  };


  var BH = "https://www.bookhaat.com/", BHI = BH + "cdn/shop/files/";
  var BOOKS = [
    ["UP Super TET 2026 | UP Sahayak Adhyapak Prathmik Star (Class 1-5) 12 Practice Sets Book | Job Alert", 135, "up-super-tet-2026-up-sahayak-adhyapak-prathmik-star-class-1-5-12-practice-sets-book-job-alert", "JAFront.jpg?v=1791361074", "UP Super TET · 12 प्रैक्टिस सेट"],
    ["The Complete Computer Concept & Information Technology (Concept + One Liner) | Job Alert | 1st Edition 2026-27", 285, "the-complete-computer-concept-information-technology-concept-one-liner-job-alert-1st-edition-2026-27", "img4.jpg?v=1782977475", "Computer Concept & IT"],
    ["Job Alert Uttar Pradesh Samanya Gyan (UP Special) + The Complete Computer Concept & Information Technology Combo Book | UPSSSC, UP Police, RO/ARO, Lekhpal Exam Preparation", 599, "job-alert-uttar-pradesh-samanya-gyan-up-special-computer-concept-information-technology-combo-book", "BlueandWhiteModernProfessionalSoftwareDevelopmentServicesInstagramPost.png?v=1783363772", "UP सामान्य ज्ञान + Computer कॉम्बो"],
    ["Uttar Pradesh Samanya Gyan Subjective Book by Job Alert | Third Edition", 325, "uttar-pradesh-samanya-gyan-subjective-book-by-job-alert-third-edition", "upspecialSubjectiveJobAlertbooksample_page-000116_c0a8ab6d-ef8b-4994-a24a-9208035aa381.jpg?v=1782975107", "UP सामान्य ज्ञान Subjective"],
    ["Job Alert Uttar Pradesh Vastu Nishth Prashn Sangrah + The Complete Computer Concept & Information Technology Combo Book | UPSSSC, UP Police, RO/ARO, UPPSC Exam Preparation", 549, "job-alert-uttar-pradesh-vastu-nishth-prashn-sangrah-the-complete-computer-concept-information-technology-combo-book", "BlueandWhiteModernProfessionalSoftwareDevelopmentServicesInstagramPost_1.png?v=1783364888", "UP वस्तुनिष्ठ प्रश्न संग्रह + Computer"],
    ["Uttar Pradesh Objective (1400+ Adhyaywar Vastunishth Prashn) | Samiksha Shikhar | Job Alert", 265, "uttar-pradesh-objective-1400-adhyaywar-vastunishth-prashn-samiksha-shikhar-job-alert", "upspecialobjectivebookJOBALERTsample_page-0002.jpg?v=1782978606", "UP Objective · 1400+ प्रश्न"],
    ["Job Alert UP Special & Computer Combo (Set of 3 Books) 2026-27 | UP GK Subjective + 1400 Objective MCQs + Complete Computer Concept & IT", 826, "job-alert-up-special-and-computer-combo-3-books-set", "BuyBooksOn_848392d6-94b0-438b-b448-c98ec7a50cba.png?v=1789126490", "UP Special + Computer · 3 किताबें"],
    ["Uttar Pradesh Objective (1400+ Adhyaywar Vastunishth Prashn) & Uttar Pradesh Samanya Gyan Subjective Combo Set (3rd Edition) by Job Alert with Aman Sir", 590, "uttar-pradesh-objective-1400-adhyaywar-vastunishth-prashn-uttar-pradesh-samanya-gyan-subjective-combo-set", "Untitleddesign_31.png?v=1787138693", "UP Objective + सामान्य ज्ञान कॉम्बो"]
  ];
  var BK_TINTS = ["sky", "peach", "mint", "butter", "lav", "rose", "aqua", "blush"];
  function bookUrl(b) { return BH + "products/" + b[2]; }
  function bookStrip() {
    function card(b, i, dup) {
      return '<a class="bm-c t-' + BK_TINTS[i % 8] + '" href="' + bookUrl(b) + '" target="_blank" rel="noopener"' + (dup ? ' tabindex="-1" aria-hidden="true"' : "") + '><span class="bm-img"><img src="' + BHI + b[3] + '&width=240" alt="' + (dup ? "" : esc(b[4])) + '" loading="lazy" width="240" height="240" draggable="false"></span><span class="bm-n">' + esc(b[4]) + '</span><span class="bm-row"><b>₹' + b[1] + '</b><span class="bm-go">खरीदें ' + ic("arrow") + "</span></span></a>";
    }
    return '<section class="wrap s-sec s-bks"><div class="s-head2"><div><h2>📚 Job Alert की किताबें</h2><p>UPSSSC, UP Police, RO/ARO और कंप्यूटर की तैयारी के लिए। Book Haat पर मिलती हैं।</p></div><a class="s-more" href="#/books">सभी किताबें ' + ic("arrow") + '</a></div>' +
      '<div class="bm" id="bmq" aria-label="Job Alert की किताबें"><div class="bm-track">' + BOOKS.map(function (b, i) { return card(b, i); }).join("") + '<span class="bm-dup">' + BOOKS.map(function (b, i) { return card(b, i, true); }).join("") + "</span></div></div></section>";
  }
  function runStrip(el) {
    if (!el) return;
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { el.classList.add("bm-still"); return; }
    var pos = 0, last = 0, hold = 0, hover = false, SPEED = 32;
    function half() { var d = el.querySelector(".bm-dup"); return d ? d.offsetLeft - el.querySelector(".bm-track").offsetLeft : 0; }
    function stop() { hold = Date.now() + 2500; }
    el.addEventListener("mouseenter", function () { hover = true; });
    el.addEventListener("mouseleave", function () { hover = false; });
    ["touchstart", "pointerdown", "wheel", "focusin"].forEach(function (e) { el.addEventListener(e, stop, { passive: true }); });
    el.addEventListener("touchend", stop, { passive: true });
    el.addEventListener("scroll", function () { if (hover || Date.now() < hold) pos = el.scrollLeft; }, { passive: true });
    function tick(t) {
      if (!el.isConnected) return;
      var dt = last ? Math.min(t - last, 64) : 0; last = t;
      if (!hover && Date.now() >= hold) {
        var h = half();
        if (h > 0) { pos += SPEED * dt / 1000; if (pos >= h) pos -= h; if (pos < 0) pos += h; el.scrollLeft = pos; }
      } else { var h2 = half(); if (h2 > 0 && el.scrollLeft >= h2) { el.scrollLeft -= h2; } pos = el.scrollLeft; }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  var STUDY_API_URL="https://izzphsufclhilcaihlmd.supabase.co/functions/v1/typing-study-material";
  var STUDY_API_KEY="sb_publishable_gW9eBfsTnLSiwNZfVxm7rQ_Y9eerD--";
  function studyApi(action,data){
    var fb=window.JA_AUTH&&window.JA_AUTH.currentUser;
    if(!fb)return Promise.reject(new Error("पहले Login करें"));
    return fb.getIdToken().then(function(token){return fetch(STUDY_API_URL,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+token,"apikey":STUDY_API_KEY},body:JSON.stringify(Object.assign({action:action},data||{}))});}).then(function(res){return res.json().then(function(d){if(!res.ok)throw new Error(d.error||"Request failed");return d;});});
  }

  var STUDY = [
    ["magazine", "MONTHLY MAGAZINE CURRENT AFFAIRS", "हर महीने की करंट अफेयर्स मैगज़ीन", "cal", "sky"],
    ["pyq", "UPSSSC PREVIOUS YEAR PAPER", "UPSSSC के पिछले वर्षों के प्रश्नपत्र", "file", "mint"],
    ["notes", "SHORT NOTES / ONE LINER", "छोटे नोट्स और वन लाइनर", "pen", "peach"]
  ];
  VIEWS.study = function(folderId,materialId){
    folderId=folderId||"";materialId=materialId||"";
    html('<div class="s-pagehead">'+mascot("tiny")+'<h1>Study Material</h1><p>सभी logged-in छात्रों के लिए उपलब्ध PDF सामग्री।</p></div><div class="card pad" id="studyContent">लोड हो रहा है…</div>');
    var host=$("studyContent");if(!host)return;
    studyApi("list").then(function(d){
      var folders=d.folders||[],materials=d.materials||[];
      if(materialId)return studyApi("pdf_url",{id:materialId}).then(function(p){
        if(!host.isConnected)return;
        host.innerHTML='<div class="ay-crumb"><a href="#/study">Study Material</a> / PDF Reader</div><div class="st-reader"><div class="st-reader-head"><div><h2>PDF Reader</h2><small id="stPageInfo">PDF खुल रही है…</small></div><a class="btn s-soft" href="#/study/'+encodeURIComponent(folderId)+'">वापस जाएँ</a></div><div class="st-toolbar"><button class="btn s-soft" id="stPrev" disabled>← पिछला</button><b id="stPageLabel">Page 1</b><button class="btn s-soft" id="stNext" disabled>अगला →</button><span class="st-tool-gap"></span><button class="btn s-soft" id="stZoomOut">−</button><b id="stZoomLabel">100%</b><button class="btn s-soft" id="stZoomIn">+</button><button class="btn s-soft" id="stFull">⛶ Full screen</button></div><div class="st-canvas-wrap" id="stCanvasWrap"><div class="st-loading" id="stLoading">PDF लोड हो रही है…</div><canvas id="stPdfCanvas"></canvas></div><div class="st-reader-foot">पिछला / अगला पेज बदलें या मोबाइल पर swipe करें। Screenshots पूरी तरह रोकना संभव नहीं है।</div></div>';
        var canvas=$("stPdfCanvas"),wrap=$("stCanvasWrap"),prev=$("stPrev"),next=$("stNext"),loading=$("stLoading"),pageInfo=$("stPageInfo"),pageLabel=$("stPageLabel"),zoomLabel=$("stZoomLabel"),pdf=null,page=1,zoom=1,rendering=false,queued=null,touchX=0;
        function render(n){if(!pdf||!host.isConnected)return;if(rendering){queued=n;return;}rendering=true;loading.style.display="block";loading.textContent="Page "+n+" लोड हो रहा है…";pdf.getPage(n).then(function(pg){var base=pg.getViewport({scale:1}),scale=Math.min(2.2,Math.max(.5,(wrap.clientWidth-24)/base.width))*zoom,viewport=pg.getViewport({scale:scale}),ctx=canvas.getContext("2d");canvas.width=Math.floor(viewport.width);canvas.height=Math.floor(viewport.height);canvas.style.width=viewport.width+"px";canvas.style.height=viewport.height+"px";return pg.render({canvasContext:ctx,viewport:viewport}).promise;}).then(function(){page=n;pageLabel.textContent="Page "+page+" / "+pdf.numPages;pageInfo.textContent=pdf.numPages+" पेज";prev.disabled=page<=1;next.disabled=page>=pdf.numPages;zoomLabel.textContent=Math.round(zoom*100)+"%";loading.style.display="none";}).catch(function(e){loading.textContent="PDF render error: "+(e.message||"Unknown");}).then(function(){rendering=false;if(queued!==null){var q=queued;queued=null;render(q);}});}
        function loadLib(){if(window.pdfjsLib)return Promise.resolve();return new Promise(function(resolve,reject){var sc=document.createElement("script");sc.src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";sc.onload=function(){window.pdfjsLib?resolve():reject(new Error("PDF.js लोड नहीं हुई"));};sc.onerror=function(){reject(new Error("PDF reader library लोड नहीं हुई"));};document.head.appendChild(sc);});}
        loadLib().then(function(){window.pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";return window.pdfjsLib.getDocument({url:p.url}).promise;}).then(function(doc){pdf=doc;render(1);}).catch(function(e){loading.textContent="PDF नहीं खुली: "+e.message;});
        prev.onclick=function(){if(page>1)render(page-1);};next.onclick=function(){if(pdf&&page<pdf.numPages)render(page+1);};$("stZoomIn").onclick=function(){zoom=Math.min(2.5,+(zoom+.15).toFixed(2));render(page);};$("stZoomOut").onclick=function(){zoom=Math.max(.55,+(zoom-.15).toFixed(2));render(page);};
        $("stFull").onclick=function(){var el=host.querySelector(".st-reader");if(!document.fullscreenElement){var fn=el.requestFullscreen||el.webkitRequestFullscreen;if(fn)fn.call(el);}else document.exitFullscreen();};
        wrap.addEventListener("touchstart",function(e){touchX=e.changedTouches[0].screenX;},{passive:true});wrap.addEventListener("touchend",function(e){var dx=e.changedTouches[0].screenX-touchX;if(Math.abs(dx)>55){if(dx<0&&pdf&&page<pdf.numPages)render(page+1);else if(dx>0&&page>1)render(page-1);}},{passive:true});
        window.addEventListener("resize",function(){if(pdf&&host.isConnected)render(page);},{passive:true});
      });
      var selected=folderId?folders.filter(function(x){return x.id===folderId;})[0]:null,sub=selected?folders.filter(function(x){return x.parent_id===selected.id;}):folders.filter(function(x){return !x.parent_id;}),docs=selected?materials.filter(function(x){return x.folder_id===selected.id;}):[];
      host.innerHTML=(selected?'<div class="ay-crumb"><a href="#/study">Study Material</a> / '+esc(selected.title)+'</div><h2>'+esc(selected.title)+'</h2><p>'+esc(selected.description||"")+'</p>':'<h2>सभी मुख्य फ़ोल्डर</h2>')+'<div class="agrid st-grid">'+sub.map(function(x){return '<a class="xc ac st-card t-mint" href="#/study/'+encodeURIComponent(x.id)+'"><span class="ac-ini st-ic">'+ic("file")+'</span><b>'+esc(x.title)+'</b><p>'+esc(x.description||"")+'</p><span class="xc-go">खोलें '+ic("arrow")+'</span></a>';}).join("")+docs.map(function(x){return '<a class="xc ac st-card t-sky" href="#/study/'+encodeURIComponent(selected.id)+'/'+encodeURIComponent(x.id)+'"><span class="ac-ini st-ic">'+ic("file")+'</span><b>'+esc(x.title)+'</b><p>'+esc(x.description||"")+'</p><span class="xc-go">PDF पढ़ें '+ic("arrow")+'</span></a>';}).join("")+'</div>'+(sub.length||docs.length?"":'<div class="empty">इस फ़ोल्डर में अभी सामग्री प्रकाशित नहीं हुई है।</div>')+(selected?'<p><a class="btn s-soft" href="#/study">सभी फ़ोल्डर</a></p>':"");
    }).catch(function(e){if(host.isConnected)host.innerHTML='<div class="empty">'+esc(e.message||"Study Material लोड नहीं हो पाया")+'</div>';});
  };
  VIEWS.books = function () {
    var tints = BK_TINTS;
    html('<div class="s-pagehead">' + mascot("tiny") + '<h1>Job Alert की किताबें</h1><p>UPSSSC, UP Police, RO/ARO, Super TET और कंप्यूटर की तैयारी के लिए।</p></div>' +
      '<div class="bk-grid">' + BOOKS.map(function (b, i) {
        var url = bookUrl(b);
        return '<div class="bk t-' + tints[i % tints.length] + '"><a class="bk-img" href="' + url + '" target="_blank" rel="noopener"><img src="' + BHI + b[3] + '&width=400" alt="' + esc(b[0]) + '" loading="lazy" width="400" height="400"></a><small class="bk-by">JOB ALERT</small><b class="bk-n" title="' + esc(b[0]) + '">' + esc(b[0]) + '</b><div class="bk-p">₹' + b[1] + '</div><a class="xc-go bk-go" href="' + url + '" target="_blank" rel="noopener">Book Haat पर खरीदें ' + ic("arrow") + "</a></div>";
      }).join("") + "</div>" );
  };
  VIEWS["progress-report"] = function(){
    var u=user();if(!u)return VIEWS.login("progress-report");
    return subscriptionGate("Pro Progress Report · विस्तृत typing और mock performance", "#/dashboard", function(plan){
      if(plan.planId!=="pro"&&!plan.admin){html(head("Pro Progress Report","यह रिपोर्ट केवल Pro Combo subscribers के लिए उपलब्ध है।")+'<div class="card pad"><p>Pro में upgrade करके विस्तृत Progress Report खोलें।</p><a class="btn btn-p" href="#/courses">Pro Combo देखें</a></div>');return;}
      var ta=attempts().filter(function(a){return a.user===u.id;}).sort(function(a,b){return new Date(b.at)-new Date(a.at);});
      var ma=mockAttempts().filter(function(a){return a.user===u.id;}).sort(function(a,b){return new Date(b.at)-new Date(a.at);});
      var avg=ta.length?ta.reduce(function(s,a){return s+(+a.net||0);},0)/ta.length:0,best=ta.length?Math.max.apply(null,ta.map(function(a){return +a.net||0;})):0;
      var accuracy=ta.length?ta.reduce(function(s,a){return s+(100-(+a.errPct||0));},0)/ta.length:0,mAvg=ma.length?ma.reduce(function(s,a){return s+(a.max?100*(+a.score||0)/a.max:0);},0)/ma.length:0;
      html(head("Pro Progress Report","आपकी typing और mock performance का सारांश",'<a href="#/dashboard">Dashboard</a> / Pro Report','<button class="btn btn-g" id="proReportPrint">'+ic("printer")+' PDF / Print</button>')+
        '<div class="grid g4 sec"><div class="card kpi"><span>Typing Tests</span><b>'+ta.length+'</b></div><div class="card kpi"><span>Average Net WPM</span><b>'+n2(avg)+'</b></div><div class="card kpi"><span>Best Net WPM</span><b>'+n2(best)+'</b></div><div class="card kpi"><span>Average Accuracy</span><b>'+n2(accuracy)+'%</b></div><div class="card kpi"><span>Mock Tests</span><b>'+ma.length+'</b></div><div class="card kpi"><span>Mock Average</span><b>'+n2(mAvg)+'%</b></div></div>'+
        '<div class="card pad sec"><h2>Recent Typing Performance</h2>'+historyTable(ta.slice(0,20))+'</div><div class="card pad sec"><h2>Recent Mock Performance</h2>'+mockTable(ma.slice(0,20))+'</div>');
      var pb=$("proReportPrint");if(pb)pb.onclick=function(){window.print();};
    });
  };
  VIEWS.notfound = function () { html('<div class="empty big">' + ic("search") + '<h2>पेज नहीं मिला</h2><a class="btn btn-p" href="#/">होम पर जाएँ</a></div>'); };

  /* ================= init ================= */
  window.JASite = {
    init: function (opts) {
      C = opts || {}; NS = "ja_" + (C.ns || "site");
      if (C.simple) sShell(); else shell();
      window.addEventListener("hashchange", route);
      if(window.JA_AUTH&&window.JA_AUTH.onAuthStateChanged){window.JA_AUTH.onAuthStateChanged(function(fb){ADMIN_CHECK_UID=fb?fb.uid:"";ADMIN_ROLE=null;if(fb){var ss=get("session",null);saveLiveProfile(fb,fb.displayName||fb.email,ss&&ss.id===fb.uid?ss.exam:"");checkAdminRole(fb).then(function(){if(ADMIN_CHECK_UID===fb.uid){route();updateUserBox();}});}else{if(document.body.getAttribute("data-page")==="admin")route();updateUserBox();}});}
      if(window.JA_DB){window.JASiteAdminContentStop=watchAdminContent();}
      route();
    }
  };
})();
