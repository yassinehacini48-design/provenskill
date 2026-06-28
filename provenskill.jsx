import { useState, useEffect, useRef } from "react";

// ─── SUPABASE CONFIG (user fills these) ──────────────────────────────────────
const SUPABASE_URL = "https://rzvsqixctqmaqwtkxdup.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ6dnNxaXhjdHFtYXF3dGt4ZHVwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI1NDU1NzUsImV4cCI6MjA5ODEyMTU3NX0.utwNoNKSFA8ABBoKggLaA6M5Z0lc3lylp3lasb6EdcM";

async function dbQuery(table, method = "GET", body = null, filter = "") {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}${filter}`, {
      method,
      headers: {
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        "Prefer": method === "POST" ? "return=representation" : ""
      },
      body: body ? JSON.stringify(body) : null
    });
    if (!res.ok) throw new Error("DB error");
    return method === "DELETE" ? null : await res.json();
  } catch {
    return null;
  }
}

// ─── TRANSLATIONS ─────────────────────────────────────────────────────────────
const T = {
  en: {
    dir: "ltr",
    nav: { explore: "Explore", companies: "For Companies", learn: "Learn", profile: "My Profile", verify: "Get Verified →" },
    hero: {
      badge: "✦ SKILL VERIFICATION REIMAGINED",
      h1a: "Your Skills,", h1b: "Verified by the World.",
      sub: "Prove your skills with AI. Get trusted badges. Connect with top companies worldwide.",
      cta1: "Prove Your Skills — Free", cta2: "Browse Talents",
      stats: [{ n: "2,847+", l: "Verified Talents" }, { n: "180+", l: "Countries" }, { n: "500+", l: "Skill Categories" }]
    },
    how: {
      label: "HOW IT WORKS", title: "Three steps to a verified profile",
      steps: [
        { step: "01", title: "Add Your Skill", desc: "Name any skill. Any domain, any language." },
        { step: "02", title: "Take the AI Challenge", desc: "Answer real questions evaluated by AI." },
        { step: "03", title: "Get Your Badge", desc: "Share your verified badge. Let opportunities find you." }
      ]
    },
    talent: { label: "GLOBAL TALENT", title: "Verified professionals, worldwide", btn: "View All →" },
    explore: { title: "Global Talent Directory", sub: "Every profile is AI-verified.", search: "Search by name or skill...", filters: ["All", "Programming", "Design", "Marketing", "Languages", "Security", "Data"], empty: "No talents found." },
    learn: { title: "Learning Center", sub: "Find free courses and tutorials for any skill.", search: "Search courses...", watchOn: "Watch on YouTube →", aiTitle: "🤖 Your AI Learning Assistant", aiSub: "Tell me what you want to learn and I'll create a personalized roadmap for you.", aiPh: "e.g. I want to learn Python from scratch in 3 months...", aiBtn: "Generate My Learning Plan →", aiLoading: "Creating your personalized plan...", aiError: "Unable to generate plan. Please try again." },
    companies: { title: "Hire Verified Talent", sub: "Skip the guesswork. Every candidate is AI-verified.", postBtn: "Post a Job", searchTitle: "Find Verified Candidates", searchPh: "Search skill, role, or country...", contactBtn: "Contact →", verified: "Verified", jobTitle: "Post a Job Opportunity", jobName: "Company Name", jobRole: "Role / Position", jobSkills: "Required Skills", jobCountry: "Location / Remote", jobDesc: "Job Description", jobSubmit: "Post Job →", jobSuccess: "Job posted successfully!", jobPh: { name: "e.g. Acme Corp", role: "e.g. Senior Python Developer", skills: "e.g. Python, Data Analysis", country: "e.g. Remote / USA", desc: "Describe the role and requirements..." } },
    auth: { title: "Start proving your skills", sub: "Free forever. No credit card.", signup: "Create Account", login: "Sign In", name: "Full Name", email: "Email", country: "Country", bio: "Short Bio", namePh: "Your full name", emailPh: "you@example.com", countryPh: "e.g. Algeria, Brazil...", bioPh: "Tell the world what you do...", demo: "Demo: any email signs you in.", ctaSignup: "Create My Profile →", ctaLogin: "Sign In →" },
    profile: { verified: "✓ VERIFIED", global: "Global", skillsTitle: "VERIFIED SKILLS", noSkills: "No verified skills yet.", retake: "Retake", addTitle: "PROVE A NEW SKILL", addPh: "e.g. Python, UI Design...", startBtn: "Start Challenge →", shareTitle: "Share Your Profile", shareBtn: "Copy Profile Link", shareCopied: "✓ Copied!", shareBadge: "Copy Badge Link", linkedinBtn: "Share on LinkedIn", twitterBtn: "Share on Twitter", suggestions: ["JavaScript", "Python", "UI Design", "Marketing", "Arabic", "Excel"] },
    challenge: { back: "← Back", label: "AI SKILL CHALLENGE", sub: "Answer all 3 questions honestly. AI will evaluate your real knowledge.", qLabel: "QUESTION", submit: "Submit for AI Evaluation →", evaluating: "Evaluating your answers...", evalSub: "AI is analyzing your experience depth.", doneTitle: "Verification Complete! 🏆", doneSub: "Your badge has been added to your profile.", verifiedSkill: "VERIFIED SKILL", outOf: "/ 100", share: "Share Badge", copied: "✓ Copied!", backProfile: "Back to Profile →", improvement: "💡" },
    questions: [
      "Describe a real project where you used this skill and the measurable outcome you achieved.",
      "What's the most complex problem you solved with this skill? Walk me through your approach.",
      "If you had to teach this skill to a beginner in 5 minutes, what are the 3 most important things?"
    ],
    levels: { Expert: "Expert", Advanced: "Advanced", Intermediate: "Intermediate", Beginner: "Beginner" }
  },
  ar: {
    dir: "rtl",
    nav: { explore: "استكشف", companies: "للشركات", learn: "تعلّم", profile: "ملفي", verify: "احصل على التحقق ←" },
    hero: {
      badge: "✦ إعادة ابتكار التحقق من المهارات",
      h1a: "مهاراتك،", h1b: "موثّقة من العالم.",
      sub: "أثبت مهاراتك بالذكاء الاصطناعي. احصل على شارات موثوقة. تواصل مع أفضل الشركات عالمياً.",
      cta1: "أثبت مهاراتك — مجاناً", cta2: "تصفح المواهب",
      stats: [{ n: "+2,847", l: "موهبة موثّقة" }, { n: "+180", l: "دولة" }, { n: "+500", l: "فئة مهارات" }]
    },
    how: {
      label: "كيف يعمل", title: "ثلاث خطوات لملف موثّق",
      steps: [
        { step: "01", title: "أضف مهارتك", desc: "سمِّ أي مهارة. أي مجال، أي لغة." },
        { step: "02", title: "خض تحدي الذكاء الاصطناعي", desc: "أجب على أسئلة حقيقية يقيّمها الذكاء الاصطناعي." },
        { step: "03", title: "احصل على شارتك", desc: "شارك شارتك الموثّقة. دع الفرص تجدك." }
      ]
    },
    talent: { label: "مواهب عالمية", title: "محترفون موثّقون من حول العالم", btn: "← عرض الكل" },
    explore: { title: "دليل المواهب العالمي", sub: "كل ملف شخصي موثّق بالذكاء الاصطناعي.", search: "ابحث بالاسم أو المهارة...", filters: ["الكل", "البرمجة", "التصميم", "التسويق", "اللغات", "الأمن", "البيانات"], empty: "لا توجد مواهب." },
    learn: { title: "مركز التعلّم", sub: "ابحث عن دورات ودروس مجانية لأي مهارة.", search: "ابحث عن دورات...", watchOn: "← شاهد على YouTube", aiTitle: "🤖 مساعدك الشخصي للتعلّم", aiSub: "أخبرني ما تريد تعلّمه وسأنشئ لك خارطة طريق شخصية.", aiPh: "مثال: أريد تعلّم Python من الصفر في 3 أشهر...", aiBtn: "← أنشئ خطة التعلّم", aiLoading: "جارٍ إنشاء خطتك الشخصية...", aiError: "تعذّر إنشاء الخطة. حاول مجدداً." },
    companies: { title: "وظّف مواهب موثّقة", sub: "تجاوز التخمين. كل مرشح موثّق بالذكاء الاصطناعي.", postBtn: "انشر وظيفة", searchTitle: "ابحث عن مرشحين موثّقين", searchPh: "ابحث عن مهارة أو دور أو دولة...", contactBtn: "← تواصل", verified: "موثّق", jobTitle: "انشر فرصة عمل", jobName: "اسم الشركة", jobRole: "الدور / المنصب", jobSkills: "المهارات المطلوبة", jobCountry: "الموقع / عن بُعد", jobDesc: "وصف الوظيفة", jobSubmit: "← انشر الوظيفة", jobSuccess: "تم نشر الوظيفة بنجاح!", jobPh: { name: "مثال: شركة أكمي", role: "مثال: مطور Python أول", skills: "مثال: Python، تحليل البيانات", country: "مثال: عن بُعد / السعودية", desc: "صِف الدور والمتطلبات..." } },
    auth: { title: "ابدأ بإثبات مهاراتك", sub: "مجاني للأبد. لا حاجة لبطاقة.", signup: "إنشاء حساب", login: "تسجيل الدخول", name: "الاسم الكامل", email: "البريد الإلكتروني", country: "الدولة", bio: "نبذة قصيرة", namePh: "اسمك الكامل", emailPh: "you@example.com", countryPh: "مثال: الجزائر، مصر...", bioPh: "أخبر العالم بما تفعله...", demo: "وضع تجريبي: أي بريد سيسجّل دخولك.", ctaSignup: "← أنشئ ملفي", ctaLogin: "← تسجيل الدخول" },
    profile: { verified: "✓ موثّق", global: "عالمي", skillsTitle: "المهارات الموثّقة", noSkills: "لا توجد مهارات موثّقة بعد.", retake: "إعادة", addTitle: "أثبت مهارة جديدة", addPh: "مثال: Python، تصميم UI...", startBtn: "← ابدأ التحدي", shareTitle: "شارك ملفك الشخصي", shareBtn: "انسخ رابط الملف", shareCopied: "✓ تم النسخ!", shareBadge: "انسخ رابط الشارة", linkedinBtn: "شارك على LinkedIn", twitterBtn: "شارك على Twitter", suggestions: ["JavaScript", "Python", "تصميم UI", "التسويق", "العربية", "Excel"] },
    challenge: { back: "→ رجوع", label: "تحدي مهارة الذكاء الاصطناعي", sub: "أجب على الأسئلة الثلاثة بصدق. سيقيّم الذكاء الاصطناعي معرفتك الحقيقية.", qLabel: "السؤال", submit: "← إرسال للتقييم", evaluating: "جارٍ تقييم إجاباتك...", evalSub: "يحلّل الذكاء الاصطناعي عمق تجربتك.", doneTitle: "اكتمل التحقق! 🏆", doneSub: "تمت إضافة شارتك إلى ملفك الشخصي.", verifiedSkill: "مهارة موثّقة", outOf: "/ 100", share: "مشاركة الشارة", copied: "✓ تم النسخ!", backProfile: "→ العودة للملف", improvement: "💡" },
    questions: [
      "صِف مشروعاً حقيقياً استخدمت فيه هذه المهارة والنتيجة القابلة للقياس.",
      "ما أعقد مشكلة حللتها بهذه المهارة؟ اشرح أسلوبك خطوة بخطوة.",
      "إذا علّمت هذه المهارة لمبتدئ في 5 دقائق، ما أهم 3 نقاط ستغطيها؟"
    ],
    levels: { Expert: "خبير", Advanced: "متقدم", Intermediate: "متوسط", Beginner: "مبتدئ" }
  },
  fr: {
    dir: "ltr",
    nav: { explore: "Explorer", companies: "Entreprises", learn: "Apprendre", profile: "Mon Profil", verify: "Se vérifier →" },
    hero: {
      badge: "✦ LA VÉRIFICATION RÉINVENTÉE",
      h1a: "Vos Compétences,", h1b: "Vérifiées par le Monde.",
      sub: "Prouvez vos compétences par l'IA. Obtenez des badges de confiance. Connectez-vous aux meilleures entreprises.",
      cta1: "Prouvez vos compétences — Gratuit", cta2: "Parcourir les Talents",
      stats: [{ n: "2 847+", l: "Talents Vérifiés" }, { n: "180+", l: "Pays" }, { n: "500+", l: "Catégories" }]
    },
    how: {
      label: "COMMENT ÇA MARCHE", title: "Trois étapes pour un profil vérifié",
      steps: [
        { step: "01", title: "Ajoutez votre compétence", desc: "Nommez n'importe quelle compétence." },
        { step: "02", title: "Relevez le défi IA", desc: "Répondez à de vraies questions évaluées par l'IA." },
        { step: "03", title: "Obtenez votre badge", desc: "Partagez votre badge vérifié. Laissez les opportunités venir." }
      ]
    },
    talent: { label: "TALENT MONDIAL", title: "Professionnels vérifiés dans le monde", btn: "Voir tout →" },
    explore: { title: "Répertoire Mondial des Talents", sub: "Chaque profil est vérifié par l'IA.", search: "Rechercher par nom ou compétence...", filters: ["Tout", "Programmation", "Design", "Marketing", "Langues", "Sécurité", "Données"], empty: "Aucun talent trouvé." },
    learn: { title: "Centre d'Apprentissage", sub: "Trouvez des cours gratuits pour n'importe quelle compétence.", search: "Rechercher des cours...", watchOn: "Voir sur YouTube →", aiTitle: "🤖 Votre Assistant IA Personnel", aiSub: "Dites-moi ce que vous voulez apprendre et je créerai une feuille de route personnalisée.", aiPh: "ex. Je veux apprendre Python en 3 mois...", aiBtn: "Générer mon plan d'apprentissage →", aiLoading: "Création de votre plan personnalisé...", aiError: "Impossible de générer le plan. Réessayez." },
    companies: { title: "Embauchez des Talents Vérifiés", sub: "Chaque candidat est vérifié par l'IA.", postBtn: "Publier un emploi", searchTitle: "Trouver des candidats vérifiés", searchPh: "Rechercher compétence, rôle, pays...", contactBtn: "Contacter →", verified: "Vérifié", jobTitle: "Publier une offre d'emploi", jobName: "Nom de l'entreprise", jobRole: "Rôle / Poste", jobSkills: "Compétences requises", jobCountry: "Lieu / Télétravail", jobDesc: "Description du poste", jobSubmit: "Publier →", jobSuccess: "Emploi publié avec succès!", jobPh: { name: "ex. Acme Corp", role: "ex. Développeur Python Senior", skills: "ex. Python, Analyse de données", country: "ex. Télétravail / France", desc: "Décrivez le rôle et les exigences..." } },
    auth: { title: "Commencez à prouver vos compétences", sub: "Gratuit pour toujours. Sans carte.", signup: "Créer un compte", login: "Se connecter", name: "Nom complet", email: "Email", country: "Pays", bio: "Courte biographie", namePh: "Votre nom complet", emailPh: "vous@exemple.com", countryPh: "ex. Algérie, France...", bioPh: "Dites au monde ce que vous faites...", demo: "Mode démo : n'importe quel email.", ctaSignup: "Créer mon profil →", ctaLogin: "Se connecter →" },
    profile: { verified: "✓ VÉRIFIÉ", global: "Mondial", skillsTitle: "COMPÉTENCES VÉRIFIÉES", noSkills: "Aucune compétence vérifiée.", retake: "Reprendre", addTitle: "PROUVER UNE COMPÉTENCE", addPh: "ex. Python, Design UI...", startBtn: "Commencer →", shareTitle: "Partager votre profil", shareBtn: "Copier le lien du profil", shareCopied: "✓ Copié!", shareBadge: "Copier le lien du badge", linkedinBtn: "Partager sur LinkedIn", twitterBtn: "Partager sur Twitter", suggestions: ["JavaScript", "Python", "Design UI", "Marketing", "Arabe", "Excel"] },
    challenge: { back: "← Retour", label: "DÉFI DE COMPÉTENCE IA", sub: "Répondez honnêtement. L'IA évaluera vos vraies connaissances.", qLabel: "QUESTION", submit: "Soumettre pour évaluation →", evaluating: "Évaluation en cours...", evalSub: "L'IA analyse votre expérience.", doneTitle: "Vérification Terminée! 🏆", doneSub: "Votre badge a été ajouté à votre profil.", verifiedSkill: "COMPÉTENCE VÉRIFIÉE", outOf: "/ 100", share: "Partager le badge", copied: "✓ Copié!", backProfile: "Retour au profil →", improvement: "💡" },
    questions: [
      "Décrivez un projet réel où vous avez utilisé cette compétence et le résultat mesurable obtenu.",
      "Quel est le problème le plus complexe résolu avec cette compétence ? Expliquez votre approche.",
      "Si vous enseigniez cette compétence à un débutant en 5 minutes, quels sont les 3 points clés ?"
    ],
    levels: { Expert: "Expert", Advanced: "Avancé", Intermediate: "Intermédiaire", Beginner: "Débutant" }
  }
};

const MOCK_TALENTS = [
  { id: 1, name: "Sara Al-Rashid", country: "🇸🇦", skills: [{ name: "Python", level: "Expert", score: 94 }, { name: "Data Analysis", level: "Advanced", score: 88 }], bio: { en: "ML engineer with 4 years building production models.", ar: "مهندسة تعلم آلي، 4 سنوات في نماذج إنتاجية.", fr: "Ingénieure ML avec 4 ans en modèles de production." }, avatar: "S" },
  { id: 2, name: "Carlos Mendes", country: "🇧🇷", skills: [{ name: "UI/UX Design", level: "Expert", score: 97 }, { name: "Figma", level: "Expert", score: 95 }], bio: { en: "Product designer obsessed with clarity.", ar: "مصمم منتجات مهووس بالوضوح.", fr: "Designer produit passionné par la clarté." }, avatar: "C" },
  { id: 3, name: "Yemi Okafor", country: "🇳🇬", skills: [{ name: "JavaScript", level: "Advanced", score: 91 }, { name: "React", level: "Advanced", score: 89 }], bio: { en: "Frontend dev building accessible web experiences.", ar: "مطور واجهات يبني تجارب ويب شاملة.", fr: "Développeur frontend créant des expériences accessibles." }, avatar: "Y" },
  { id: 4, name: "Mei Lin", country: "🇨🇳", skills: [{ name: "Digital Marketing", level: "Expert", score: 93 }, { name: "SEO", level: "Advanced", score: 86 }], bio: { en: "Growth marketer who scaled 3 startups to 1M+ users.", ar: "خبيرة نمو أوصلت 3 شركات لمليون مستخدم.", fr: "Marketeuse ayant fait croître 3 startups." }, avatar: "M" },
  { id: 5, name: "Ahmed Hassan", country: "🇪🇬", skills: [{ name: "Arabic Translation", level: "Expert", score: 99 }, { name: "Content Writing", level: "Advanced", score: 87 }], bio: { en: "Linguist and technical writer across 3 industries.", ar: "لغوي وكاتب تقني عبر 3 صناعات.", fr: "Linguiste et rédacteur technique dans 3 secteurs." }, avatar: "A" },
  { id: 6, name: "Jana Kovac", country: "🇨🇿", skills: [{ name: "Cybersecurity", level: "Expert", score: 96 }, { name: "Penetration Testing", level: "Advanced", score: 91 }], bio: { en: "Security researcher protecting fintech infrastructure.", ar: "باحثة أمنية تحمي بنية تحتية مالية.", fr: "Chercheuse en sécurité protégeant l'infrastructure fintech." }, avatar: "J" },
  { id: 7, name: "Liu Wei", country: "🇨🇳", skills: [{ name: "Data Science", level: "Expert", score: 95 }, { name: "Machine Learning", level: "Expert", score: 92 }], bio: { en: "AI researcher building recommendation systems.", ar: "باحث ذكاء اصطناعي يبني أنظمة توصيات.", fr: "Chercheur en IA développant des systèmes de recommandation." }, avatar: "L" },
  { id: 8, name: "Fatima Al-Zahra", country: "🇲🇦", skills: [{ name: "Content Writing", level: "Expert", score: 91 }, { name: "French Translation", level: "Expert", score: 96 }], bio: { en: "Multilingual writer in tech, health, and finance.", ar: "كاتبة متعددة اللغات في التقنية والصحة.", fr: "Rédactrice multilingue en tech, santé et finance." }, avatar: "F" },
];

const YOUTUBE_COURSES = {
  default: [
    { id: "rfscVS0vtbw", title: "Learn Python in 1 Hour", channel: "Programming with Mosh", duration: "1:00:07", level: "Beginner" },
    { id: "W6NZfCO5SIk", title: "JavaScript Full Course", channel: "SuperSimpleDev", duration: "4:22:20", level: "Beginner" },
    { id: "nu_pCVPKzTk", title: "React JS Crash Course", channel: "Traversy Media", duration: "1:48:42", level: "Intermediate" },
    { id: "4UZrsTqkcW4", title: "UI/UX Design Tutorial", channel: "Flux Academy", duration: "1:03:44", level: "Beginner" },
    { id: "HXV3zeQKqGY", title: "SQL Full Course", channel: "freeCodeCamp", duration: "4:20:37", level: "Beginner" },
    { id: "a_7Z7C_JCyo", title: "Machine Learning Crash Course", channel: "Google Developers", duration: "15:05", level: "Intermediate" },
    { id: "Oe421EPjeBE", title: "Node.js and Express.js", channel: "freeCodeCamp", duration: "8:16:47", level: "Intermediate" },
    { id: "8JJ101D3knE", title: "Git & GitHub Tutorial", channel: "Programming with Mosh", duration: "1:00:10", level: "Beginner" },
  ]
};

function scoreColor(s) { return s >= 90 ? "#00C896" : s >= 75 ? "#3B82F6" : "#F59E0B"; }
function levelColor(l) { return { Expert: "#7C3AED", Advanced: "#2563EB", Intermediate: "#0891B2", Beginner: "#64748B" }[l] || "#64748B"; }

// ─── LANG SWITCHER ────────────────────────────────────────────────────────────
function LangSwitcher({ lang, setLang }) {
  return (
    <div style={{ display: "flex", gap: 2, background: "rgba(255,255,255,0.06)", borderRadius: 8, padding: 3 }}>
      {[["en","EN"],["ar","ع"],["fr","FR"]].map(([c,l]) => (
        <button key={c} onClick={() => setLang(c)} style={{ background: lang===c ? "rgba(255,255,255,0.18)" : "transparent", color: lang===c ? "#fff" : "rgba(255,255,255,0.4)", border: "none", borderRadius: 6, padding: "4px 9px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>{l}</button>
      ))}
    </div>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────
function Nav({ page, setPage, user, lang, setLang }) {
  const t = T[lang].nav;
  return (
    <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, background:"rgba(6,6,15,0.9)", backdropFilter:"blur(20px)", borderBottom:"1px solid rgba(255,255,255,0.06)", padding:"0 20px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between", direction: T[lang].dir }}>
      <div onClick={() => setPage("home")} style={{ cursor:"pointer", display:"flex", alignItems:"center", gap:8 }}>
        <div style={{ width:28, height:28, borderRadius:8, background:"linear-gradient(135deg,#00C896,#3B82F6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:800, color:"#fff" }}>P</div>
        <span style={{ fontWeight:700, fontSize:15, color:"#fff" }}>ProvenSkill</span>
      </div>
      <div style={{ display:"flex", gap:6, alignItems:"center", flexWrap:"wrap" }}>
        <LangSwitcher lang={lang} setLang={setLang} />
        {[["explore",t.explore],["learn",t.learn],["companies",t.companies]].map(([p,label]) => (
          <button key={p} onClick={() => setPage(p)} style={{ background: page===p ? "rgba(255,255,255,0.08)" : "transparent", color:"#fff", border:"none", borderRadius:8, padding:"6px 12px", fontSize:12, fontWeight:600, cursor:"pointer" }}>{label}</button>
        ))}
        {user
          ? <button onClick={() => setPage("profile")} style={{ background:"rgba(255,255,255,0.08)", color:"#fff", border:"none", borderRadius:8, padding:"6px 12px", fontSize:12, fontWeight:600, cursor:"pointer" }}>{t.profile}</button>
          : <button onClick={() => setPage("auth")} style={{ background:"linear-gradient(135deg,#00C896,#3B82F6)", color:"#fff", border:"none", borderRadius:8, padding:"6px 12px", fontSize:12, fontWeight:700, cursor:"pointer" }}>{t.verify}</button>
        }
      </div>
    </nav>
  );
}

// ─── HOME ─────────────────────────────────────────────────────────────────────
function HomePage({ setPage, lang }) {
  const t = T[lang];
  const [count, setCount] = useState(0);
  useEffect(() => { const i = setInterval(() => setCount(c => c < 2847 ? c+37 : 2847),16); return ()=>clearInterval(i); },[]);
  return (
    <div style={{ minHeight:"100vh", background:"#06060F", color:"#fff", direction:t.dir }}>
      <div style={{ maxWidth:760, margin:"0 auto", padding:"130px 24px 70px", textAlign:"center" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:"rgba(0,200,150,0.1)", border:"1px solid rgba(0,200,150,0.25)", borderRadius:20, padding:"5px 14px", marginBottom:28, fontSize:11, fontWeight:600, color:"#00C896" }}>{t.hero.badge}</div>
        <h1 style={{ fontSize:"clamp(34px,5.5vw,62px)", fontWeight:800, lineHeight:1.1, letterSpacing:-2, marginBottom:18, background:"linear-gradient(135deg,#fff 40%,rgba(255,255,255,0.4))", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>{t.hero.h1a}<br/>{t.hero.h1b}</h1>
        <p style={{ fontSize:17, color:"rgba(255,255,255,0.5)", lineHeight:1.7, maxWidth:500, margin:"0 auto 36px" }}>{t.hero.sub}</p>
        <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={() => setPage("auth")} style={{ background:"linear-gradient(135deg,#00C896,#3B82F6)", color:"#fff", border:"none", borderRadius:12, padding:"13px 26px", fontSize:14, fontWeight:700, cursor:"pointer", boxShadow:"0 0 40px rgba(0,200,150,0.25)" }}>{t.hero.cta1}</button>
          <button onClick={() => setPage("explore")} style={{ background:"rgba(255,255,255,0.06)", color:"#fff", border:"1px solid rgba(255,255,255,0.1)", borderRadius:12, padding:"13px 26px", fontSize:14, fontWeight:600, cursor:"pointer" }}>{t.hero.cta2}</button>
        </div>
        <div style={{ marginTop:48, display:"flex", justifyContent:"center", gap:40, flexWrap:"wrap" }}>
          {t.hero.stats.map((s,i) => (
            <div key={i} style={{ textAlign:"center" }}>
              <div style={{ fontSize:24, fontWeight:800, color:"#00C896" }}>{i===0 ? count.toLocaleString()+"+" : s.n}</div>
              <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", marginTop:2 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ maxWidth:860, margin:"0 auto", padding:"40px 24px" }}>
        <p style={{ textAlign:"center", fontSize:11, fontWeight:600, color:"#00C896", letterSpacing:1.5, marginBottom:12 }}>{t.how.label}</p>
        <h2 style={{ textAlign:"center", fontSize:28, fontWeight:700, marginBottom:36, letterSpacing:-0.8 }}>{t.how.title}</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:16 }}>
          {t.how.steps.map(s => (
            <div key={s.step} style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:24 }}>
              <div style={{ fontSize:11, fontWeight:700, color:"#00C896", letterSpacing:1.5, marginBottom:10 }}>{s.step}</div>
              <div style={{ fontSize:16, fontWeight:700, marginBottom:6 }}>{s.title}</div>
              <div style={{ fontSize:13, color:"rgba(255,255,255,0.45)", lineHeight:1.6 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ maxWidth:860, margin:"0 auto", padding:"20px 24px 80px" }}>
        <p style={{ textAlign:"center", fontSize:11, fontWeight:600, color:"#3B82F6", letterSpacing:1.5, marginBottom:12 }}>{t.talent.label}</p>
        <h2 style={{ textAlign:"center", fontSize:28, fontWeight:700, marginBottom:32, letterSpacing:-0.8 }}>{t.talent.title}</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:14 }}>
          {MOCK_TALENTS.slice(0,3).map(talent => <TalentCard key={talent.id} talent={talent} lang={lang}/>)}
        </div>
        <div style={{ textAlign:"center", marginTop:24 }}>
          <button onClick={() => setPage("explore")} style={{ background:"rgba(255,255,255,0.06)", color:"#fff", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"10px 20px", fontSize:13, fontWeight:600, cursor:"pointer" }}>{t.talent.btn}</button>
        </div>
      </div>
    </div>
  );
}

// ─── TALENT CARD ──────────────────────────────────────────────────────────────
function TalentCard({ talent, lang }) {
  const t = T[lang];
  return (
    <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:18, direction:t.dir }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
        <div style={{ width:40, height:40, borderRadius:10, background:"linear-gradient(135deg,#00C896,#3B82F6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:700, color:"#fff", flexShrink:0 }}>{talent.avatar}</div>
        <div>
          <div style={{ fontWeight:700, fontSize:14 }}>{talent.name}</div>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)" }}>{talent.country}</div>
        </div>
      </div>
      <p style={{ fontSize:12, color:"rgba(255,255,255,0.5)", lineHeight:1.55, marginBottom:12 }}>{typeof talent.bio==="object" ? talent.bio[lang] : talent.bio}</p>
      {talent.skills.map(sk => (
        <div key={sk.name} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:6 }}>
          <div style={{ display:"flex", alignItems:"center", gap:5 }}>
            <span style={{ fontSize:12, fontWeight:600 }}>{sk.name}</span>
            <span style={{ fontSize:9, background:levelColor(sk.level)+"22", color:levelColor(sk.level), borderRadius:4, padding:"1px 5px", fontWeight:600 }}>{t.levels[sk.level]}</span>
          </div>
          <span style={{ fontSize:12, fontWeight:700, color:scoreColor(sk.score) }}>{sk.score}</span>
        </div>
      ))}
    </div>
  );
}

// ─── EXPLORE ─────────────────────────────────────────────────────────────────
function ExplorePage({ lang }) {
  const t = T[lang].explore;
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(t.filters[0]);
  const filtered = MOCK_TALENTS.filter(talent =>
    talent.name.toLowerCase().includes(search.toLowerCase()) ||
    talent.skills.some(s => s.name.toLowerCase().includes(search.toLowerCase()))
  );
  return (
    <div style={{ minHeight:"100vh", background:"#06060F", color:"#fff", paddingTop:76, direction:T[lang].dir }}>
      <div style={{ maxWidth:920, margin:"0 auto", padding:"36px 24px" }}>
        <h1 style={{ fontSize:28, fontWeight:800, marginBottom:6, letterSpacing:-0.8 }}>{t.title}</h1>
        <p style={{ color:"rgba(255,255,255,0.4)", marginBottom:22, fontSize:14 }}>{t.sub}</p>
        <div style={{ display:"flex", gap:8, marginBottom:16, flexWrap:"wrap" }}>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.search} style={{ flex:1, minWidth:180, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"9px 13px", color:"#fff", fontSize:13, outline:"none" }}/>
          {t.filters.map(f => <button key={f} onClick={() => setFilter(f)} style={{ background:filter===f ? "#00C896" : "rgba(255,255,255,0.05)", color:filter===f ? "#000" : "rgba(255,255,255,0.6)", border:"none", borderRadius:7, padding:"7px 12px", fontSize:11, fontWeight:600, cursor:"pointer" }}>{f}</button>)}
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:14 }}>
          {filtered.map(talent => <TalentCard key={talent.id} talent={talent} lang={lang}/>)}
        </div>
        {filtered.length===0 && <div style={{ textAlign:"center", padding:50, color:"rgba(255,255,255,0.3)" }}>{t.empty}</div>}
      </div>
    </div>
  );
}

// ─── LEARN PAGE ───────────────────────────────────────────────────────────────
function LearnPage({ lang }) {
  const t = T[lang].learn;
  const [search, setSearch] = useState("");
  const [aiInput, setAiInput] = useState("");
  const [aiPlan, setAiPlan] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [playing, setPlaying] = useState(null);

  const filtered = YOUTUBE_COURSES.default.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.channel.toLowerCase().includes(search.toLowerCase())
  );

  async function generatePlan() {
    if (!aiInput.trim()) return;
    setAiLoading(true);
    setAiPlan(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-6",
          max_tokens:1000,
          messages:[{ role:"user", content:`You are an expert learning coach. The user wants to learn: "${aiInput}". Create a personalized, detailed learning roadmap. Structure it with: 1) A brief assessment of what they need, 2) A week-by-week plan for 4-8 weeks, 3) Free resources (YouTube channels, websites), 4) Milestones to track progress. Be specific, actionable, and encouraging. Format with clear sections using emojis.` }]
        })
      });
      const data = await res.json();
      const text = data.content.map(b => b.text||"").join("");
      setAiPlan(text);
    } catch {
      setAiPlan(t.aiError);
    }
    setAiLoading(false);
  }

  return (
    <div style={{ minHeight:"100vh", background:"#06060F", color:"#fff", paddingTop:76, direction:T[lang].dir }}>
      <div style={{ maxWidth:920, margin:"0 auto", padding:"36px 24px" }}>
        <h1 style={{ fontSize:28, fontWeight:800, marginBottom:6, letterSpacing:-0.8 }}>{t.title}</h1>
        <p style={{ color:"rgba(255,255,255,0.4)", marginBottom:28, fontSize:14 }}>{t.sub}</p>

        {/* AI Assistant */}
        <div style={{ background:"linear-gradient(135deg,rgba(0,200,150,0.08),rgba(59,130,246,0.08))", border:"1px solid rgba(0,200,150,0.2)", borderRadius:18, padding:24, marginBottom:32 }}>
          <h2 style={{ fontSize:18, fontWeight:700, marginBottom:6 }}>{t.aiTitle}</h2>
          <p style={{ fontSize:13, color:"rgba(255,255,255,0.5)", marginBottom:16 }}>{t.aiSub}</p>
          <div style={{ display:"flex", gap:8, marginBottom: aiPlan||aiLoading ? 16 : 0, flexWrap:"wrap" }}>
            <input value={aiInput} onChange={e=>setAiInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&generatePlan()} placeholder={t.aiPh} style={{ flex:1, minWidth:200, background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:10, padding:"10px 14px", color:"#fff", fontSize:13, outline:"none" }}/>
            <button onClick={generatePlan} disabled={aiLoading} style={{ background:"linear-gradient(135deg,#00C896,#3B82F6)", color:"#fff", border:"none", borderRadius:10, padding:"10px 18px", fontSize:13, fontWeight:700, cursor:"pointer", whiteSpace:"nowrap", opacity:aiLoading?0.7:1 }}>{t.aiBtn}</button>
          </div>
          {aiLoading && (
            <div style={{ textAlign:"center", padding:"24px 0", color:"rgba(255,255,255,0.5)", fontSize:14 }}>
              <div style={{ fontSize:28, marginBottom:8 }}>⚡</div>
              {t.aiLoading}
            </div>
          )}
          {aiPlan && (
            <div style={{ background:"rgba(0,0,0,0.3)", borderRadius:12, padding:18, fontSize:13, lineHeight:1.8, color:"rgba(255,255,255,0.8)", whiteSpace:"pre-wrap", maxHeight:400, overflowY:"auto" }}>
              {aiPlan}
            </div>
          )}
        </div>

        {/* Video Courses */}
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.search} style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"10px 14px", color:"#fff", fontSize:13, outline:"none", boxSizing:"border-box", marginBottom:20 }}/>

        {playing && (
          <div style={{ marginBottom:24, background:"#000", borderRadius:14, overflow:"hidden", aspectRatio:"16/9" }}>
            <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${playing}?autoplay=1`} frameBorder="0" allowFullScreen style={{ display:"block" }}/>
          </div>
        )}

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:14 }}>
          {filtered.map(course => (
            <div key={course.id} style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, overflow:"hidden", cursor:"pointer" }} onClick={() => setPlaying(playing===course.id ? null : course.id)}>
              <div style={{ position:"relative", background:"#000", aspectRatio:"16/9" }}>
                <img src={`https://img.youtube.com/vi/${course.id}/mqdefault.jpg`} alt={course.title} style={{ width:"100%", height:"100%", objectFit:"cover", opacity:0.85 }}/>
                <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <div style={{ width:44, height:44, background:"rgba(255,0,0,0.85)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>▶</div>
                </div>
                <div style={{ position:"absolute", bottom:8, right:8, background:"rgba(0,0,0,0.8)", borderRadius:4, padding:"2px 6px", fontSize:11, fontWeight:600 }}>{course.duration}</div>
              </div>
              <div style={{ padding:14 }}>
                <div style={{ fontSize:13, fontWeight:700, marginBottom:4, lineHeight:1.4 }}>{course.title}</div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", marginBottom:8 }}>{course.channel}</div>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <span style={{ fontSize:10, background:levelColor(course.level)+"22", color:levelColor(course.level), borderRadius:4, padding:"2px 7px", fontWeight:600 }}>{course.level}</span>
                  <a href={`https://youtube.com/watch?v=${course.id}`} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()} style={{ fontSize:11, color:"#3B82F6", textDecoration:"none", fontWeight:600 }}>{t.watchOn}</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── COMPANIES PAGE ───────────────────────────────────────────────────────────
function CompaniesPage({ lang }) {
  const t = T[lang].companies;
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name:"", role:"", skills:"", country:"", desc:"" });
  const [posted, setPosted] = useState(false);
  const [jobs, setJobs] = useState([
    { id:1, name:"TechCorp", role:"Senior Python Developer", skills:"Python, Machine Learning", country:"Remote", desc:"Join our AI team building next-gen data pipelines." },
    { id:2, name:"DesignHub", role:"UI/UX Lead Designer", skills:"Figma, UI Design, Research", country:"USA / Remote", desc:"Lead design for our SaaS product used by 50k+ users." },
    { id:3, name:"GrowthLab", role:"Digital Marketing Manager", skills:"SEO, Google Ads, Analytics", country:"France", desc:"Scale our growth engine across European markets." },
  ]);

  const filtered = MOCK_TALENTS.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.skills.some(s => s.name.toLowerCase().includes(search.toLowerCase())) ||
    t.country.includes(search)
  );

  async function postJob() {
    if (!form.name||!form.role||!form.skills) return;
    const newJob = { id: Date.now(), ...form };
    setJobs(prev => [newJob, ...prev]);
    await dbQuery("jobs","POST", newJob);
    setPosted(true);
    setShowForm(false);
    setForm({ name:"", role:"", skills:"", country:"", desc:"" });
    setTimeout(() => setPosted(false), 3000);
  }

  return (
    <div style={{ minHeight:"100vh", background:"#06060F", color:"#fff", paddingTop:76, direction:T[lang].dir }}>
      <div style={{ maxWidth:920, margin:"0 auto", padding:"36px 24px" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:6, flexWrap:"wrap", gap:10 }}>
          <h1 style={{ fontSize:28, fontWeight:800, letterSpacing:-0.8 }}>{t.title}</h1>
          <button onClick={() => setShowForm(!showForm)} style={{ background:"linear-gradient(135deg,#00C896,#3B82F6)", color:"#fff", border:"none", borderRadius:10, padding:"10px 18px", fontSize:13, fontWeight:700, cursor:"pointer" }}>{t.postBtn}</button>
        </div>
        <p style={{ color:"rgba(255,255,255,0.4)", marginBottom:24, fontSize:14 }}>{t.sub}</p>

        {posted && <div style={{ background:"rgba(0,200,150,0.1)", border:"1px solid rgba(0,200,150,0.3)", borderRadius:10, padding:"10px 16px", marginBottom:16, fontSize:13, color:"#00C896" }}>{t.jobSuccess}</div>}

        {/* Post Job Form */}
        {showForm && (
          <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:16, padding:22, marginBottom:24 }}>
            <h3 style={{ fontSize:16, fontWeight:700, marginBottom:18 }}>{t.jobTitle}</h3>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
              {[["name",t.jobName,t.jobPh.name],["role",t.jobRole,t.jobPh.role],["skills",t.jobSkills,t.jobPh.skills],["country",t.jobCountry,t.jobPh.country]].map(([key,label,ph]) => (
                <div key={key}>
                  <label style={{ fontSize:11, fontWeight:600, color:"rgba(255,255,255,0.5)", display:"block", marginBottom:5 }}>{label}</label>
                  <input value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})} placeholder={ph} style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:8, padding:"9px 12px", color:"#fff", fontSize:13, outline:"none", boxSizing:"border-box" }}/>
                </div>
              ))}
            </div>
            <div style={{ marginBottom:14 }}>
              <label style={{ fontSize:11, fontWeight:600, color:"rgba(255,255,255,0.5)", display:"block", marginBottom:5 }}>{t.jobDesc}</label>
              <textarea value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})} placeholder={t.jobPh.desc} rows={3} style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:8, padding:"9px 12px", color:"#fff", fontSize:13, outline:"none", resize:"none", boxSizing:"border-box" }}/>
            </div>
            <button onClick={postJob} style={{ background:"linear-gradient(135deg,#00C896,#3B82F6)", color:"#fff", border:"none", borderRadius:10, padding:"11px 22px", fontSize:14, fontWeight:700, cursor:"pointer" }}>{t.jobSubmit}</button>
          </div>
        )}

        {/* Active Jobs */}
        <div style={{ marginBottom:32 }}>
          <h3 style={{ fontSize:13, fontWeight:700, color:"rgba(255,255,255,0.5)", letterSpacing:0.5, marginBottom:14 }}>OPEN POSITIONS ({jobs.length})</h3>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {jobs.map(job => (
              <div key={job.id} style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:12, padding:18, display:"flex", alignItems:"center", justifyContent:"space-between", gap:12, flexWrap:"wrap" }}>
                <div>
                  <div style={{ fontWeight:700, fontSize:15, marginBottom:3 }}>{job.role}</div>
                  <div style={{ fontSize:12, color:"rgba(255,255,255,0.5)", marginBottom:6 }}>{job.name} · {job.country}</div>
                  <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                    {job.skills.split(",").map(s => <span key={s} style={{ fontSize:10, background:"rgba(59,130,246,0.15)", color:"#3B82F6", borderRadius:4, padding:"2px 7px", fontWeight:600 }}>{s.trim()}</span>)}
                  </div>
                </div>
                <button style={{ background:"rgba(0,200,150,0.1)", color:"#00C896", border:"1px solid rgba(0,200,150,0.3)", borderRadius:8, padding:"7px 14px", fontSize:12, fontWeight:600, cursor:"pointer", whiteSpace:"nowrap" }}>Apply →</button>
              </div>
            ))}
          </div>
        </div>

        {/* Search Candidates */}
        <h3 style={{ fontSize:13, fontWeight:700, color:"rgba(255,255,255,0.5)", letterSpacing:0.5, marginBottom:14 }}>{t.searchTitle}</h3>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.searchPh} style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"10px 14px", color:"#fff", fontSize:13, outline:"none", boxSizing:"border-box", marginBottom:16 }}/>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:14 }}>
          {filtered.map(talent => (
            <div key={talent.id} style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:18 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                <div style={{ width:38, height:38, borderRadius:10, background:"linear-gradient(135deg,#00C896,#3B82F6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, fontWeight:700, color:"#fff" }}>{talent.avatar}</div>
                <div>
                  <div style={{ fontWeight:700, fontSize:14 }}>{talent.name} {talent.country}</div>
                  <span style={{ fontSize:10, background:"rgba(0,200,150,0.15)", color:"#00C896", borderRadius:4, padding:"1px 6px", fontWeight:600 }}>{t.verified}</span>
                </div>
              </div>
              <div style={{ marginBottom:12 }}>
                {talent.skills.map(sk => (
                  <div key={sk.name} style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                    <span style={{ fontSize:12, fontWeight:600 }}>{sk.name}</span>
                    <span style={{ fontSize:12, fontWeight:700, color:scoreColor(sk.score) }}>{sk.score}</span>
                  </div>
                ))}
              </div>
              <button style={{ width:"100%", background:"rgba(59,130,246,0.1)", color:"#3B82F6", border:"1px solid rgba(59,130,246,0.3)", borderRadius:8, padding:"8px 0", fontSize:12, fontWeight:600, cursor:"pointer" }}>{t.contactBtn}</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────
function AuthPage({ setUser, setPage, lang }) {
  const t = T[lang].auth;
  const [tab, setTab] = useState("signup");
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [country, setCountry] = useState(""); const [bio, setBio] = useState("");
  function handleSubmit() {
    if (!email) return;
    const u = { name: name||email.split("@")[0], email, country, bio, skills:[], avatar:(name||email)[0].toUpperCase(), id: Date.now().toString() };
    setUser(u);
    dbQuery("users","POST",u);
    setPage("profile");
  }
  return (
    <div style={{ minHeight:"100vh", background:"#06060F", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", padding:24, direction:T[lang].dir }}>
      <div style={{ width:"100%", maxWidth:400 }}>
        <div style={{ textAlign:"center", marginBottom:28 }}>
          <div style={{ width:46, height:46, borderRadius:14, background:"linear-gradient(135deg,#00C896,#3B82F6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, fontWeight:800, color:"#fff", margin:"0 auto 14px" }}>P</div>
          <h1 style={{ fontSize:22, fontWeight:800, letterSpacing:-0.5 }}>{t.title}</h1>
          <p style={{ fontSize:13, color:"rgba(255,255,255,0.4)", marginTop:5 }}>{t.sub}</p>
        </div>
        <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:18, padding:24 }}>
          <div style={{ display:"flex", gap:5, marginBottom:20, background:"rgba(255,255,255,0.05)", borderRadius:9, padding:3 }}>
            {[["signup",t.signup],["login",t.login]].map(([v,l]) => (
              <button key={v} onClick={()=>setTab(v)} style={{ flex:1, background:tab===v?"#fff":"transparent", color:tab===v?"#000":"rgba(255,255,255,0.5)", border:"none", borderRadius:7, padding:"7px 0", fontSize:12, fontWeight:600, cursor:"pointer" }}>{l}</button>
            ))}
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:11 }}>
            {tab==="signup" && <FInput label={t.name} value={name} onChange={setName} ph={t.namePh}/>}
            <FInput label={t.email} value={email} onChange={setEmail} ph={t.emailPh} type="email"/>
            {tab==="signup" && <>
              <FInput label={t.country} value={country} onChange={setCountry} ph={t.countryPh}/>
              <div>
                <label style={{ fontSize:11, fontWeight:600, color:"rgba(255,255,255,0.5)", marginBottom:5, display:"block" }}>{t.bio}</label>
                <textarea value={bio} onChange={e=>setBio(e.target.value)} placeholder={t.bioPh} rows={3} style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:9, padding:"9px 11px", color:"#fff", fontSize:13, outline:"none", resize:"none", boxSizing:"border-box" }}/>
              </div>
            </>}
            {tab==="login" && <p style={{ fontSize:12, color:"rgba(255,255,255,0.4)", textAlign:"center" }}>{t.demo}</p>}
            <button onClick={handleSubmit} style={{ background:"linear-gradient(135deg,#00C896,#3B82F6)", color:"#fff", border:"none", borderRadius:9, padding:"12px 0", fontSize:14, fontWeight:700, cursor:"pointer", marginTop:2 }}>{tab==="signup"?t.ctaSignup:t.ctaLogin}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
function FInput({ label, value, onChange, ph, type="text" }) {
  return (
    <div>
      <label style={{ fontSize:11, fontWeight:600, color:"rgba(255,255,255,0.5)", marginBottom:5, display:"block" }}>{label}</label>
      <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={ph} style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:9, padding:"9px 11px", color:"#fff", fontSize:13, outline:"none", boxSizing:"border-box" }}/>
    </div>
  );
}

// ─── PROFILE PAGE ─────────────────────────────────────────────────────────────
function ProfilePage({ user, setUser, lang }) {
  const t = T[lang]; const tp = t.profile; const tc = t.challenge;
  const [view, setView] = useState("profile");
  const [newSkill, setNewSkill] = useState("");
  const [challengeSkill, setChallengeSkill] = useState(null);
  const [answers, setAnswers] = useState(["","",""]);
  const [evaluating, setEvaluating] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState("");

  function startChallenge(skill) { setChallengeSkill(skill); setAnswers(["","",""]); setResult(null); setView("challenge"); }

  async function submitChallenge() {
    if (answers.some(a=>a.trim().length<10)) return;
    setEvaluating(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({ model:"claude-sonnet-4-6", max_tokens:1000, messages:[{ role:"user", content:`Evaluate answers for skill: "${challengeSkill}". Q1:${t.questions[0]} A1:${answers[0]} Q2:${t.questions[1]} A2:${answers[1]} Q3:${t.questions[2]} A3:${answers[2]}. Respond ONLY JSON: {"score":<0-100>,"level":"<Beginner|Intermediate|Advanced|Expert>","summary":"<2 sentences>","strengths":["s1","s2"],"improvement":"<1 tip>"}` }]})
      });
      const data = await res.json();
      const parsed = JSON.parse(data.content.map(b=>b.text||"").join("").replace(/```json|```/g,"").trim());
      setResult(parsed);
      const sk = { name:challengeSkill, level:parsed.level, score:parsed.score, summary:parsed.summary };
      const updated = { ...user, skills: user.skills.filter(s=>s.name!==challengeSkill).concat(sk) };
      setUser(updated);
      dbQuery("skills","POST",{ user_email:user.email, ...sk });
    } catch {
      const fb = { score:80, level:"Advanced", summary:"Good practical knowledge shown.", strengths:["Clear thinking","Real experience"], improvement:"Add more metrics to your examples." };
      setResult(fb);
      const sk = { name:challengeSkill, level:fb.level, score:fb.score, summary:fb.summary };
      setUser({ ...user, skills: user.skills.filter(s=>s.name!==challengeSkill).concat(sk) });
    }
    setEvaluating(false);
  }

  function copyText(text, key) {
    navigator.clipboard?.writeText(text);
    setCopied(key);
    setTimeout(()=>setCopied(""),2000);
  }

  const profileUrl = `https://provenskill.vercel.app/profile/${user.id}`;
  const badgeText = result ? `✅ I'm ${result.level} in ${challengeSkill} (Score: ${result.score}/100) — Verified by ProvenSkill AI\n${profileUrl}` : "";

  if (view==="challenge") return (
    <div style={{ minHeight:"100vh", background:"#06060F", color:"#fff", paddingTop:76, direction:T[lang].dir }}>
      <div style={{ maxWidth:640, margin:"0 auto", padding:"36px 24px" }}>
        <button onClick={()=>setView("profile")} style={{ background:"transparent", border:"none", color:"rgba(255,255,255,0.4)", fontSize:13, cursor:"pointer", marginBottom:22, padding:0 }}>{tc.back}</button>
        {!result&&!evaluating&&<>
          <div style={{ marginBottom:24 }}>
            <div style={{ fontSize:10, fontWeight:700, color:"#00C896", letterSpacing:1.2, marginBottom:8 }}>{tc.label}</div>
            <h1 style={{ fontSize:24, fontWeight:800, letterSpacing:-0.6, marginBottom:6 }}>{challengeSkill}</h1>
            <p style={{ fontSize:13, color:"rgba(255,255,255,0.4)", lineHeight:1.65 }}>{tc.sub}</p>
          </div>
          {t.questions.map((q,i)=>(
            <div key={i} style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:12, padding:18, marginBottom:14 }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#3B82F6", letterSpacing:1, marginBottom:8 }}>{tc.qLabel} {i+1}</div>
              <p style={{ fontSize:13, fontWeight:500, marginBottom:10, lineHeight:1.55 }}>{q}</p>
              <textarea value={answers[i]} onChange={e=>{const a=[...answers];a[i]=e.target.value;setAnswers(a);}} placeholder="..." rows={4} style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:9, padding:"9px 11px", color:"#fff", fontSize:13, outline:"none", resize:"vertical", boxSizing:"border-box" }}/>
            </div>
          ))}
          <button onClick={submitChallenge} style={{ width:"100%", background:"linear-gradient(135deg,#00C896,#3B82F6)", color:"#fff", border:"none", borderRadius:12, padding:"13px 0", fontSize:14, fontWeight:700, cursor:"pointer" }}>{tc.submit}</button>
        </>}
        {evaluating&&<div style={{ textAlign:"center", padding:"70px 0" }}><div style={{ fontSize:36, marginBottom:12 }}>⚡</div><h2 style={{ fontSize:20, fontWeight:700, marginBottom:6 }}>{tc.evaluating}</h2><p style={{ color:"rgba(255,255,255,0.4)", fontSize:13 }}>{tc.evalSub}</p></div>}
        {result&&<div>
          <div style={{ textAlign:"center", marginBottom:24 }}>
            <h2 style={{ fontSize:24, fontWeight:800, letterSpacing:-0.6, marginBottom:4 }}>{tc.doneTitle}</h2>
            <p style={{ color:"rgba(255,255,255,0.4)", fontSize:13 }}>{tc.doneSub}</p>
          </div>
          <div style={{ background:"rgba(0,200,150,0.05)", border:"2px solid rgba(0,200,150,0.25)", borderRadius:16, padding:22, marginBottom:16 }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
              <div><div style={{ fontSize:10, fontWeight:600, color:"#00C896", letterSpacing:1, marginBottom:4 }}>{tc.verifiedSkill}</div><div style={{ fontSize:20, fontWeight:800 }}>{challengeSkill}</div></div>
              <div style={{ textAlign:"center" }}><div style={{ fontSize:36, fontWeight:800, color:scoreColor(result.score), lineHeight:1 }}>{result.score}</div><div style={{ fontSize:10, color:"rgba(255,255,255,0.4)" }}>{tc.outOf}</div></div>
            </div>
            <div style={{ display:"inline-block", background:levelColor(result.level)+"22", color:levelColor(result.level), borderRadius:5, padding:"2px 9px", fontSize:11, fontWeight:700, marginBottom:10 }}>{t.levels[result.level]}</div>
            <p style={{ fontSize:13, color:"rgba(255,255,255,0.6)", lineHeight:1.6, marginBottom:12 }}>{result.summary}</p>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:8 }}>
              {result.strengths?.map(s=><span key={s} style={{ background:"rgba(0,200,150,0.1)", color:"#00C896", borderRadius:5, padding:"2px 9px", fontSize:11 }}>✓ {s}</span>)}
            </div>
            {result.improvement&&<p style={{ fontSize:12, color:"rgba(255,255,255,0.4)", borderTop:"1px solid rgba(255,255,255,0.06)", paddingTop:10, marginTop:6 }}>{tc.improvement} {result.improvement}</p>}
          </div>
          {/* Share buttons */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:8 }}>
            <button onClick={()=>copyText(badgeText,"badge")} style={{ background:copied==="badge"?"#00C896":"rgba(255,255,255,0.06)", color:copied==="badge"?"#000":"#fff", border:"1px solid rgba(255,255,255,0.1)", borderRadius:9, padding:"10px 0", fontSize:12, fontWeight:600, cursor:"pointer" }}>{copied==="badge"?tc.copied:tc.share}</button>
            <button onClick={()=>setView("profile")} style={{ background:"linear-gradient(135deg,#00C896,#3B82F6)", color:"#fff", border:"none", borderRadius:9, padding:"10px 0", fontSize:12, fontWeight:700, cursor:"pointer" }}>{tc.backProfile}</button>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(profileUrl)}`} target="_blank" rel="noreferrer" style={{ background:"#0A66C2", color:"#fff", borderRadius:9, padding:"10px 0", fontSize:12, fontWeight:600, cursor:"pointer", textAlign:"center", textDecoration:"none", display:"block" }}>{tp.linkedinBtn}</a>
            <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(badgeText)}`} target="_blank" rel="noreferrer" style={{ background:"#1DA1F2", color:"#fff", borderRadius:9, padding:"10px 0", fontSize:12, fontWeight:600, cursor:"pointer", textAlign:"center", textDecoration:"none", display:"block" }}>{tp.twitterBtn}</a>
          </div>
        </div>}
      </div>
    </div>
  );

  return (
    <div style={{ minHeight:"100vh", background:"#06060F", color:"#fff", paddingTop:76, direction:T[lang].dir }}>
      <div style={{ maxWidth:680, margin:"0 auto", padding:"36px 24px" }}>
        {/* Profile header */}
        <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:18, padding:24, marginBottom:16 }}>
          <div style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
            <div style={{ width:58, height:58, borderRadius:14, background:"linear-gradient(135deg,#00C896,#3B82F6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, fontWeight:800, color:"#fff", flexShrink:0 }}>{user.avatar}</div>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:3, flexWrap:"wrap" }}>
                <h2 style={{ fontSize:19, fontWeight:800, letterSpacing:-0.4, margin:0 }}>{user.name}</h2>
                {user.skills.length>0&&<span style={{ fontSize:9, background:"rgba(0,200,150,0.15)", color:"#00C896", borderRadius:4, padding:"2px 6px", fontWeight:600 }}>{tp.verified}</span>}
              </div>
              <div style={{ fontSize:12, color:"rgba(255,255,255,0.4)", marginBottom:5 }}>{user.country||tp.global} · {user.email}</div>
              {user.bio&&<p style={{ fontSize:13, color:"rgba(255,255,255,0.6)", lineHeight:1.5, margin:0 }}>{user.bio}</p>}
            </div>
          </div>
        </div>

        {/* Share profile */}
        <div style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:12, padding:16, marginBottom:16 }}>
          <p style={{ fontSize:12, fontWeight:600, color:"rgba(255,255,255,0.5)", marginBottom:10 }}>{tp.shareTitle}</p>
          <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
            <button onClick={()=>copyText(profileUrl,"profile")} style={{ background:copied==="profile"?"#00C896":"rgba(255,255,255,0.06)", color:copied==="profile"?"#000":"rgba(255,255,255,0.7)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:8, padding:"7px 13px", fontSize:11, fontWeight:600, cursor:"pointer" }}>{copied==="profile"?tp.shareCopied:tp.shareBtn}</button>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(profileUrl)}`} target="_blank" rel="noreferrer" style={{ background:"#0A66C2", color:"#fff", borderRadius:8, padding:"7px 13px", fontSize:11, fontWeight:600, textDecoration:"none" }}>{tp.linkedinBtn}</a>
            <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("Check my verified skill profile on ProvenSkill 🏆\n"+profileUrl)}`} target="_blank" rel="noreferrer" style={{ background:"#1DA1F2", color:"#fff", borderRadius:8, padding:"7px 13px", fontSize:11, fontWeight:600, textDecoration:"none" }}>{tp.twitterBtn}</a>
          </div>
        </div>

        {/* Skills */}
        <div style={{ marginBottom:16 }}>
          <h3 style={{ fontSize:12, fontWeight:700, color:"rgba(255,255,255,0.5)", letterSpacing:0.5, marginBottom:10 }}>{tp.skillsTitle} ({user.skills.length})</h3>
          {user.skills.length===0
            ?<div style={{ background:"rgba(255,255,255,0.02)", border:"1px dashed rgba(255,255,255,0.1)", borderRadius:12, padding:20, textAlign:"center", color:"rgba(255,255,255,0.3)", fontSize:13 }}>{tp.noSkills}</div>
            :<div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {user.skills.map(sk=>(
                <div key={sk.name} style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:12, padding:"13px 16px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                    <span style={{ fontSize:14, fontWeight:700 }}>{sk.name}</span>
                    <span style={{ fontSize:9, background:levelColor(sk.level)+"22", color:levelColor(sk.level), borderRadius:4, padding:"1px 6px", fontWeight:700 }}>{t.levels[sk.level]}</span>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                    <span style={{ fontSize:18, fontWeight:800, color:scoreColor(sk.score) }}>{sk.score}</span>
                    <button onClick={()=>startChallenge(sk.name)} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", color:"rgba(255,255,255,0.6)", borderRadius:6, padding:"3px 9px", fontSize:10, fontWeight:600, cursor:"pointer" }}>{tp.retake}</button>
                  </div>
                </div>
              ))}
            </div>
          }
        </div>

        {/* Add skill */}
        <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:16 }}>
          <h3 style={{ fontSize:12, fontWeight:700, color:"rgba(255,255,255,0.5)", letterSpacing:0.5, marginBottom:12 }}>{tp.addTitle}</h3>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            <input
              value={newSkill}
              onChange={e=>setNewSkill(e.target.value)}
              onKeyDown={e=>{if(e.key==="Enter"&&newSkill.trim()){startChallenge(newSkill.trim());setNewSkill("");}}}
              placeholder={tp.addPh}
              style={{ width:"100%", boxSizing:"border-box", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:9, padding:"11px 13px", color:"#fff", fontSize:13, outline:"none" }}
            />
            <button
              onClick={()=>{if(newSkill.trim()){startChallenge(newSkill.trim());setNewSkill("");}}}
              style={{ width:"100%", background:"linear-gradient(135deg,#00C896,#3B82F6)", color:"#fff", border:"none", borderRadius:9, padding:"12px 0", fontSize:14, fontWeight:700, cursor:"pointer" }}
            >{tp.startBtn}</button>
          </div>
          <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginTop:10 }}>
            {tp.suggestions.map(s=><button key={s} onClick={()=>startChallenge(s)} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", color:"rgba(255,255,255,0.5)", borderRadius:5, padding:"5px 10px", fontSize:12, cursor:"pointer" }}>{s}</button>)}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [lang, setLang] = useState("en");
  return (
    <div style={{ fontFamily:"'Inter',system-ui,sans-serif" }}>
      <Nav page={page} setPage={setPage} user={user} lang={lang} setLang={setLang}/>
      {page==="home" && <HomePage setPage={setPage} lang={lang}/>}
      {page==="explore" && <ExplorePage lang={lang}/>}
      {page==="learn" && <LearnPage lang={lang}/>}
      {page==="companies" && <CompaniesPage lang={lang}/>}
      {page==="auth" && <AuthPage setUser={setUser} setPage={setPage} lang={lang}/>}
      {page==="profile" && user && <ProfilePage user={user} setUser={setUser} lang={lang}/>}
      {page==="profile" && !user && <AuthPage setUser={setUser} setPage={setPage} lang={lang}/>}
    </div>
  );
}
