// =====================================================================
//  Smart University HR System — Main Script
// =====================================================================

import {
  loginUser,
  logoutUser,
  getCurrentUser,
  onAuthChange,
  getUserData,
  updateUserData,
  addRequest,
  getUserRequests,
  getAllRequests,
  updateRequestStatus,
  archiveRequest,
  recordAttendance,
  recordQRAttendance,
  getUserAttendance,
  getAllAttendance,
  sendMessage,
  sendMessageWithFile,
  getChatMessages,
  onMessagesUpdate,
  deleteMessage,
  editMessage,
  addNotification,
  getUserNotifications,
  markNotificationsRead,
  deleteNotification,
  uploadFile,
  getArchive,
  serverTimestamp,
  getTrainingVideos,
  addTrainingVideo,
  updateTrainingVideo,
  deleteTrainingVideo,
  getTrainingVideoById,
  getUserProfile,
  getAllUsers,
  getAllChatUsers,
  onAdminChatUsersUpdate,
  addDocument,
  getDocuments,
  deleteDocument,
  deleteAttendance,
  searchUsers,
  deleteConversation,
  unhideConversation,
  addAuditLog,
  getAuditLog
} from './firebase-config.js';

// =====================================================================
//  I18N - Internationalization
// =====================================================================
const I18N = {
  ar: {
    'brand.short': 'Smart HR',
    'home.title': 'نظام التسيير الذكي للموارد البشرية الجامعية',
    'home.welcome': 'مرحبا بكم في النظام الرقمي لإدارة الموارد البشرية',
    'home.userBtn': 'دخول المستخدمين',
    'home.userDesc': 'للمنتسبين إلى أحد المصالح',
    'home.staffBtn': 'دخول الإدارة',
    'home.staffDesc': 'بوابة موظفي المصالح',
    'home.guestBtn': 'دخول كضيف',
    'home.guestDesc': 'تصفح القوانين فقط',
    'common.back': 'عودة',
    'service.title': 'اختر مصلحتك',
    'service.sub': 'حدد المصلحة التي تنتمي إليها للمتابعة',
    'service.professors': 'مصلحة الأساتذة الجامعيين',
    'service.admin': 'مصلحة الموظفين الإداريين',
    'service.contractors': 'مصلحة الأعوان المتعاقدين',
    'service.management': 'مصلحة الإدارة',
    'login.title': 'تسجيل الدخول',
    'login.sub': 'أدخل بريدك الإلكتروني وكلمة المرور',
    'login.email': 'البريد الإلكتروني',
    'login.password': 'كلمة المرور',
    'login.submit': 'تسجيل الدخول',
    'login.loading': 'جاري تسجيل الدخول...',
    'login.success': 'تم تسجيل الدخول بنجاح',
    'staff.badge': 'بوابة الإدارة',
    'staff.title': 'دخول موظف المصالح',
    'staff.sub': 'للموظفين المخولين فقط',
    'nav.services': 'الخدمات',
    'nav.messages': 'المحادثة',
    'nav.laws': 'القوانين',
    'nav.learning': 'التكوين',
    'nav.documents': 'الوثائق',
    'nav.card': 'بطاقتي',
    'nav.admin': 'لوحة الإدارة',
    'nav.attendance': 'الحضور',
    'nav.logout': 'خروج',
    'tabs.services': 'الخدمات',
    'tabs.servicesSub': 'تقديم الطلبات الإدارية المختلفة',
    'tabs.messages': 'المحادثة',
    'tabs.messagesSub': 'تواصل مع موظفي المصالح',
    'tabs.laws': 'القوانين',
    'tabs.lawsSub': 'النصوص التشريعية والتنظيمية',
    'tabs.learning': 'التكوين',
    'tabs.learningSub': 'الدورات والتربصات المتاحة',
    'tabs.documents': 'الوثائق',
    'tabs.documentsSub': 'طلب وتحميل الوثائق الرسمية',
    'tabs.card': 'بطاقتي',
    'tabs.cardSub': 'بطاقة الموظف الشخصية مع QR',
    'tabs.admin': 'لوحة الإدارة',
    'tabs.adminSub': 'معالجة طلبات المنتسبين وإدارة المصالح',
    'tabs.attendance': 'الحضور',
    'tabs.attendanceSub': 'سجل الحضور والانصراف',
    'empty.learning.title': 'لا توجد دورات حاليا',
    'empty.learning.sub': 'سيتم نشر التكوينات والتربصات المتاحة هنا',
    'empty.admin.requests.title': 'لا توجد طلبات حاليا',
    'empty.admin.requests.sub': 'ستظهر طلبات المنتسبين هنا عند تقديمها',
    'empty.admin.archive.title': 'الأرشيف فارغ',
    'empty.admin.archive.sub': 'الطلبات المحذوفة ستخزن هنا تلقائيا',
    'empty.admin.messages.title': 'لا توجد محادثات حاليا',
    'empty.admin.messages.sub': 'ستظهر محادثات المنتسبين هنا',
    'empty.guest.title': 'هذا القسم غير متاح للضيوف',
    'empty.guest.sub': 'سجل الدخول للوصول إلى كافة الخدمات',
    'empty.myRequests.title': 'لم تقدم أي طلب بعد',
    'empty.myRequests.sub': 'اختر خدمة من القائمة أدناه لتقديم طلبك',
    'admin.requests': 'الطلبات',
    'admin.chats': 'المحادثات',
    'admin.services': 'المصالح',
    'admin.archive': 'الأرشيف',
    'admin.allServices': 'كل المصالح',
    'admin.approve': 'قبول',
    'admin.reject': 'رفض',
    'admin.delete': 'حذف',
    'admin.from': 'من',
    'admin.details': 'التفاصيل',
    'admin.urgency.urgent': 'عاجل',
    'admin.urgency.normal': 'عادي',
    'admin.processed': 'تمت المعالجة',
    'admin.archivedOn': 'أرشف بتاريخ',
    'law.source': 'المصدر',
    'law.definition': 'التعريف',
    'law.rights': 'الحقوق',
    'law.duties': 'الواجبات',
    'law.sanctions': 'العقوبات',
    'law.termination': 'إنهاء العقد',
    'law.article': 'المادة',
    'footer.credit': 'من تصميم قندسي منار إسراء',
    'svc.leaves.cat': 'طلبات الإجازات',
    'svc.certs.cat': 'طلبات الشهادات',
    'svc.admin.cat': 'الاستفسارات والطلبات الإدارية',
    'svc.leave_annual.title': 'إجازة سنوية',
    'svc.leave_annual.desc': 'طلب إجازة اعتيادية مدفوعة الأجر',
    'svc.leave_sick.title': 'إجازة مرضية',
    'svc.leave_sick.desc': 'طلب إجازة مرضية مع تقرير طبي',
    'svc.leave_special.title': 'إجازة استثنائية',
    'svc.leave_special.desc': 'ظروف خاصة أو طارئة',
    'svc.cert_work.title': 'شهادة عمل',
    'svc.cert_work.desc': 'إثبات الانتماء الوظيفي',
    'svc.cert_salary.title': 'شهادة الراتب',
    'svc.cert_salary.desc': 'استخراج كشف الراتب الشهري',
    'svc.cert_exp.title': 'شهادة خبرة',
    'svc.cert_exp.desc': 'إثبات سنوات الخبرة المهنية',
    'svc.inquiry.title': 'استفسار إداري',
    'svc.inquiry.desc': 'إرسال سؤال أو استفسار للإدارة',
    'svc.update_data.title': 'تعديل البيانات الشخصية',
    'svc.update_data.desc': 'تحديث المعلومات الشخصية',
    'svc.track_file.title': 'متابعة ملف إداري',
    'svc.track_file.desc': 'الاستعلام عن حالة ملف إداري',
    'svc.retirement.title': 'طلب تقاعد',
    'svc.retirement.desc': 'تقديم طلب الإحالة للتقاعد',
    'svc.contract_renewal.title': 'تجديد عقد',
    'svc.contract_renewal.desc': 'طلب تجديد عقد العمل',
    'svc.modal.details': 'تفاصيل الطلب',
    'svc.modal.detailsPlh': 'اكتب تفاصيل طلبك بوضوح...',
    'svc.modal.urgency': 'الأولوية',
    'svc.modal.normal': 'عادي',
    'svc.modal.urgent': 'عاجل',
    'svc.modal.submit': 'إرسال الطلب',
    'svc.myRequests': 'طلباتي',
    'svc.toast': 'تم إرسال طلبك بنجاح',
    'svc.deleteConfirm': 'هل تريد حذف هذا الطلب؟',
    'status.pending': 'قيد المراجعة',
    'status.approved': 'مقبول',
    'status.rejected': 'مرفوض',
    'notif.title': 'الإشعارات',
    'notif.empty': 'لا توجد إشعارات',
    'notif.approved': 'تمت الموافقة على طلبك',
    'notif.rejected': 'تم رفض طلبك',
    'notif.markRead': 'تحديد كمقروء',
    'chat.adminName': 'الإدارة',
    'chat.adminDesc': 'موظفو المصالح',
    'chat.online': 'متصل الآن',
    'chat.search': 'بحث...',
    'chat.today': 'اليوم',
    'chat.emptyHint': 'ابدأ محادثتك مع الإدارة...',
    'chat.inputPlh': 'اكتب رسالتك...',
    'chat.typing': 'يكتب الآن...',
    'chat.autoReply': 'تم استلام رسالتك، سيتواصل معك الموظف المختص في أقرب وقت.',
    'card.title': 'بطاقة الموظف',
    'card.name': 'الاسم',
    'card.position': 'المنصب',
    'card.department': 'القسم',
    'card.employeeId': 'رقم الموظف',
    'card.flip': 'اقلب البطاقة',
    'card.download': 'تحميل البطاقة',
    'card.changePhoto': 'تغيير الصورة',
    'attendance.checkIn': 'تسجيل الدخول',
    'attendance.checkOut': 'تسجيل الخروج',
    'attendance.history': 'سجل الحضور',
    'attendance.scanner': 'ماسح QR',
    'attendance.date': 'التاريخ',
    'attendance.in': 'الدخول',
    'attendance.out': 'الخروج',
    'attendance.duration': 'المدة',
    'attendance.late': 'التأخير',
    'attendance.present': 'حاضر',
    'attendance.absent': 'غائب',
    'doc.select': 'اختر نوع الوثيقة',
    'doc.generate': 'إنشاء الوثيقة',
    'doc.preview': 'معاينة',
    'doc.download': 'تحميل',
  },
  fr: {
    'brand.short': 'Smart HR',
    'home.title': 'Systeme Intelligent de Gestion des RH Universitaires',
    'home.welcome': 'Bienvenue dans le systeme numerique de gestion des RH',
    'home.userBtn': 'Acces Utilisateurs',
    'home.userDesc': 'Pour les affilies a un service',
    'home.staffBtn': 'Acces Administration',
    'home.staffDesc': 'Portail des employes des services',
    'home.guestBtn': 'Acces Invite',
    'home.guestDesc': 'Consulter les lois uniquement',
    'common.back': 'Retour',
    'service.title': 'Choisissez votre service',
    'service.sub': 'Selectionnez le service auquel vous appartenez',
    'service.professors': 'Service des Enseignants Universitaires',
    'service.admin': 'Service des Employes Administratifs',
    'service.contractors': 'Service des Agents Contractuels',
    'service.management': 'Service de Direction',
    'login.title': 'Connexion',
    'login.sub': 'Saisissez votre e-mail et mot de passe',
    'login.email': 'E-mail',
    'login.password': 'Mot de passe',
    'login.submit': 'Se connecter',
    'login.loading': 'Connexion en cours...',
    'login.success': 'Connexion reussie',
    'staff.badge': 'Portail Administration',
    'staff.title': 'Connexion personnel des services',
    'staff.sub': 'Reserve au personnel autorise',
    'nav.services': 'Services',
    'nav.messages': 'Messages',
    'nav.laws': 'Lois',
    'nav.learning': 'Formation',
    'nav.documents': 'Documents',
    'nav.card': 'Ma Carte',
    'nav.admin': 'Tableau admin',
    'nav.attendance': 'Presence',
    'nav.logout': 'Deconnexion',
    'footer.credit': 'Concu par Guendsi Manar Israa',
  },
  en: {
    'brand.short': 'Smart HR',
    'home.title': 'Smart University HR Management System',
    'home.welcome': 'Welcome to the digital HR management system',
    'home.userBtn': 'User Login',
    'home.userDesc': 'For members of a service',
    'home.staffBtn': 'Admin Login',
    'home.staffDesc': 'Service staff portal',
    'home.guestBtn': 'Guest Access',
    'home.guestDesc': 'Browse laws only',
    'common.back': 'Back',
    'service.title': 'Choose your service',
    'service.sub': 'Select the service you belong to',
    'service.professors': 'University Professors Service',
    'service.admin': 'Administrative Staff Service',
    'service.contractors': 'Contractual Agents Service',
    'service.management': 'Management Office',
    'login.title': 'Sign In',
    'login.sub': 'Enter your email and password',
    'login.email': 'Email',
    'login.password': 'Password',
    'login.submit': 'Sign In',
    'login.loading': 'Signing in...',
    'login.success': 'Login successful',
    'staff.badge': 'Admin Portal',
    'staff.title': 'Service Staff Login',
    'staff.sub': 'For authorized staff only',
    'nav.services': 'Services',
    'nav.messages': 'Messages',
    'nav.laws': 'Laws',
    'nav.learning': 'Training',
    'nav.documents': 'Documents',
    'nav.card': 'My Card',
    'nav.admin': 'Admin Panel',
    'nav.attendance': 'Attendance',
    'nav.logout': 'Logout',
    'footer.credit': 'Designed by Guendsi Manar Israa',
  },
};

// =====================================================================
//  LAW DATA
// =====================================================================
const LAWS = {
  professors: {
    tone: 'purple',
    title: { ar: 'مصلحة الأساتذة الجامعيين', fr: 'Service des Enseignants Universitaires', en: 'University Professors Service' },
    source: { ar: 'المرسوم التنفيذي رقم 08-130 + تنظيم التعليم العالي', fr: 'Decret executif 08-130 + Reglementation enseignement superieur', en: 'Executive Decree 08-130 + Higher Education Regulation' },
    definition: { ar: 'الأستاذ الجامعي هو إطار مكلف بالتدريس، البحث العلمي، التأطير، والمشاركة في تسيير المؤسسة الجامعية.', fr: 'L enseignant universitaire est un cadre charge de l enseignement, de la recherche scientifique, de l encadrement et de la participation a la gestion de l etablissement universitaire.', en: 'The university professor is a cadre in charge of teaching, scientific research, supervision, and participation in the management of the university institution.' },
    rights: [
      { n: 1, title: { ar: 'الراتب', fr: 'Salaire', en: 'Salary' }, body: { ar: 'راتب شهري قار — تعويضات عن التدريس — تعويضات عن البحث العلمي — منح خاصة.', fr: 'Salaire mensuel fixe — Indemnites enseignement — Indemnites recherche — Primes speciales.', en: 'Fixed monthly salary — Teaching allowances — Research allowances — Special bonuses.' } },
      { n: 2, title: { ar: 'الترقية', fr: 'Promotion', en: 'Promotion' }, body: { ar: 'تتم وفق نظام الدرجات — تعتمد على الأقدمية والإنتاج العلمي.', fr: 'Selon le systeme de grades — Basee sur l anciennete et la production scientifique.', en: 'Based on grading system — Depends on seniority and scientific production.' } },
      { n: 3, title: { ar: 'البحث العلمي', fr: 'Recherche Scientifique', en: 'Scientific Research' }, body: { ar: 'حق نشر المقالات — المشاركة في المؤتمرات — قيادة فرق البحث.', fr: 'Droit de publier — Participer aux conferences — Diriger des equipes de recherche.', en: 'Right to publish — Participate in conferences — Lead research teams.' } },
    ],
    duties: [
      { n: 4, title: { ar: 'التدريس', fr: 'Enseignement', en: 'Teaching' }, body: { ar: 'الالتزام بالحضور — احترام البرنامج.', fr: 'Assiduite — Respect du programme.', en: 'Attendance commitment — Respect of curriculum.' } },
      { n: 5, title: { ar: 'الأخلاقيات', fr: 'Ethique', en: 'Ethics' }, body: { ar: 'احترام الطلبة — النزاهة العلمية.', fr: 'Respect des etudiants — Integrite scientifique.', en: 'Respect for students — Scientific integrity.' } },
    ],
    sanctions: { ar: ['إنذار', 'توبيخ', 'توقيف', 'عزل في الحالات الخطيرة'], fr: ['Avertissement', 'Blame', 'Suspension', 'Revocation'], en: ['Warning', 'Reprimand', 'Suspension', 'Dismissal in serious cases'] },
  },
  admin: {
    tone: 'green',
    title: { ar: 'مصلحة الموظفين الإداريين', fr: 'Service des Employes Administratifs', en: 'Administrative Staff Service' },
    source: { ar: 'القانون الأساسي العام للوظيفة العمومية (06-03)', fr: 'Statut General de la Fonction Publique (06-03)', en: 'General Statute of Public Service (06-03)' },
    definition: { ar: 'الموظف الإداري هو شخص يشغل منصبا في الإدارة العمومية ويؤدي مهام تنظيمية.', fr: 'L employe administratif occupe un poste dans l administration publique et accomplit des taches organisationnelles.', en: 'The administrative employee holds a position in public administration and performs organizational tasks.' },
    rights: [
      { n: 1, title: { ar: 'الراتب', fr: 'Salaire', en: 'Salary' }, body: { ar: 'راتب شهري — منح وتعويضات.', fr: 'Salaire mensuel — Primes et indemnites.', en: 'Monthly salary — Bonuses and allowances.' } },
      { n: 2, title: { ar: 'الترقية', fr: 'Promotion', en: 'Promotion' }, body: { ar: 'ترقية دورية — حسب الأقدمية — حسب الكفاءة.', fr: 'Promotion periodique — Selon l anciennete — Selon la competence.', en: 'Periodic promotion — Based on seniority — Based on competence.' } },
    ],
    duties: [
      { n: 3, title: { ar: 'الانضباط', fr: 'Discipline', en: 'Discipline' }, body: { ar: 'احترام الوقت — الالتزام بالحضور.', fr: 'Respect des horaires — Assiduite.', en: 'Respect of schedule — Attendance commitment.' } },
      { n: 4, title: { ar: 'السرية', fr: 'Confidentialite', en: 'Confidentiality' }, body: { ar: 'عدم تسريب المعلومات.', fr: 'Ne pas divulguer les informations.', en: 'Do not leak information.' } },
    ],
    sanctions: { ar: ['إنذار', 'توبيخ', 'توقيف', 'عزل'], fr: ['Avertissement', 'Blame', 'Suspension', 'Revocation'], en: ['Warning', 'Reprimand', 'Suspension', 'Dismissal'] },
  },
  contractors: {
    tone: 'amber',
    title: { ar: 'مصلحة الأعوان المتعاقدين', fr: 'Service des Agents Contractuels', en: 'Contractual Agents Service' },
    source: { ar: 'قانون العمل + العقود', fr: 'Code du travail + Contrats', en: 'Labor Law + Contracts' },
    definition: { ar: 'العون المتعاقد هو عامل يعمل بعقد داخل المؤسسة.', fr: 'L agent contractuel est un travailleur operant sous contrat au sein de l etablissement.', en: 'The contractual agent is a worker operating under contract within the institution.' },
    rights: [
      { n: 1, title: { ar: 'الراتب', fr: 'Salaire', en: 'Salary' }, body: { ar: 'راتب حسب العقد.', fr: 'Salaire selon le contrat.', en: 'Salary according to the contract.' } },
      { n: 2, title: { ar: 'التجديد', fr: 'Renouvellement', en: 'Renewal' }, body: { ar: 'إمكانية تجديد العقد.', fr: 'Possibilite de renouveler le contrat.', en: 'Possibility of contract renewal.' } },
    ],
    duties: [
      { n: 3, title: { ar: 'احترام العقد', fr: 'Respect du Contrat', en: 'Respect of the Contract' }, body: { ar: 'الالتزام ببنوده.', fr: 'Respect de ses clauses.', en: 'Adherence to its clauses.' } },
    ],
    termination: [
      { n: 4, title: { ar: 'حالات إنهاء العقد', fr: 'Cas de Fin de Contrat', en: 'Termination Cases' }, body: { ar: 'انتهاء المدة — قرار إداري — مخالفة الشروط.', fr: 'Expiration de la duree — Decision administrative — Violation des conditions.', en: 'Expiration of duration — Administrative decision — Violation of terms.' } },
    ],
  },
};

// =====================================================================
//  STATE MANAGEMENT
// =====================================================================
const STATE_KEY = 'smart-hr-state-v5';
const DEFAULT_STATE = {
  language: 'ar',
  theme: 'light',
  user: null,
  selectedService: null,
  activeTab: 'services',
  adminTab: 'requests',
  adminFilter: 'all',
};
let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : { ...DEFAULT_STATE };
  } catch { return { ...DEFAULT_STATE }; }
}

function saveState() {
  try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch {}
}

function t(key) {
  return (I18N[state.language] || I18N.ar)[key] ?? key;
}

// =====================================================================
//  THEME & LANGUAGE
// =====================================================================
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.querySelector('.theme-icon');
  if (icon) icon.textContent = theme === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19';
}

function applyLanguage(lang) {
  state.language = lang;
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  updateLiveTime();
  if (state.user) renderDashboard();
}

// =====================================================================
//  LIVE TIME
// =====================================================================
function updateLiveTime() {
  const el = document.getElementById('liveTime');
  if (!el) return;
  const now = new Date();
  const locale = { ar: 'ar-DZ', fr: 'fr-FR', en: 'en-US' }[state.language] || 'ar-DZ';
  el.textContent = `${now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit' })} - ${now.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' })}`;
}
setInterval(updateLiveTime, 1000);

// =====================================================================
//  ROUTING
// =====================================================================
function showPage(name) {
  console.log('[App] Showing page:', name);
  document.querySelectorAll('.page').forEach(p => { p.hidden = p.dataset.page !== name; });
  if (name === 'login') {
    const badge = document.getElementById('loginServiceBadge');
    if (badge && state.selectedService) badge.textContent = t('service.' + state.selectedService);
  }
  if (name === 'dashboard') {
    renderDashboard();
    updateSidebarProfile();
    initNotifications();
  }
  if (name === 'home' || name === 'login' || name === 'staff-login') {
    const bellWrap = document.getElementById('notifBell');
    if (bellWrap) bellWrap.hidden = true;
  }
}

// =====================================================================
//  SVG HELPERS
// =====================================================================
function svg(path) { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${path}</svg>`; }
const ICONS = {
  file:    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  msg:     '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  book:    '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  shield:  '<path d="M12 1L3 5v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V5z"/>',
  lock:    '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  chev:    '<path d="M6 9l6 6 6-6"/>',
  inbox:   '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  bell:    '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  archive: '<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>',
  trash:   '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>',
  qr:      '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="3" height="3"/>',
  card:    '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 8h2M15 12h2"/><path d="M7 16h10"/>',
};

function emptyState(iconKey, title, sub) {
  return `<div class="empty"><div class="empty-icon">${svg(ICONS[iconKey] || ICONS.file)}</div><h4>${title}</h4><p>${sub}</p></div>`;
}

// =====================================================================
//  DATE / TIME HELPERS
// =====================================================================
function nowDate() {
  const locale = { ar: 'ar-DZ', fr: 'fr-FR', en: 'en-US' }[state.language] || 'ar-DZ';
  return new Date().toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
}
// Extract a human-readable display name from email or stored name
function friendlyName(nameOrEmail) {
  if (!nameOrEmail) return '';
  // If it contains @ it's likely an email — take the part before @
  if (nameOrEmail.includes('@')) {
    return nameOrEmail.split('@')[0].replace(/[._\-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }
  return nameOrEmail;
}

function nowTime() {
  const locale = { ar: 'ar-DZ', fr: 'fr-FR', en: 'en-US' }[state.language] || 'ar-DZ';
  return new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', hour12: false });
}
function escapeHtml(text) { const d = document.createElement('div'); d.textContent = String(text); return d.innerHTML; }
function scrollToBottom(el) { requestAnimationFrame(() => { el.scrollTop = el.scrollHeight; }); }

function getStatusLabel(s) { return t('status.' + s) || s; }

// =====================================================================
//  AUTHENTICATION - FIREBASE
// =====================================================================
async function doLogin(role, service, email, password, isStaff = false) {
  console.log('[App] doLogin called:', { role, service, email, isStaff });
  
  // Show loading
  const loadingEl = document.getElementById(isStaff ? 'staffLoginLoading' : 'loginLoading');
  const errorEl = document.getElementById(isStaff ? 'staffLoginError' : 'loginError');
  const submitBtn = document.getElementById(isStaff ? 'staffLoginBtn' : 'loginBtn');
  
  if (loadingEl) loadingEl.hidden = false;
  if (errorEl) errorEl.hidden = true;
  if (submitBtn) submitBtn.disabled = true;
  
  try {
    const result = await loginUser(email, password);
    console.log('[App] Login result:', result);
    
    if (result.success) {
      // Login successful
      state.user = {
        uid: result.user.uid,
        email: result.user.email,
        name: result.user.name || result.user.email,
        role: result.user.role || (isStaff ? 'staff' : 'user'),
        service: result.user.service || service,
        position: result.user.position || '',
        department: result.user.department || '',
        photoURL: result.user.photoURL || null,
        qrCode: result.user.qrCode || generateQRCode(result.user.uid),
        permissions: result.user.permissions || []
      };
      state.selectedService = result.user.service || service;
      state.activeTab = state.user.role === 'guest' ? 'laws' : state.user.role === 'staff' ? 'admin' : 'services';
      saveState();
      
      showToast(t('login.success'), 'success');
      
      // Check if profile is complete (name is email → prompt for real name)
      const needsProfile = !result.user.name || result.user.name === result.user.email || result.user.name.includes('@');
      if (needsProfile) {
        showPage('dashboard');
        setTimeout(() => openProfileSetupModal(), 300);
      } else {
        console.log('[App] Navigating to dashboard...');
        showPage('dashboard');
      }
      
    } else {
      // Login failed
      console.log('[App] Login failed:', result.errorMessage);
      if (errorEl) {
        errorEl.textContent = result.errorMessage;
        errorEl.hidden = false;
      }
    }
  } catch (error) {
    console.error('[App] Login error:', error);
    if (errorEl) {
      errorEl.textContent = 'حدث خطأ غير متوقع';
      errorEl.hidden = false;
    }
  } finally {
    if (loadingEl) loadingEl.hidden = true;
    if (submitBtn) submitBtn.disabled = false;
  }
}

function doGuestLogin() {
  console.log('[App] Guest login');
  state.user = { role: 'guest', service: null, email: '', name: 'ضيف' };
  state.activeTab = 'laws';
  saveState();
  showPage('dashboard');
}

async function doLogout() {
  console.log('[App] Logging out');
  await logoutUser();
  state.user = null;
  state.selectedService = null;
  state.activeTab = 'services';
  saveState();
  showPage('home');
}

function generateQRCode(uid) {
  return `QR_${uid}_${Date.now()}`;
}

// =====================================================================
//  PROFILE SETUP MODAL
// =====================================================================
window.openProfileSetupModal = async function openProfileSetupModal() {
  const modal = document.getElementById('profileSetupModal');
  if (!modal) return;
  const u = state.user;

  // Pre-fill basic fields
  const nameInput = document.getElementById('profileSetupName');
  const posInput = document.getElementById('profileSetupPosition');
  const deptSelect = document.getElementById('profileSetupDept');
  const rankInput = document.getElementById('profileSetupRank');
  const phoneInput = document.getElementById('profileSetupPhone');
  const hireDateInput = document.getElementById('profileSetupHireDate');
  const installDateInput = document.getElementById('profileSetupInstallDate');
  const empNumInput = document.getElementById('profileSetupEmployeeNum');

  if (nameInput && u?.name && !u.name.includes('@')) nameInput.value = u.name;
  if (deptSelect && u?.service) deptSelect.value = u.service;
  if (posInput && u?.position) posInput.value = u.position;

  // Fetch latest profile from Firestore for extended fields
  try {
    const result = await getUserProfile(u.uid);
    if (result.success) {
      const p = result.data;
      if (rankInput) rankInput.value = p.rank || u.rank || '';
      if (phoneInput) phoneInput.value = p.phone || u.phone || '';
      if (hireDateInput) hireDateInput.value = p.hireDate || u.hireDate || '';
      if (installDateInput) installDateInput.value = p.installDate || u.installDate || '';
      if (empNumInput) empNumInput.value = p.employeeNum || u.employeeNum || '';
    }
  } catch {}

  modal.style.display = 'flex';
}

window.closeProfileSetupModal = function() {
  const modal = document.getElementById('profileSetupModal');
  if (modal) modal.style.display = 'none';
};

window.saveProfileSetup = async function(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.profileName.value.trim();
  const position = form.profilePosition.value.trim();
  const dept = form.profileDept.value;
  if (!name) { showToast('الاسم مطلوب', 'warning'); return; }

  const data = { name, position };
  if (dept) data.service = dept;

  const phone = form.profilePhone?.value.trim();
  const rank = form.profileRank?.value.trim();
  const hireDate = form.profileHireDate?.value;
  const installDate = form.profileInstallDate?.value;
  const employeeNum = form.profileEmployeeNum?.value.trim();
  if (phone) data.phone = phone;
  if (rank) data.rank = rank;
  if (hireDate) data.hireDate = hireDate;
  if (installDate) data.installDate = installDate;
  if (employeeNum) data.employeeNum = employeeNum;

  const result = await updateUserData(state.user.uid, data);
  if (result.success) {
    Object.assign(state.user, data);
    saveState();
    updateSidebarProfile();
    showToast('✅ تم حفظ بياناتك بنجاح', 'success');
    closeProfileSetupModal();
    renderDashboard();
  } else {
    showToast('تعذر حفظ البيانات: ' + result.error, 'error');
  }
};

// =====================================================================
//  SIDEBAR PROFILE
// =====================================================================
function updateSidebarProfile() {
  const profileSection = document.getElementById('sidebarProfile');
  const svcLabel = document.getElementById('sidebarUserService');
  
  if (!state.user) {
    if (profileSection) profileSection.hidden = true;
    return;
  }
  
  if (profileSection) {
    profileSection.hidden = state.user.role === 'guest';
  }
  
  const profileName = document.getElementById('profileName');
  const profileRole = document.getElementById('profileRole');
  const profileInitial = document.getElementById('profileInitial');
  
  const displayName = friendlyName(state.user.name || state.user.email || '');
  if (profileName) profileName.textContent = displayName || state.user.email;
  if (profileRole) profileRole.textContent = state.user.position || t('service.' + state.user.service);
  
  // Show photo in sidebar if available
  const avatarImg = document.getElementById('profileAvatarImg');
  if (avatarImg && profileInitial) {
    if (state.user.photoURL) {
      avatarImg.src = state.user.photoURL;
      avatarImg.style.display = 'block';
      profileInitial.style.display = 'none';
    } else {
      avatarImg.style.display = 'none';
      profileInitial.style.display = 'flex';
      profileInitial.textContent = (displayName || 'م').charAt(0).toUpperCase();
    }
  } else if (profileInitial) {
    profileInitial.textContent = (displayName || 'م').charAt(0).toUpperCase();
  }
  
  if (svcLabel) {
    if (state.user.role === 'guest') svcLabel.textContent = t('home.guestBtn');
    else if (state.user.role === 'staff') svcLabel.textContent = t('staff.badge');
    else if (state.user.service) svcLabel.textContent = t('service.' + state.user.service);
    else svcLabel.textContent = '';
  }
  
  // Show/hide admin navigation
  const adminBtn = document.getElementById('adminNavBtn');
  const attendanceBtn = document.getElementById('attendanceNavBtn');
  const docsBtn = document.getElementById('documentsNavBtn');
  if (adminBtn) adminBtn.hidden = state.user.role !== 'staff';
  if (attendanceBtn) attendanceBtn.hidden = state.user.role !== 'staff';
  // Documents tab only visible for staff/admin
  if (docsBtn) docsBtn.hidden = state.user.role !== 'staff';
}

// =====================================================================
//  DASHBOARD
// =====================================================================
function renderDashboard() {
  const u = state.user;
  if (!u) return;
  
  updateSidebarProfile();
  
  document.querySelectorAll('.side-link').forEach(b => b.classList.toggle('active', b.dataset.tab === state.activeTab));
  document.querySelectorAll('#sideNav [data-i18n], #logoutBtn [data-i18n], .sidebar-brand [data-i18n]')
    .forEach(el => { el.textContent = t(el.dataset.i18n); });
  
  const main = document.getElementById('dashContent');
  if (!main) return;
  
  // Guests only see laws
  if (u.role === 'guest' && !['laws', 'learning'].includes(state.activeTab)) {
    main.innerHTML = `
      <h2 class="dash-h1">${t('tabs.' + state.activeTab)}</h2>
      <p class="dash-sub">${t('tabs.' + state.activeTab + 'Sub')}</p>
      <div class="panel">${emptyState('lock', t('empty.guest.title'), t('empty.guest.sub'))}</div>`;
    return;
  }
  
  switch (state.activeTab) {
    case 'services': renderServices(main); break;
    case 'messages': renderMessages(main); break;
    case 'laws': renderLaws(main); break;
    case 'learning': renderLearning(main); break;
    case 'documents': renderDocuments(main); break;
    case 'card': renderEmployeeCard(main); break;
    case 'admin': renderAdmin(main); break;
    case 'attendance': renderAttendance(main); break;
    default: renderServices(main);
  }
}

// =====================================================================
//  SERVICES TAB
// =====================================================================
const SERVICE_CATEGORIES = [
  { id: 'leaves', icon: '\uD83C\uDFD6\uFE0F', titleKey: 'svc.leaves.cat', tone: 'blue', items: [
    { id: 'leave_annual', icon: '\uD83D\uDCC5', titleKey: 'svc.leave_annual.title', descKey: 'svc.leave_annual.desc' },
    { id: 'leave_sick', icon: '\uD83C\uDFE5', titleKey: 'svc.leave_sick.title', descKey: 'svc.leave_sick.desc' },
    { id: 'leave_special', icon: '\u2B50', titleKey: 'svc.leave_special.title', descKey: 'svc.leave_special.desc' },
  ]},
  { id: 'certs', icon: '\uD83D\uDCC4', titleKey: 'svc.certs.cat', tone: 'green', items: [
    { id: 'cert_work', icon: '\uD83D\uDCCB', titleKey: 'svc.cert_work.title', descKey: 'svc.cert_work.desc' },
    { id: 'cert_salary', icon: '\uD83D\uDCB0', titleKey: 'svc.cert_salary.title', descKey: 'svc.cert_salary.desc' },
    { id: 'cert_exp', icon: '\uD83C\uDF93', titleKey: 'svc.cert_exp.title', descKey: 'svc.cert_exp.desc' },
  ]},
  { id: 'admin_req', icon: '\u2753', titleKey: 'svc.admin.cat', tone: 'amber', items: [
    { id: 'inquiry', icon: '\uD83D\uDCAC', titleKey: 'svc.inquiry.title', descKey: 'svc.inquiry.desc' },
    { id: 'update_data', icon: '\u270F\uFE0F', titleKey: 'svc.update_data.title', descKey: 'svc.update_data.desc' },
    { id: 'retirement', icon: '\uD83C\uDFE0', titleKey: 'svc.retirement.title', descKey: 'svc.retirement.desc' },
    { id: 'contract_renewal', icon: '\uD83D\uDCDD', titleKey: 'svc.contract_renewal.title', descKey: 'svc.contract_renewal.desc' },
  ]},
];

async function renderServices(host) {
  const myReqs = state.user?.uid ? await getUserRequests(state.user.uid) : [];
  
  const myReqsHTML = myReqs.length > 0 ? `
    <div class="panel">
      <h3 class="requests-track-title">${t('svc.myRequests')}</h3>
      <div class="requests-list">
        ${myReqs.map(r => `
          <div class="request-item">
            <div class="request-item-icon">${r.icon}</div>
            <div class="request-item-info">
              <strong>${escapeHtml(r.title)}</strong>
              <span class="request-item-date">${formatDate(r.createdAt)}</span>
            </div>
            <span class="request-badge badge-${r.status}">${getStatusLabel(r.status)}</span>
            <button class="req-delete-btn" data-del-id="${r.id}" title="${t('admin.delete')}">
              ${svg(ICONS.trash)}
            </button>
          </div>`).join('')}
      </div>
    </div>` : `<div class="panel">${emptyState('inbox', t('empty.myRequests.title'), t('empty.myRequests.sub'))}</div>`;

  const catsHTML = SERVICE_CATEGORIES.map(cat => `
    <div class="service-category">
      <div class="service-category-head">
        <span class="service-cat-icon">${cat.icon}</span>
        <h3 class="service-cat-title">${t(cat.titleKey)}</h3>
      </div>
      <div class="service-items-grid">
        ${cat.items.map(item => `
          <button class="service-item-card tone-${cat.tone}"
            data-svc-id="${item.id}" data-svc-title="${escapeHtml(t(item.titleKey))}" data-svc-icon="${item.icon}">
            <div class="service-item-icon">${item.icon}</div>
            <div class="service-item-body">
              <strong>${t(item.titleKey)}</strong>
              <span>${t(item.descKey)}</span>
            </div>
            <div class="service-item-arrow">${svg('<path d="M9 18l-6-6 6-6"/>')}</div>
          </button>`).join('')}
      </div>
    </div>`).join('');

  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.services')}</h2>
    <p class="dash-sub">${t('tabs.servicesSub')}</p>
    ${myReqsHTML}
    <div class="services-categories">${catsHTML}</div>
    <div class="service-modal" id="svcModal" hidden>
      <div class="service-modal-overlay" id="svcOverlay"></div>
      <div class="service-modal-box">
        <div class="service-modal-header">
          <span class="modal-icon" id="svcModalIcon"></span>
          <h3 id="svcModalTitle"></h3>
          <button class="modal-close" id="svcModalClose">\u2715</button>
        </div>
        <form class="service-modal-form" id="svcForm" autocomplete="off">
          <label>
            <span>${t('svc.modal.details')}</span>
            <textarea name="details" rows="4" placeholder="${t('svc.modal.detailsPlh')}" required></textarea>
          </label>
          <label>
            <span>${t('svc.modal.urgency')}</span>
            <select name="urgency">
              <option value="normal">${t('svc.modal.normal')}</option>
              <option value="urgent">${t('svc.modal.urgent')}</option>
            </select>
          </label>
          <button type="submit" class="btn-primary">${t('svc.modal.submit')}</button>
        </form>
      </div>
    </div>`;

  // Delete request handler
  host.querySelectorAll('[data-del-id]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const ok = await showConfirm('حذف الطلب', 'هل تريد أرشفة هذا الطلب وحذفه من القائمة؟');
      if (!ok) return;
      await archiveRequest(btn.dataset.delId);
      renderServices(host);
    });
  });

  // Open service modal
  host.querySelectorAll('[data-svc-id]').forEach(btn => {
    btn.addEventListener('click', () => openServiceModal(host, btn.dataset.svcTitle, btn.dataset.svcIcon));
  });
}

function openServiceModal(host, title, icon) {
  const modal = host.querySelector('#svcModal');
  const overlay = host.querySelector('#svcOverlay');
  const closeBtn = host.querySelector('#svcModalClose');
  const form = host.querySelector('#svcForm');
  
  host.querySelector('#svcModalIcon').textContent = icon;
  host.querySelector('#svcModalTitle').textContent = title;
  modal.hidden = false;
  
  const close = () => { modal.hidden = true; form.reset(); };
  overlay.onclick = close;
  closeBtn.onclick = close;
  
  form.onsubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    
    await addRequest({
      userId: state.user?.uid || '',
      userName: friendlyName(state.user?.name || state.user?.email || ''),
      userEmail: state.user?.email || '',
      userService: state.user?.service || '',
      title,
      icon,
      details: fd.get('details'),
      urgency: fd.get('urgency'),
    });
    
    close();
    showToast(t('svc.toast'), 'success');
    renderServices(host);
  };
}

// =====================================================================
//  MESSAGES TAB — WhatsApp Style
// =====================================================================
let _chatUnsubscribe = null;
let _editingMsgId = null;

function renderMessages(host) {
  const userId = state.user?.uid || 'user';
  const userName = friendlyName(state.user?.name || state.user?.email || 'مستخدم');
  const userService = state.user?.service || '';
  const userPhoto = state.user?.photoURL || '';
  const userDept = userService ? t('service.' + userService) : '';
  const userPos = state.user?.position || '';

  host.innerHTML = `
    <div class="wa-wrap">
      <div class="wa-sidebar">
        <div class="wa-sidebar-head">
          <div class="wa-me-avatar">${userPhoto ? `<img src="${escapeHtml(userPhoto)}" class="wa-avatar-img">` : `<div class="wa-avatar-letter" style="background:var(--primary,#6366f1)">${userName.charAt(0).toUpperCase()}</div>`}</div>
          <div class="wa-me-info">
            <div class="wa-me-name">${escapeHtml(userName)}</div>
            <div class="wa-me-dept">${escapeHtml(userDept || userPos)}</div>
          </div>
        </div>
        <div class="wa-contacts">
          <div class="wa-contact wa-active">
            <div class="wa-contact-avatar" style="background:linear-gradient(135deg,#1a1a2e,#0f3460);font-size:22px;display:flex;align-items:center;justify-content:center;">🏛️</div>
            <div class="wa-contact-body">
              <div class="wa-contact-name">${t('chat.adminName')}</div>
              <div class="wa-contact-last">${t('chat.adminDesc')}</div>
            </div>
            <div class="wa-online-badge"></div>
          </div>
        </div>
      </div>

      <div class="wa-main">
        <div class="wa-header">
          <div class="wa-header-avatar" style="background:linear-gradient(135deg,#1a1a2e,#0f3460);font-size:22px;display:flex;align-items:center;justify-content:center;">🏛️</div>
          <div class="wa-header-info">
            <div class="wa-header-name">${t('chat.adminName')}</div>
            <div class="wa-header-status">● ${t('chat.online')}</div>
          </div>
        </div>

        <div class="wa-messages" id="chatMsgs">
          <div style="text-align:center;padding:48px 20px;color:var(--muted);">
            <div class="spinner" style="margin:0 auto 12px;"></div>جاري تحميل الرسائل...
          </div>
        </div>

        <div id="editBar" class="wa-edit-bar" hidden>
          <span>✏️ تعديل الرسالة</span>
          <button onclick="cancelEdit()">✕ إلغاء</button>
        </div>

        <div class="wa-input-area">
          <label class="wa-attach" title="إرفاق ملف">
            📎
            <input type="file" id="chatFileInput" accept="image/*,.pdf,.doc,.docx,.xls,.xlsx" hidden>
          </label>
          <textarea id="chatInput" class="wa-input" rows="1" placeholder="${t('chat.inputPlh')}" maxlength="2000"></textarea>
          <button class="wa-send" id="chatSend" type="button">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    </div>`;

  const box = host.querySelector('#chatMsgs');
  const input = host.querySelector('#chatInput');
  const sendBtn = host.querySelector('#chatSend');
  const fileInput = host.querySelector('#chatFileInput');
  const editBar = host.querySelector('#editBar');

  function msgTime(msg) {
    if (!msg.createdAt) return nowTime();
    try {
      const d = msg.createdAt.toDate ? msg.createdAt.toDate() : new Date(msg.createdAt);
      return d.toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit', hour12: false });
    } catch { return nowTime(); }
  }

  function buildMsgHTML(msg) {
    const isSent = msg.fromUserId === userId;
    const senderName = isSent ? userName : (friendlyName(msg.fromUserName) || t('chat.adminName'));
    const senderExtra = (isSent && userDept) ? ` · ${userDept}` : (msg.fromUserService ? ` · ${t('service.' + msg.fromUserService)}` : '');
    const photo = isSent ? userPhoto : (msg.fromUserPhoto || '');
    const avatarBg = isSent ? 'var(--primary,#6366f1)' : '#10b981';
    const initial = senderName.charAt(0).toUpperCase();
    const avatarHTML = photo
      ? `<img src="${escapeHtml(photo)}" class="wa-msg-avatar">`
      : `<div class="wa-msg-avatar" style="background:${avatarBg};color:#fff;font-weight:800;font-size:15px;display:flex;align-items:center;justify-content:center;">${initial}</div>`;
    const timeStr = msgTime(msg);
    const editedBadge = msg.edited ? `<span class="wa-edited">معدّل</span>` : '';

    let contentHTML = '';
    if (msg.file) {
      const f = msg.file;
      if (f.type && f.type.startsWith('image/')) {
        contentHTML = `<a href="${escapeHtml(f.url)}" target="_blank"><img src="${escapeHtml(f.url)}" class="wa-file-img" alt="${escapeHtml(f.name)}"></a>`;
      } else {
        const ext = f.name?.split('.').pop()?.toUpperCase() || 'FILE';
        contentHTML = `<a href="${escapeHtml(f.url)}" target="_blank" class="wa-file-attachment"><span class="wa-file-icon">${ext === 'PDF' ? '📄' : ext === 'DOC' || ext === 'DOCX' ? '📝' : '📎'}</span><span class="wa-file-name">${escapeHtml(f.name)}</span></a>`;
      }
      if (msg.text) contentHTML += `<div class="wa-msg-text-inner">${escapeHtml(msg.text)}</div>`;
    } else {
      contentHTML = `<div class="wa-msg-text-inner">${escapeHtml(msg.text || '')}</div>`;
    }

    const actionsHTML = isSent ? `
      <div class="wa-msg-actions">
        <button class="wa-act-btn" data-edit-id="${msg.id}" data-edit-text="${escapeHtml(msg.text || '')}" title="تعديل">✏️</button>
        <button class="wa-act-btn" data-del-id="${msg.id}" title="حذف">🗑️</button>
      </div>` : `
      <div class="wa-msg-actions">
        <button class="wa-act-btn" data-del-id="${msg.id}" title="حذف">🗑️</button>
      </div>`;

    return `
      <div class="wa-msg ${isSent ? 'wa-sent' : 'wa-recv'}" data-msg-id="${msg.id}">
        ${avatarHTML}
        <div class="wa-msg-body">
          <div class="wa-msg-sender">${escapeHtml(senderName)}${senderExtra}</div>
          <div class="wa-bubble ${isSent ? 'wa-bubble-sent' : 'wa-bubble-recv'}">
            ${contentHTML}
            <div class="wa-msg-foot">
              ${editedBadge}
              <span class="wa-time">${timeStr}</span>
              ${isSent ? '<span class="wa-ticks">✓✓</span>' : ''}
            </div>
          </div>
          ${actionsHTML}
        </div>
      </div>`;
  }

  function bindMsgActions() {
    box.querySelectorAll('[data-del-id]').forEach(btn => {
      btn.onclick = async (e) => {
        e.stopPropagation();
        const ok = await showConfirm('حذف الرسالة', 'هل تريد حذف هذه الرسالة نهائياً؟');
        if (!ok) return;
        await deleteMessage(btn.dataset.delId);
      };
    });
    box.querySelectorAll('[data-edit-id]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        _editingMsgId = btn.dataset.editId;
        input.value = btn.dataset.editText || '';
        input.focus();
        editBar.hidden = false;
        input.style.height = 'auto';
        input.style.height = Math.min(input.scrollHeight, 120) + 'px';
      };
    });
  }

  window.cancelEdit = function() {
    _editingMsgId = null;
    input.value = '';
    input.style.height = 'auto';
    if (editBar) editBar.hidden = true;
  };

  if (_chatUnsubscribe) { try { _chatUnsubscribe(); } catch {} _chatUnsubscribe = null; }

  try {
    _chatUnsubscribe = onMessagesUpdate(userId, 'admin', (messages) => {
      box.innerHTML = '';
      if (messages.length === 0) {
        box.innerHTML = `<div class="wa-empty"><div style="font-size:64px;margin-bottom:12px;">💬</div><p>ابدأ المحادثة مع الإدارة</p></div>`;
      } else {
        messages.forEach(msg => box.insertAdjacentHTML('beforeend', buildMsgHTML(msg)));
        scrollToBottom(box);
        bindMsgActions();
      }
    });
  } catch(e) {
    box.innerHTML = `<div class="wa-empty"><div style="font-size:48px;">⚠️</div><p>تعذر تحميل الرسائل</p></div>`;
  }

  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 120) + 'px';
  });

  async function send() {
    const text = input.value.trim();
    if (!text && !_editingMsgId) return;

    if (_editingMsgId) {
      if (!text) return;
      await editMessage(_editingMsgId, text);
      window.cancelEdit();
      return;
    }

    input.value = '';
    input.style.height = 'auto';
    sendBtn.disabled = true;
    try {
      await sendMessage(userId, 'admin', text, userName, userService, userPhoto);
    } catch(e) {
      showToast('تعذر إرسال الرسالة', 'error');
    }
    sendBtn.disabled = false;
  }

  fileInput?.addEventListener('change', async () => {
    const file = fileInput.files[0];
    if (!file) return;
    showToast('جاري إرسال الملف...', 'info');
    let fileUrl = null;
    // Try Firebase Storage first
    const storageResult = await uploadFile(`chat/${userId}/${Date.now()}_${file.name}`, file);
    if (storageResult.success) {
      fileUrl = storageResult.url;
    } else if (file.type.startsWith('image/') || file.size <= 900 * 1024) {
      // Base64 fallback for images or files < 900KB
      const reader = new FileReader();
      fileUrl = await new Promise(r => { reader.onload = e => r(e.target.result); reader.readAsDataURL(file); });
    } else {
      showToast('الملف كبير جداً، الحد الأقصى 900KB', 'error');
      fileInput.value = ''; return;
    }
    await sendMessageWithFile(userId, 'admin', input.value.trim(), userName, userService, userPhoto, {
      url: fileUrl, name: file.name, type: file.type, path: null
    });
    input.value = '';
    showToast('✅ تم إرسال الملف', 'success');
    fileInput.value = '';
  });

  sendBtn.addEventListener('click', send);
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
}

// =====================================================================
//  LAWS TAB
// =====================================================================
function renderLaws(host) {
  const u = state.user;
  const keys = (u.role === 'user' && u.service) ? [u.service] : ['professors', 'admin', 'contractors'];
  
  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.laws')}</h2>
    <p class="dash-sub">${t('tabs.lawsSub')}</p>
    ${keys.map(lawCategory).join('')}`;
  
  host.querySelectorAll('.law-section-head').forEach(h => 
    h.addEventListener('click', () => h.parentElement.classList.toggle('open'))
  );
}

function lawCategory(key) {
  const law = LAWS[key];
  const lang = state.language;
  
  let blocks = articleSection('rights', t('law.rights'), law.rights, lang);
  blocks += articleSection('duties', t('law.duties'), law.duties, lang);
  
  if (law.sanctions) {
    const items = law.sanctions[lang] || law.sanctions.ar;
    blocks += `
      <div class="law-section">
        <button class="law-section-head law-section-sanctions">
          <span>\u2696\uFE0F ${t('law.sanctions')}</span>
          <span class="law-count">${items.length}</span>
          <span class="chev">${svg(ICONS.chev)}</span>
        </button>
        <div class="law-articles">
          ${items.map((s, i) => `
            <div class="law-article">
              <div class="law-article-meta">
                <span class="law-article-num">${i + 1}</span>
                <span class="law-article-title">${s}</span>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }
  
  if (law.termination) {
    blocks += articleSection('sanctions', t('law.termination'), law.termination, lang);
  }
  
  return `
    <div class="law-cat law-cat-${law.tone}">
      <div class="law-cat-head">
        <div class="law-cat-icon">${svg(ICONS.book)}</div>
        <div class="law-cat-info">
          <h3>${law.title[lang]}</h3>
          <span class="law-source">${t('law.source')}: ${law.source[lang]}</span>
        </div>
      </div>
      <div class="law-definition">
        <strong>${t('law.definition')}</strong>
        ${law.definition[lang]}
      </div>
      ${blocks}
    </div>`;
}

function articleSection(kind, label, articles, lang) {
  const cls = { rights: 'law-section-rights', duties: 'law-section-duties' }[kind] || 'law-section-sanctions';
  const sym = { rights: '\uD83D\uDFE2', duties: '\uD83D\uDD34' }[kind] || '\u2696\uFE0F';
  
  return `
    <div class="law-section">
      <button class="law-section-head ${cls}">
        <span>${sym} ${label}</span>
        <span class="law-count">${articles.length}</span>
        <span class="chev">${svg(ICONS.chev)}</span>
      </button>
      <div class="law-articles">
        ${articles.map(a => `
          <div class="law-article">
            <div class="law-article-meta">
              <span class="law-article-num">${t('law.article')} ${a.n}</span>
              <span class="law-article-title">${a.title[lang]}</span>
            </div>
            <div class="law-article-body">${a.body[lang]}</div>
          </div>`).join('')}
      </div>
    </div>`;
}

// =====================================================================
//  LEARNING TAB - Training courses managed by admin only
// =====================================================================
async function renderLearning(host) {
  const isAdmin = state.user?.role === 'staff';
  
  // Fetch training courses from Firestore
  let courses = [];
  try {
    courses = await getTrainingVideos() || [];
  } catch (e) {
    console.log('[App] Error loading courses:', e);
  }
  
  // Admin controls for adding courses
  const adminControls = isAdmin ? `
    <div class="admin-learning-controls">
      <button class="btn-primary" onclick="openAddCourseModal()">
        ${svg(ICONS.file)} إضافة دورة تكوينية
      </button>
    </div>` : '';
  
  // Render courses or empty state
  const coursesHTML = courses.length > 0 ? `
    <div class="learning-grid">
      ${courses.map(course => `
        <div class="learning-card" data-course-id="${course.id}">
          <div class="learning-thumbnail">
            ${course.videoUrl ? `
              <iframe 
                src="${getYouTubeEmbedUrl(course.videoUrl)}" 
                title="${escapeHtml(course.title)}"
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
              </iframe>` : `
              <div class="thumbnail-placeholder">
                ${svg(ICONS.book)}
              </div>`}
          </div>
          <div class="learning-info">
            <h3>${escapeHtml(course.title)}</h3>
            <p>${escapeHtml(course.description || '')}</p>
            <span class="learning-date">${formatDate(course.createdAt)}</span>
            ${isAdmin ? `
              <div class="learning-actions">
                <button class="btn-small btn-edit" onclick="editCourse('${course.id}')">تعديل</button>
                <button class="btn-small btn-delete" onclick="deleteCourse('${course.id}')">حذف</button>
              </div>` : ''}
          </div>
        </div>
      `).join('')}
    </div>` : `
    <div class="panel">
      ${emptyState('book', t('empty.learning.title'), t('empty.learning.sub'))}
    </div>`;
  
  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.learning')}</h2>
    <p class="dash-sub">${t('tabs.learningSub')}</p>
    ${adminControls}
    ${coursesHTML}
    
    <!-- Add/Edit Course Modal -->
    <div class="course-modal" id="courseModal" hidden>
      <div class="course-modal-overlay" onclick="closeCourseModal()"></div>
      <div class="course-modal-box">
        <div class="course-modal-header">
          <h3 id="courseModalTitle">إضافة دورة تكوينية</h3>
          <button class="modal-close" onclick="closeCourseModal()">×</button>
        </div>
        <form class="course-modal-form" id="courseForm" onsubmit="saveCourse(event)">
          <input type="hidden" name="courseId" id="courseIdInput">
          <label>
            <span>عنوان الدورة</span>
            <input type="text" name="title" id="courseTitleInput" required placeholder="أدخل عنوان الدورة">
          </label>
          <label>
            <span>وصف الدورة</span>
            <textarea name="description" id="courseDescInput" rows="3" placeholder="وصف مختصر للدورة"></textarea>
          </label>
          <label>
            <span>رابط فيديو YouTube</span>
            <input type="url" name="videoUrl" id="courseVideoInput" placeholder="https://www.youtube.com/watch?v=...">
          </label>
          <button type="submit" class="btn-primary">حفظ الدورة</button>
        </form>
      </div>
    </div>`;
}

// Helper function to convert YouTube URL to embed URL
function getYouTubeEmbedUrl(url) {
  if (!url) return '';
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    return `https://www.youtube.com/embed/${match[2]}`;
  }
  return url;
}

// Course management functions (Admin only)
window.openAddCourseModal = function() {
  if (state.user?.role !== 'staff') return;
  document.getElementById('courseModal').hidden = false;
  document.getElementById('courseModalTitle').textContent = 'إضافة دورة تكوينية';
  document.getElementById('courseForm').reset();
  document.getElementById('courseIdInput').value = '';
};

window.closeCourseModal = function() {
  document.getElementById('courseModal').hidden = true;
};

window.editCourse = async function(courseId) {
  if (state.user?.role !== 'staff') return;
  const course = await getTrainingVideoById(courseId);
  if (!course) return;
  
  document.getElementById('courseModal').hidden = false;
  document.getElementById('courseModalTitle').textContent = 'تعديل الدورة';
  document.getElementById('courseIdInput').value = courseId;
  document.getElementById('courseTitleInput').value = course.title || '';
  document.getElementById('courseDescInput').value = course.description || '';
  document.getElementById('courseVideoInput').value = course.videoUrl || '';
};

window.saveCourse = async function(e) {
  e.preventDefault();
  if (state.user?.role !== 'staff') return;
  
  const form = e.target;
  const courseId = form.courseId.value;
  const data = {
    title: form.title.value,
    description: form.description.value,
    videoUrl: form.videoUrl.value,
    updatedBy: state.user.uid,
    updatedByName: friendlyName(state.user.name || state.user.email)
  };
  
  if (courseId) {
    await updateTrainingVideo(courseId, data);
    showToast('تم تحديث الدورة بنجاح', 'success');
  } else {
    await addTrainingVideo({
      ...data,
      createdBy: state.user.uid,
      createdByName: friendlyName(state.user.name || state.user.email)
    });
    showToast('تم إضافة الدورة بنجاح', 'success');
  }
  
  closeCourseModal();
  renderLearning(document.getElementById('dashContent'));
};

window.deleteCourse = async function(courseId) {
  if (state.user?.role !== 'staff') return;
  if (!(await showConfirm('حذف الدورة', 'هل تريد حذف هذه الدورة التكوينية نهائيًا؟'))) return;
  
  await deleteTrainingVideo(courseId);
  showToast('تم حذف الدورة', 'info');
  renderLearning(document.getElementById('dashContent'));
};

// =====================================================================
//  DOCUMENTS TAB  —  للإدارة فقط (رفع من Firebase Storage)
// =====================================================================
async function renderDocuments(host) {
  if (state.user?.role !== 'staff') {
    host.innerHTML = `
      <h2 class="dash-h1">${t('tabs.documents')}</h2>
      <p class="dash-sub">${t('tabs.documentsSub')}</p>
      <div class="panel">${emptyState('lock', 'هذا القسم للإدارة فقط', 'يمكن للإدارة فقط الوصول إلى قسم الوثائق')}</div>`;
    return;
  }

  const DEPT_TABS = [
    { key: 'all',          label: '📂 الكل' },
    { key: 'professors',   label: '🎓 الأساتذة' },
    { key: 'admin',        label: '🏢 الموظفون' },
    { key: 'contractors',  label: '🔧 الأعوان' },
    { key: 'management',   label: '🏛️ الإدارة' },
  ];
  const activeDept = state._docDept || 'all';

  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.documents')}</h2>
    <p class="dash-sub">رفع وإدارة الوثائق والنماذج الرسمية حسب المصلحة</p>

    <!-- Dept tabs -->
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;">
      ${DEPT_TABS.map(tab => `
        <button class="service-pill${activeDept === tab.key ? ' active' : ''}" data-dept="${tab.key}">${tab.label}</button>
      `).join('')}
    </div>

    <!-- Employee search + Issue document -->
    <div class="panel" style="margin-bottom:20px;">
      <div style="font-weight:700;margin-bottom:12px;font-size:15px;">🔍 إصدار وثيقة لموظف</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-start;">
        <div style="flex:1;min-width:200px;position:relative;">
          <input type="text" id="empSearchInput" placeholder="ابحث باسم الموظف..." autocomplete="off"
            style="width:100%;padding:10px 14px;border-radius:10px;border:1.5px solid var(--border);background:var(--surface);color:var(--text);font-family:Cairo,sans-serif;font-size:14px;box-sizing:border-box;">
          <div id="empSearchResults" style="position:absolute;top:100%;right:0;left:0;background:var(--card);border:1px solid var(--border);border-radius:10px;z-index:100;display:none;max-height:200px;overflow-y:auto;box-shadow:0 8px 24px rgba(0,0,0,0.12);"></div>
        </div>
        <button class="btn-primary" onclick="openIssueDocModal()" style="white-space:nowrap;">📄 إصدار وثيقة</button>
      </div>
      <div id="selectedEmpInfo" style="margin-top:12px;display:none;background:var(--surface);border-radius:10px;padding:12px 16px;border:1px solid var(--border);">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <div style="font-size:32px;width:48px;height:48px;background:var(--primary);color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;" id="selEmpInitial">م</div>
          <div>
            <div id="selEmpName" style="font-weight:800;font-size:15px;"></div>
            <div id="selEmpDetails" style="font-size:12px;color:var(--muted);"></div>
          </div>
          <button onclick="issueDocumentForSelected()" class="btn-primary" style="margin-right:auto;font-size:13px;padding:8px 16px;">طباعة / تحميل PDF</button>
        </div>
      </div>
    </div>

    <!-- Upload -->
    <div class="doc-toolbar" style="margin-bottom:16px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
      <label class="btn-primary doc-upload-btn" style="cursor:pointer;display:inline-flex;align-items:center;gap:8px;">
        📤 رفع وثيقة / نموذج
        <input type="file" id="docFileInput" accept=".pdf,.doc,.docx,.xls,.xlsx,image/*" hidden multiple>
      </label>
      <select id="docDeptSelect" style="padding:9px 14px;border-radius:10px;border:1.5px solid var(--border);background:var(--surface);color:var(--text);font-family:Cairo,sans-serif;font-size:13px;">
        <option value="professors">للأساتذة</option>
        <option value="admin">للموظفين</option>
        <option value="contractors">للأعوان</option>
        <option value="management">للإدارة</option>
        <option value="all">عام</option>
      </select>
    </div>

    <div id="docList" style="margin-top:4px;">
      <div style="text-align:center;padding:40px;"><div class="spinner" style="margin:0 auto;"></div></div>
    </div>`;

  // Tab switching
  host.querySelectorAll('[data-dept]').forEach(btn => {
    btn.addEventListener('click', () => {
      state._docDept = btn.dataset.dept;
      renderDocuments(host);
    });
  });

  await refreshDocList(host.querySelector('#docList'), activeDept);

  // Employee search
  let selectedEmp = null;
  const empInput = host.querySelector('#empSearchInput');
  const empResults = host.querySelector('#empSearchResults');
  const empInfoBox = host.querySelector('#selectedEmpInfo');

  let searchDebounce = null;
  empInput?.addEventListener('input', () => {
    clearTimeout(searchDebounce);
    const q = empInput.value.trim();
    if (q.length < 2) { empResults.style.display = 'none'; return; }
    searchDebounce = setTimeout(async () => {
      const users = await searchUsers(q);
      if (!users.length) { empResults.innerHTML = '<div style="padding:12px;color:var(--muted);font-family:Cairo,sans-serif;">لا توجد نتائج</div>'; empResults.style.display = 'block'; return; }
      empResults.innerHTML = users.map(u => `
        <div class="emp-search-item" data-uid="${u.uid}" style="padding:10px 14px;cursor:pointer;font-family:Cairo,sans-serif;font-size:14px;border-bottom:1px solid var(--border);">
          <div style="font-weight:700;">${escapeHtml(friendlyName(u.name) || u.email)}</div>
          <div style="font-size:12px;color:var(--muted);">${escapeHtml(u.position || '')} · ${escapeHtml(u.service ? t('service.' + u.service) : '')}</div>
        </div>`).join('');
      empResults.style.display = 'block';
      empResults.querySelectorAll('.emp-search-item').forEach(item => {
        item.addEventListener('click', () => {
          const u = users.find(x => x.uid === item.dataset.uid);
          if (!u) return;
          selectedEmp = u;
          empInput.value = friendlyName(u.name) || u.email;
          empResults.style.display = 'none';
          empInfoBox.style.display = 'block';
          host.querySelector('#selEmpInitial').textContent = (friendlyName(u.name) || 'م').charAt(0).toUpperCase();
          host.querySelector('#selEmpName').textContent = friendlyName(u.name) || u.email;
          host.querySelector('#selEmpDetails').textContent = [u.position, u.rank, t('service.' + u.service)].filter(Boolean).join(' · ');
        });
      });
    }, 300);
  });

  window.issueDocumentForSelected = function() {
    if (!selectedEmp) { showToast('اختر موظفاً أولاً', 'warning'); return; }
    const today = new Date().toLocaleDateString('ar-DZ', { year: 'numeric', month: 'long', day: 'numeric' });
    const adminName = friendlyName(state.user?.name || state.user?.email || 'الإدارة');
    const adminPosition = state.user?.position || '';
    const win = window.open('', '_blank');
    win.document.write(`<!DOCTYPE html><html lang="ar" dir="rtl">
      <head><meta charset="UTF-8"><title>شهادة عمل</title>
      <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;800&display=swap" rel="stylesheet">
      <style>*{box-sizing:border-box} body{font-family:'Cairo',sans-serif;direction:rtl;padding:48px 60px;max-width:800px;margin:0 auto;color:#111}
      .hdr{text-align:center;border-bottom:3px double #1a1a2e;padding-bottom:20px;margin-bottom:36px}
      .hdr p{margin:3px 0} .univ{font-size:19px;font-weight:800;color:#1a1a2e}
      .faculty{font-size:13px;color:#555} .doc-title{font-size:17px;font-weight:800;margin-top:12px;letter-spacing:1px}
      .body-text{font-size:16px;line-height:2.4;text-align:justify} strong{color:#1a1a2e}
      .footer{margin-top:80px;display:flex;justify-content:flex-end} .sig{text-align:center}
      .sig-name{font-weight:800;margin-top:8px} .sig-title{font-size:13px;color:#666}
      @media print{body{padding:32px 48px}}</style></head>
      <body>
      <div class="hdr">
        <p class="faculty">الجمهورية الجزائرية الديمقراطية الشعبية</p>
        <p class="faculty">وزارة التعليم العالي والبحث العلمي</p>
        <p class="univ">جامعة الجيلالي اليابس — سيدي بلعباس</p>
        <p class="faculty">كلية العلوم الدقيقة والمعلوماتية والرياضيات والإعلام الآلي</p>
        <p class="doc-title">— شهادة عمل —</p>
      </div>
      <div class="body-text">
        <p>يشهد المسؤول أدناه أن السيد/السيدة <strong>${escapeHtml(friendlyName(selectedEmp.name) || selectedEmp.email)}</strong>
        يشغل/تشغل منصب <strong>${escapeHtml(selectedEmp.position || '—')}</strong>
        في <strong>${escapeHtml(selectedEmp.service ? { professors: 'مصلحة الأساتذة الجامعيين', admin: 'مصلحة الموظفين الإداريين', contractors: 'مصلحة الأعوان المتعاقدين' }[selectedEmp.service] || selectedEmp.service : '—')}</strong>,
        وتسلّم هذه الوثيقة بناء على طلبه/طلبها لاستعمالها في ما يقتضيه القانون.</p>
        <p>تاريخ الإصدار: <strong>${today}</strong></p>
        ${selectedEmp.hireDate ? `<p>تاريخ أول توظيف: <strong>${escapeHtml(selectedEmp.hireDate)}</strong></p>` : ''}
        ${selectedEmp.rank ? `<p>الرتبة: <strong>${escapeHtml(selectedEmp.rank)}</strong></p>` : ''}
      </div>
      <div class="footer">
        <div class="sig">
          <div style="border-top:2px solid #111;width:200px;margin-bottom:8px;"></div>
          <div class="sig-name">${escapeHtml(adminName)}</div>
          <div class="sig-title">${escapeHtml(adminPosition)}</div>
        </div>
      </div>
      <script>window.onload=()=>window.print()<\/script>
      </body></html>`);
    win.document.close();
    showToast('تم فتح نافذة الطباعة ✓', 'success');
  };

  host.querySelector('#docFileInput')?.addEventListener('change', async (e) => {
    const files = Array.from(e.target.files);
    const dept = host.querySelector('#docDeptSelect')?.value || 'all';
    if (!files.length) return;
    for (const file of files) {
      showToast(`جاري رفع ${file.name}...`, 'info');
      const path = `documents/${dept}/${Date.now()}_${file.name}`;
      let fileUrl = null;
      const storageResult = await uploadFile(path, file);
      if (storageResult.success) {
        fileUrl = storageResult.url;
      } else if (file.type.startsWith('image/') || file.size <= 900 * 1024) {
        // Base64 fallback when Storage unavailable
        const reader = new FileReader();
        fileUrl = await new Promise(r => { reader.onload = ev => r(ev.target.result); reader.readAsDataURL(file); });
        showToast(`⚠️ ${file.name}: تم الحفظ محلياً (Storage غير متاح)`, 'warning');
      } else {
        showToast(`تعذر رفع ${file.name}: الملف كبير جداً أو Storage غير متاح`, 'error');
        continue;
      }
      const docResult = await addDocument({
        title: file.name.replace(/\.[^.]+$/, ''),
        fileName: file.name,
        fileType: file.type,
        fileUrl,
        filePath: storageResult.success ? path : null,
        dept,
        uploadedBy: state.user.uid,
        uploadedByName: friendlyName(state.user.name || state.user.email),
        uploadedByPosition: state.user.position || '',
        uploadedByService: state.user.service || 'management'
      });
      // Audit log
      await addAuditLog('upload_document', {
        requestTitle: file.name,
        targetService: dept
      }, {
        name: friendlyName(state.user.name || state.user.email) || 'الإدارة',
        position: state.user.position || '',
        service: state.user.service || 'management',
        uid: state.user.uid
      }).catch(() => {});
      showToast(`✅ تم رفع ${file.name}`, 'success');
    }
    e.target.value = '';
    // Refresh using current active dept (may have changed since render)
    const currentDept = state._docDept || 'all';
    await refreshDocList(host.querySelector('#docList'), currentDept);
  });
}

async function refreshDocList(listEl, deptFilter = 'all') {
  if (!listEl) return;
  const allDocs = await getDocuments();
  const docs = deptFilter === 'all' ? allDocs : allDocs.filter(d => d.dept === deptFilter || !d.dept);
  if (docs.length === 0) {
    listEl.innerHTML = `<div class="panel">${emptyState('file', 'لا توجد وثائق بعد', 'ارفع وثائق أو نماذج من الأزرار أعلاه')}</div>`;
    return;
  }
  const DEPT_LABEL = { professors: '🎓 الأساتذة', admin: '🏢 الموظفون', contractors: '🔧 الأعوان', management: '🏛️ الإدارة', all: '📂 عام' };
  listEl.innerHTML = `
    <div class="doc-list">
      ${docs.map(d => {
        const ext = (d.fileName || '').split('.').pop()?.toLowerCase() || '';
        const icon = ext === 'pdf' ? '📄' : ['doc','docx'].includes(ext) ? '📝' : ['xls','xlsx'].includes(ext) ? '📊' : ['png','jpg','jpeg','webp'].includes(ext) ? '🖼️' : '📎';
        const date = d.createdAt ? new Date(d.createdAt.seconds * 1000).toLocaleDateString('ar-DZ') : '—';
        const deptTag = d.dept ? `<span style="background:var(--primary-light,#e0e7ff);color:var(--primary);padding:2px 8px;border-radius:20px;font-size:11px;">${DEPT_LABEL[d.dept] || d.dept}</span>` : '';
        return `
          <div class="doc-list-item" data-doc-id="${d.id}">
            <div class="doc-list-icon">${icon}</div>
            <div class="doc-list-info">
              <div class="doc-list-title">${escapeHtml(d.title || d.fileName || 'وثيقة')} ${deptTag}</div>
              <div class="doc-list-meta">${escapeHtml(d.fileName || '')} · ${date} · رُفع بواسطة: ${escapeHtml(d.uploadedByName || 'الإدارة')}</div>
            </div>
            <div class="doc-list-actions">
              <a href="${escapeHtml(d.fileUrl)}" target="_blank" class="btn-secondary" style="font-size:13px;padding:6px 12px;">⬇ تحميل</a>
              <button class="btn-small btn-delete doc-del-btn" data-doc-id="${d.id}" data-file-path="${escapeHtml(d.filePath || '')}">🗑️ حذف</button>
            </div>
          </div>`;
      }).join('')}
    </div>`;

  listEl.querySelectorAll('.doc-del-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const ok = await showConfirm('حذف الوثيقة', 'هل تريد حذف هذه الوثيقة نهائياً؟');
      if (!ok) return;
      const delItem = btn.closest('.doc-list-item');
      const docTitle = delItem?.querySelector('.doc-list-title')?.textContent?.trim() || '';
      await deleteDocument(btn.dataset.docId, btn.dataset.filePath);
      await addAuditLog('delete_document', {
        requestTitle: docTitle
      }, {
        name: friendlyName(state.user?.name || state.user?.email) || 'الإدارة',
        position: state.user?.position || '',
        service: state.user?.service || 'management',
        uid: state.user?.uid || ''
      }).catch(() => {});
      showToast('تم حذف الوثيقة ✓', 'info');
      delItem?.remove();
    });
  });
}

// =====================================================================
//  EMPLOYEE CARD TAB
// =====================================================================
async function renderEmployeeCard(host) {
  const user = state.user;
  if (!user || user.role === 'guest') {
    host.innerHTML = `<div class="panel">${emptyState('lock', t('empty.guest.title'), t('empty.guest.sub'))}</div>`;
    return;
  }

  // Show loading
  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.card')}</h2>
    <p class="dash-sub">${t('tabs.cardSub')}</p>
    <div class="panel" style="text-align:center;padding:40px;">
      <div class="spinner" style="margin:0 auto 12px;"></div>
      <p>جاري تحميل بيانات البطاقة...</p>
    </div>`;

  // Fetch fresh data from Firestore
  let profile = {};
  try {
    const result = await getUserProfile(user.uid);
    if (result.success) profile = result.data;
  } catch(e) { profile = {}; }

  const rawName = profile.name || user.name || user.email || '';
  const displayName = friendlyName(rawName) || '—';
  const position = profile.position || user.position || '—';
  const deptKey = profile.service || user.service || '';
  const department = (deptKey ? t('service.' + deptKey) : '') || '—';
  const photoURL = profile.photoURL || user.photoURL || '';
  const employeeId = 'EMP-' + (user.uid || Date.now()).toString().slice(-6).toUpperCase();
  const initial = displayName.charAt(0).toUpperCase();

  // QR data — compact UID-only string for maximum scan reliability
  const qrData = `SMHR:${user.uid}:${employeeId}`;

  const photoHTML = photoURL
    ? `<img src="${escapeHtml(photoURL)}" alt="${escapeHtml(displayName)}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`
    : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:800;color:#fff;">${initial}</div>`;

  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.card')}</h2>
    <p class="dash-sub">${t('tabs.cardSub')}</p>

    <style>
      .emp-card-wrap { perspective: 1000px; width: 340px; height: 210px; margin: 0 auto 24px; cursor: pointer; }
      .emp-card-inner { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform 0.65s cubic-bezier(.4,0,.2,1); border-radius: 18px; }
      .emp-card-wrap.flipped .emp-card-inner { transform: rotateY(180deg); }
      .emp-card-face { position: absolute; inset: 0; border-radius: 18px; backface-visibility: hidden; overflow: hidden; box-shadow: 0 8px 32px rgba(0,0,0,0.18); }
      .emp-card-front { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); color: #fff; }
      .emp-card-back { background: linear-gradient(135deg, #0f3460 0%, #16213e 50%, #1a1a2e 100%); color: #fff; transform: rotateY(180deg); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; }
    </style>

    <div class="emp-card-wrap" id="employeeCardWrap" onclick="flipCard()">
      <div class="emp-card-inner" id="empCardInner">

        <!-- FRONT -->
        <div class="emp-card-face emp-card-front">
          <!-- Header strip -->
          <div style="display:flex;align-items:center;gap:8px;padding:10px 14px 8px;border-bottom:1px solid rgba(255,255,255,0.12);">
            <div style="width:24px;height:24px;opacity:0.9;">${svg(ICONS.book)}</div>
            <div style="line-height:1.2;">
              <div style="font-size:10px;font-weight:800;letter-spacing:0.4px;opacity:0.95;">جامعة الجيلالي اليابس</div>
              <div style="font-size:7px;opacity:0.6;">كلية العلوم الدقيقة — Smart HR</div>
            </div>
            <div style="margin-right:auto;font-size:9px;opacity:0.5;font-family:monospace;">${employeeId}</div>
          </div>
          <!-- Body -->
          <div style="display:flex;padding:12px 14px;gap:12px;align-items:flex-start;">
            <!-- Photo -->
            <div id="cardPhoto" style="width:72px;height:72px;border-radius:12px;overflow:hidden;border:2px solid rgba(255,255,255,0.3);background:rgba(255,255,255,0.1);flex-shrink:0;">
              ${photoHTML}
            </div>
            <!-- Info -->
            <div style="flex:1;min-width:0;padding-top:4px;">
              <div style="font-size:15px;font-weight:800;margin-bottom:3px;letter-spacing:0.3px;">${escapeHtml(displayName)}</div>
              <div style="font-size:11px;color:rgba(255,255,255,0.75);margin-bottom:2px;">${escapeHtml(position)}</div>
              <div style="font-size:10px;color:rgba(255,255,255,0.5);">${escapeHtml(department)}</div>
              <!-- Gold accent line -->
              <div style="width:32px;height:2px;background:linear-gradient(90deg,#f0a500,#f7c948);border-radius:2px;margin-top:8px;"></div>
            </div>
            <!-- QR Code (api.qrserver.com fallback → replaced by qrcode.js) -->
            <div style="background:#fff;border-radius:8px;padding:4px;flex-shrink:0;">
              <img id="qrCodeImg" width="60" height="60" style="display:block;border-radius:4px;" alt="QR"
                src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(qrData)}&margin=4">
            </div>
          </div>
          <!-- Footer -->
          <div style="position:absolute;bottom:0;left:0;right:0;padding:6px 14px;background:rgba(0,0,0,0.2);display:flex;align-items:center;justify-content:space-between;">
            <div style="font-size:8px;opacity:0.5;letter-spacing:1px;">UNIVERSITY ID CARD</div>
            <div style="display:flex;gap:2px;">${[...Array(8)].map(()=>`<div style="width:2px;height:12px;background:rgba(255,255,255,0.3);border-radius:1px;"></div>`).join('')}</div>
          </div>
        </div>

        <!-- BACK -->
        <div class="emp-card-face emp-card-back">
          <div style="width:48px;height:48px;opacity:0.7;margin-bottom:4px;">${svg(ICONS.book)}</div>
          <div style="font-size:13px;font-weight:800;letter-spacing:0.3px;">جامعة الجيلالي اليابس</div>
          <div style="font-size:9px;opacity:0.6;">كلية العلوم الدقيقة — Smart HR</div>
          <div style="width:60px;height:1px;background:rgba(255,255,255,0.2);margin:6px 0;"></div>
          <div style="font-size:12px;font-weight:700;">${escapeHtml(displayName)}</div>
          <div style="font-size:10px;opacity:0.6;">${escapeHtml(position)}</div>
          <div style="font-family:monospace;font-size:11px;opacity:0.5;margin-top:8px;letter-spacing:2px;">${employeeId}</div>
        </div>

      </div>
    </div>

    <!-- Controls -->
    <div class="card-actions" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:32px;">
      <button class="btn-secondary" onclick="flipCard()" style="display:flex;align-items:center;gap:6px;">
        <span>🔄</span> ${t('card.flip')}
      </button>
      <label class="btn-secondary" style="cursor:pointer;display:flex;align-items:center;gap:6px;">
        <span>📷</span> ${t('card.changePhoto')}
        <input type="file" accept="image/*" onchange="changeCardPhoto(event)" hidden>
      </label>
      <button class="btn-secondary" onclick="openProfileSetupModal()" style="display:flex;align-items:center;gap:6px;">
        <span>✏️</span> تعديل البيانات
      </button>
    </div>

    <!-- Full Profile Information Section -->
    <div class="prof-section">
      <div class="prof-section-head">
        <h3 class="prof-section-title">👤 بياناتي الشخصية الكاملة</h3>
        <button class="btn-secondary" onclick="openProfileSetupModal()" style="font-size:13px;padding:6px 14px;">✏️ تعديل</button>
      </div>
      <div class="prof-grid">
        <div class="prof-field">
          <span class="prof-field-label">الاسم الكامل</span>
          <span class="prof-field-value">${escapeHtml(displayName)}</span>
        </div>
        <div class="prof-field">
          <span class="prof-field-label">رقم الموظف</span>
          <span class="prof-field-value" style="font-family:monospace;letter-spacing:1px;">${employeeId}</span>
        </div>
        <div class="prof-field">
          <span class="prof-field-label">المنصب الوظيفي</span>
          <span class="prof-field-value">${escapeHtml(position !== '—' ? position : (profile.position || '—'))}</span>
        </div>
        <div class="prof-field">
          <span class="prof-field-label">المصلحة / القسم</span>
          <span class="prof-field-value">${escapeHtml(department !== '—' ? department : '—')}</span>
        </div>
        <div class="prof-field">
          <span class="prof-field-label">الرتبة / الدرجة</span>
          <span class="prof-field-value" id="prof-rank">${escapeHtml(profile.rank || user.rank || '—')}</span>
        </div>
        <div class="prof-field">
          <span class="prof-field-label">البريد الإلكتروني</span>
          <span class="prof-field-value" style="direction:ltr;text-align:right;">${escapeHtml(user.email || '—')}</span>
        </div>
        <div class="prof-field">
          <span class="prof-field-label">رقم الهاتف</span>
          <span class="prof-field-value" id="prof-phone">${escapeHtml(profile.phone || user.phone || '—')}</span>
        </div>
        <div class="prof-field">
          <span class="prof-field-label">تاريخ أول توظيف</span>
          <span class="prof-field-value" id="prof-hiredate">${escapeHtml(profile.hireDate || user.hireDate || '—')}</span>
        </div>
        <div class="prof-field">
          <span class="prof-field-label">تاريخ التنصيب</span>
          <span class="prof-field-value" id="prof-installdate">${escapeHtml(profile.installDate || user.installDate || '—')}</span>
        </div>
        <div class="prof-field">
          <span class="prof-field-label">رقم الموظف (مخصص)</span>
          <span class="prof-field-value" id="prof-empnum" style="font-family:monospace;">${escapeHtml(profile.employeeNum || user.employeeNum || employeeId)}</span>
        </div>
        <div class="prof-field">
          <span class="prof-field-label">نوع الحساب</span>
          <span class="prof-field-value">${user.role === 'staff' ? '🔑 مدير / موظف إدارة' : user.role === 'guest' ? '👁 ضيف' : '👤 موظف'}</span>
        </div>
      </div>

      <!-- Edit Button -->
      <div style="margin-top:16px;border-top:1px solid var(--border);padding-top:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <p style="font-size:13px;color:var(--muted);margin:0;">اضغط "تعديل" لتحديث جميع بياناتك الشخصية</p>
        <button class="btn-primary" onclick="openProfileSetupModal()" style="display:flex;align-items:center;gap:8px;font-size:14px;">✏️ تعديل كل البيانات</button>
      </div>

      <!-- QR Code Section -->
      <div style="margin-top:20px;border-top:1px solid var(--border);padding-top:20px;display:flex;align-items:center;gap:24px;flex-wrap:wrap;">
        <div>
          <div style="font-size:13px;font-weight:700;color:var(--muted);margin-bottom:10px;">🔲 رمز QR الخاص بك:</div>
          <div style="background:#fff;padding:8px;border-radius:12px;display:inline-block;box-shadow:0 4px 16px rgba(0,0,0,0.15);">
            <img id="profileQrImg" width="160" height="160" style="display:block;border-radius:6px;" alt="QR"
              src="https://api.qrserver.com/v1/create-qr-code/?size=320x320&margin=4&data=${encodeURIComponent(qrData)}">
          </div>
        </div>
        <div style="flex:1;min-width:200px;">
          <div style="font-size:14px;font-weight:700;margin-bottom:8px;">استخدامات رمز QR:</div>
          <div style="font-size:13px;color:var(--muted);line-height:2;">
            <div>✅ تسجيل الحضور والانصراف</div>
            <div>✅ التعريف الإلكتروني</div>
            <div>✅ الدخول السريع للنظام</div>
          </div>
          <div style="margin-top:12px;font-family:monospace;font-size:11px;padding:8px;background:var(--bg);border-radius:6px;word-break:break-all;border:1px solid var(--border);">${employeeId}</div>
        </div>
      </div>
    </div>`;

  // Set immediate external QR fallback (always visible even before JS library loads)
  const qrFallbackBase = 'https://api.qrserver.com/v1/create-qr-code/?margin=4&data=' + encodeURIComponent(qrData);
  const qrSmallEl = host.querySelector('#qrCodeImg');
  const qrLargeEl = host.querySelector('#profileQrImg');
  if (qrSmallEl && !qrSmallEl.src.startsWith('data:')) qrSmallEl.src = qrFallbackBase + '&size=120x120';
  if (qrLargeEl && !qrLargeEl.src.startsWith('data:')) qrLargeEl.src = qrFallbackBase + '&size=328x328';

  // Generate high-quality QR via qrcode.js (replaces fallback when library loads)
  function tryGenerateQR(retries = 20) {
    if (typeof QRCode !== 'undefined' && QRCode.toDataURL) {
      const opts = { margin: 2, color: { dark: '#000000', light: '#ffffff' } };
      QRCode.toDataURL(qrData, { ...opts, width: 120 }, (err, url) => {
        if (!err && url) { const el = host.querySelector('#qrCodeImg'); if (el) el.src = url; }
      });
      QRCode.toDataURL(qrData, { ...opts, width: 328 }, (err, url) => {
        if (!err && url) { const el = host.querySelector('#profileQrImg'); if (el) el.src = url; }
      });
    } else if (retries > 0) {
      setTimeout(() => tryGenerateQR(retries - 1), 300);
    }
  }
  tryGenerateQR();
}

// Card functions
window.flipCard = function() {
  const wrap = document.getElementById('employeeCardWrap');
  if (wrap) wrap.classList.toggle('flipped');
};

window.changeCardPhoto = async function(event) {
  const file = event.target.files[0];
  if (!file) return;
  showToast('جاري معالجة الصورة...', 'info');

  // Compress for display (400x400 for Firestore, 1200x1200 for Storage)
  async function compressImageToBlob(inputFile, maxSize, quality) {
    return new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(inputFile);
      img.onload = () => {
        URL.revokeObjectURL(url);
        let w = img.naturalWidth, h = img.naturalHeight;
        if (w > maxSize || h > maxSize) {
          if (w > h) { h = Math.round(h * maxSize / w); w = maxSize; }
          else { w = Math.round(w * maxSize / h); h = maxSize; }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, w, h);
        canvas.toBlob(resolve, 'image/jpeg', quality);
      };
      img.onerror = () => resolve(inputFile);
      img.src = url;
    });
  }

  // Small version for Firestore base64 (max 400px, 0.7 quality)
  const smallBlob = await compressImageToBlob(file, 400, 0.70);
  // Large version for Storage (max 1200px, 0.9 quality)
  const largeBlob = await compressImageToBlob(file, 1200, 0.90);

  // Show preview immediately from object URL
  const previewUrl = URL.createObjectURL(smallBlob);
  const photoEl = document.getElementById('cardPhoto');
  if (photoEl) photoEl.innerHTML = `<img src="${previewUrl}" alt="Photo" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`;
  const avatarImg = document.getElementById('profileAvatarImg');
  const profileInitial = document.getElementById('profileInitial');
  if (avatarImg) { avatarImg.src = previewUrl; avatarImg.style.display = 'block'; }
  if (profileInitial) profileInitial.style.display = 'none';

  if (!state.user?.uid) return;

  // 1. Try Firebase Storage first (full quality)
  let photoURL = null;
  const storageResult = await uploadFile(`users/${state.user.uid}/photo.jpg`, new File([largeBlob], 'photo.jpg', { type: 'image/jpeg' }));
  if (storageResult.success) {
    photoURL = storageResult.url;
    showToast('✅ تم رفع الصورة بجودة عالية', 'success');
  } else {
    // 2. Fallback: convert small version to base64 and store in Firestore
    const reader = new FileReader();
    photoURL = await new Promise(resolve => {
      reader.onload = e => resolve(e.target.result);
      reader.readAsDataURL(smallBlob);
    });
    showToast('✅ تم حفظ الصورة (وضع محلي)', 'success');
  }

  await updateUserData(state.user.uid, { photoURL });
  state.user.photoURL = photoURL;
  saveState();
  updateSidebarProfile();
};

window.downloadCard = function() {
  showToast('جاري تحميل البطاقة...', 'info');
};

window.saveExtraField = async function(field, inputId, displayId) {
  const input = document.getElementById(inputId);
  const display = document.getElementById(displayId);
  if (!input || !state.user?.uid) return;
  const val = input.value.trim();
  const result = await updateUserData(state.user.uid, { [field]: val });
  if (result.success) {
    state.user[field] = val;
    saveState();
    if (display) display.textContent = val || '—';
    showToast('تم الحفظ ✓', 'success');
  } else {
    showToast('تعذر الحفظ: ' + result.error, 'error');
  }
};

// =====================================================================
//  ADMIN PANEL
// =====================================================================
async function renderAdmin(host) {
  const tabs = ['requests', 'chats', 'archive', 'oplog'];

  const TAB_ICONS = { requests: ICONS.inbox, chats: ICONS.msg, archive: ICONS.archive, oplog: ICONS.shield || ICONS.lock || '' };
  const TAB_LABELS = { requests: t('admin.requests'), chats: t('admin.chats'), archive: t('admin.archive'), oplog: 'سجل العمليات' };

  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.admin')}</h2>
    <p class="dash-sub">${t('tabs.adminSub')}</p>
    <div class="tabs" id="adminTabs">
      ${tabs.map(tab => `
        <button class="tab ${state.adminTab === tab ? 'active' : ''}" data-atab="${tab}">
          ${tab === 'oplog' ? '🛡️ ' : (TAB_ICONS[tab] ? svg(TAB_ICONS[tab]) + ' ' : '')}${TAB_LABELS[tab]}
        </button>`).join('')}
    </div>
    <div id="adminBody"></div>`;

  host.querySelectorAll('#adminTabs .tab').forEach(b => {
    b.addEventListener('click', () => {
      state.adminTab = b.dataset.atab;
      saveState();
      renderAdmin(host);
    });
  });

  const body = host.querySelector('#adminBody');
  switch (state.adminTab) {
    case 'requests': await renderAdminRequests(body); break;
    case 'chats': renderAdminChats(body); break;
    case 'archive': await renderAdminArchive(body); break;
    case 'oplog': await renderAuditLog(body); break;
  }
}

async function renderAdminRequests(body) {
  const reqs = await getAllRequests(state.adminFilter !== 'all' ? state.adminFilter : null);
  const pending = reqs.filter(r => r.status === 'pending');
  const processed = reqs.filter(r => r.status !== 'pending');

  const card = (r, actions) => `
    <div class="admin-req-card">
      <div class="admin-req-header">
        <span class="admin-req-icon">${r.icon}</span>
        <div class="admin-req-info">
          <strong>${escapeHtml(r.title)}</strong>
          <span class="admin-req-meta">
            ${t('admin.from')}: <em>${escapeHtml(r.userName || '-')}</em>
            ${r.userService ? ` - ${t('service.' + r.userService)}` : ''}
            - ${formatDate(r.createdAt)}
            ${r.urgency === 'urgent' ? `<span class="urgency-badge">${t('admin.urgency.urgent')}</span>` : ''}
          </span>
        </div>
        <span class="request-badge badge-${r.status}">${getStatusLabel(r.status)}</span>
      </div>
      ${r.details ? `<div class="admin-req-details"><span>${t('admin.details')}:</span> ${escapeHtml(r.details)}</div>` : ''}
      <div class="admin-req-actions">
        ${actions ? `
          <button class="btn-approve" data-act="approve" data-id="${r.id}">${t('admin.approve')} \u2713</button>
          <button class="btn-reject" data-act="reject" data-id="${r.id}">${t('admin.reject')} \u2717</button>` : ''}
        <button class="btn-del-req" data-act="delete" data-id="${r.id}" title="${t('admin.delete')}">${svg(ICONS.trash)}</button>
      </div>
    </div>`;

  body.innerHTML = `
    ${filterPillsHTML()}
    ${pending.length + processed.length === 0
      ? `<div class="panel">${emptyState('inbox', t('empty.admin.requests.title'), t('empty.admin.requests.sub'))}</div>`
      : `
        ${pending.length > 0 ? `
          <div class="admin-section-label"><span class="dot-pending"></span>${t('status.pending')} (${pending.length})</div>
          <div class="admin-req-list">${pending.map(r => card(r, true)).join('')}</div>` : ''}
        ${processed.length > 0 ? `
          <div class="admin-section-label" style="margin-top:18px;"><span class="dot-processed"></span>${t('admin.processed')} (${processed.length})</div>
          <div class="admin-req-list">${processed.map(r => card(r, false)).join('')}</div>` : ''}
      `}`;

  bindFilterPills(body, () => renderAdminRequests(body));

  body.querySelectorAll('[data-act]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.id;
      const act = btn.dataset.act;
      
      const operator = {
        name: friendlyName(state.user?.name || state.user?.email) || 'الإدارة',
        position: state.user?.position || '',
        service: state.user?.service || 'management',
        uid: state.user?.uid || ''
      };
      if (act === 'approve') {
        await updateRequestStatus(id, 'approved', operator);
        await addAuditLog('approve_request', {
          requestId: id,
          requestTitle: reqs.find(r => r.id === id)?.title || '',
          targetUser: reqs.find(r => r.id === id)?.userName || '',
          targetService: reqs.find(r => r.id === id)?.userService || ''
        }, operator);
        showToast('\u2713 ' + t('admin.approve'), 'success');
      }
      if (act === 'reject') {
        await updateRequestStatus(id, 'rejected', operator);
        await addAuditLog('reject_request', {
          requestId: id,
          requestTitle: reqs.find(r => r.id === id)?.title || '',
          targetUser: reqs.find(r => r.id === id)?.userName || '',
          targetService: reqs.find(r => r.id === id)?.userService || ''
        }, operator);
        showToast('\u2717 ' + t('admin.reject'), 'warning');
      }
      if (act === 'delete') {
        const ok = await showConfirm('أرشفة الطلب', 'هل تريد حذف هذا الطلب وأرشفته؟ يمكن استرجاعه لاحقاً من الأرشيف.');
        if (!ok) return;
        await archiveRequest(id, operator);
        showToast(t('admin.delete') + ' ✓', 'info');
      }
      renderAdminRequests(body);
    });
  });
}

function filterPillsHTML() {
  return `<div class="service-pills" id="filterPills">
    ${[['all', t('admin.allServices')], ['professors', t('service.professors')], ['admin', t('service.admin')], ['contractors', t('service.contractors')], ['management', t('service.management')]].map(([k, l]) =>
      `<button class="service-pill ${state.adminFilter === k ? 'active' : ''}" data-fpill="${k}">${l}</button>`).join('')}
  </div>`;
}

function bindFilterPills(container, onFilter) {
  container.querySelectorAll('[data-fpill]').forEach(b => {
    b.addEventListener('click', () => {
      state.adminFilter = b.dataset.fpill;
      saveState();
      onFilter();
    });
  });
}

function renderAdminChats(body) {
  const SVC_COLORS = { professors: '#6366f1', admin: '#0ea5e9', contractors: '#f59e0b', management: '#10b981' };
  const svcFilter = state.adminFilter !== 'all' ? state.adminFilter : null;

  // Render static shell immediately (no async wait)
  body.innerHTML = `
    ${filterPillsHTML()}
    <div class="chat-layout" style="margin-top:12px;">
      <div class="chat-sidebar" style="display:flex;flex-direction:column;">
        <div style="padding:10px 12px;border-bottom:1px solid var(--border);background:var(--card);">
          <input type="text" id="adminChatSearch" placeholder="🔍  بحث بالاسم أو المصلحة..."
            style="width:100%;padding:8px 12px;border-radius:20px;border:1.5px solid var(--border);background:var(--surface);color:var(--fg);font-family:'Cairo',sans-serif;font-size:12px;outline:none;box-sizing:border-box;">
        </div>
        <div id="sidebarCount" style="padding:8px 12px;font-size:11px;color:var(--muted);border-bottom:1px solid var(--border);">
          <span class="spinner" style="display:inline-block;width:12px;height:12px;"></span> جاري التحميل...
        </div>
        <div class="chat-contacts" id="adminContactsList" style="flex:1;overflow-y:auto;">
          <div style="text-align:center;padding:40px 20px;"><div class="spinner" style="margin:0 auto 12px;"></div><div style="font-family:'Cairo',sans-serif;font-size:13px;color:var(--muted);">جاري تحميل المحادثات...</div></div>
        </div>
      </div>
      <div class="chat-window" id="adminChatWindow">
        <div class="chat-header" id="adminChatHeader" style="display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid var(--border);background:var(--card);">
          <div style="color:var(--muted);font-family:'Cairo',sans-serif;font-size:14px;">اختر محادثة من القائمة</div>
        </div>
        <div class="chat-messages" id="adminChatMsgs">
          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:12px;color:var(--muted);">
            <div style="font-size:56px;">💬</div>
            <p style="font-family:'Cairo',sans-serif;font-size:14px;">اختر محادثة من القائمة على اليسار</p>
          </div>
        </div>
        <div class="chat-input-bar" id="adminChatInputBar">
          <label class="wa-attach" title="إرفاق ملف" style="font-size:20px;cursor:pointer;padding:8px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;">
            📎<input type="file" id="adminChatFile" accept="image/*,.pdf,.doc,.docx,.xls,.xlsx" hidden>
          </label>
          <textarea class="chat-input" id="adminChatInput" rows="1" placeholder="اكتب ردك..." maxlength="1000"></textarea>
          <button class="chat-send-btn" id="adminChatSend">
            ${svg('<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>')}
          </button>
        </div>
      </div>
    </div>`;

  // State
  let currentUsers = [];
  let adminSidebarUnsub = null;
  let adminChatUnsub = null;
  let currentChatUid = body._selectedUid || null;

  function cleanup() {
    if (adminSidebarUnsub) { try { adminSidebarUnsub(); } catch {} adminSidebarUnsub = null; }
    if (adminChatUnsub)   { try { adminChatUnsub(); }   catch {} adminChatUnsub = null; }
  }

  // Build one sidebar contact row
  function buildContactRow(u, isActive) {
    const nm = friendlyName(u.name) || u.uid.slice(-6);
    const svcColor = SVC_COLORS[u.service] || '#6366f1';
    const initial = nm.charAt(0).toUpperCase();
    const avatarHTML = u.photo
      ? `<img src="${escapeHtml(u.photo)}" style="width:46px;height:46px;border-radius:50%;object-fit:cover;flex-shrink:0;border:2px solid ${svcColor}30;">`
      : `<div style="width:46px;height:46px;border-radius:50%;background:${svcColor};color:#fff;font-weight:800;font-size:18px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${initial}</div>`;
    let lastTime = '';
    if (u.lastAt) {
      try {
        const d2 = u.lastAt.toDate ? u.lastAt.toDate() : new Date(u.lastAt);
        const diff = (Date.now() - d2) / 1000;
        if (diff < 60)    lastTime = 'الآن';
        else if (diff < 3600)  lastTime = Math.floor(diff / 60)   + ' د';
        else if (diff < 86400) lastTime = Math.floor(diff / 3600) + ' س';
        else lastTime = d2.toLocaleDateString('ar-DZ', { day: 'numeric', month: 'short' });
      } catch {}
    }
    const lastMsgText = u.lastMsg ? escapeHtml(u.lastMsg.slice(0, 38) + (u.lastMsg.length > 38 ? '…' : '')) : '';
    const svcLabel = u.service ? t('service.' + u.service) : (u.position || '');
    return `
      <div class="chat-contact ${isActive ? 'active' : ''}" data-chat-uid="${u.uid}" data-chat-name="${escapeHtml(nm)}"
        style="cursor:pointer;display:flex;align-items:center;gap:10px;padding:11px 12px;border-bottom:1px solid var(--border);transition:background .15s;position:relative;">
        ${avatarHTML}
        <div style="flex:1;min-width:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;margin-bottom:2px;">
            <span style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--fg);">${escapeHtml(nm)}</span>
            ${lastTime ? `<span style="font-size:10px;color:var(--muted);white-space:nowrap;flex-shrink:0;">${lastTime}</span>` : ''}
          </div>
          ${svcLabel ? `<span style="font-size:10px;font-weight:600;padding:1px 7px;border-radius:20px;background:${svcColor}18;color:${svcColor};display:inline-block;margin-bottom:3px;">${escapeHtml(svcLabel)}</span>` : ''}
          ${lastMsgText ? `<div style="font-size:11px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${lastMsgText}</div>` : ''}
        </div>
        <button class="adm-conv-del-btn" data-del-uid="${u.uid}" data-del-name="${escapeHtml(nm)}"
          title="إخفاء المحادثة (ستعود تلقائياً عند أول رسالة جديدة)"
          style="opacity:0;transition:opacity 0.2s;background:rgba(239,68,68,0.1);border:none;border-radius:8px;padding:5px 7px;cursor:pointer;font-size:14px;color:#ef4444;flex-shrink:0;line-height:1;">🗑</button>
      </div>`;
  }

  // Wire click + hover events on contact rows
  function wireContactRows(container) {
    container.querySelectorAll('.chat-contact').forEach(el => {
      el.addEventListener('click', e => {
        if (e.target.closest('.adm-conv-del-btn')) return;
        const u = currentUsers.find(u => u.uid === el.dataset.chatUid);
        openAdminChat(el.dataset.chatUid, u);
      });
      el.addEventListener('mouseenter', () => { const b = el.querySelector('.adm-conv-del-btn'); if (b) b.style.opacity = '1'; });
      el.addEventListener('mouseleave', () => { const b = el.querySelector('.adm-conv-del-btn'); if (b) b.style.opacity = '0'; });
    });
    container.querySelectorAll('.adm-conv-del-btn').forEach(btn => {
      btn.addEventListener('click', async e => {
        e.stopPropagation();
        const uid = btn.dataset.delUid;
        const nm2 = btn.dataset.delName;
        if (!await showConfirm('إخفاء المحادثة', `سيتم إخفاء محادثة "${nm2}" من لوحة الإدارة فقط.\n✅ ستعود تلقائياً عندما يرسل المستخدم رسالة جديدة. المتابعة؟`)) return;
        btn.textContent = '⏳';
        const result = await deleteConversation(uid);
        if (result.success) {
          showToast('✅ تم إخفاء المحادثة — ستعود تلقائياً عند أول رسالة', 'success');
          // The real-time sidebar listener will update the list automatically
        } else {
          showToast('تعذر الإخفاء: ' + result.error, 'error');
          btn.textContent = '🗑';
        }
      });
    });
  }

  // Re-render just the contacts list with current data + search filter
  function refreshContactsList() {
    const contactsList = body.querySelector('#adminContactsList');
    const countEl     = body.querySelector('#sidebarCount');
    if (!contactsList) { cleanup(); return; }

    const searchQ = (body.querySelector('#adminChatSearch')?.value || '').trim().toLowerCase();
    const filtered = searchQ
      ? currentUsers.filter(u => {
          const nm  = (friendlyName(u.name) || u.uid).toLowerCase();
          const svc = (u.service ? t('service.' + u.service) : u.position || '').toLowerCase();
          return nm.includes(searchQ) || svc.includes(searchQ);
        })
      : currentUsers;

    if (countEl) countEl.textContent = `${filtered.length} محادثة`;

    if (filtered.length === 0) {
      contactsList.innerHTML = searchQ
        ? `<div style="padding:32px;text-align:center;color:var(--muted);font-family:'Cairo',sans-serif;font-size:13px;">لا توجد نتائج</div>`
        : `<div style="padding:32px;text-align:center;">${emptyState('msg', t('empty.admin.messages.title'), t('empty.admin.messages.sub'))}</div>`;
      return;
    }

    contactsList.innerHTML = filtered.map(u => buildContactRow(u, u.uid === currentChatUid)).join('');
    wireContactRows(contactsList);

    // Auto-open first conversation if none is selected
    if (!currentChatUid && filtered.length > 0) {
      openAdminChat(filtered[0].uid, filtered[0]);
    }
  }

  // Open a conversation in the chat window
  function openAdminChat(uid, userObj) {
    currentChatUid   = uid;
    body._selectedUid = uid;

    // Highlight active contact
    body.querySelectorAll('.chat-contact').forEach(c => c.classList.toggle('active', c.dataset.chatUid === uid));

    // Resolve user info — prefer live cache
    const u       = (userObj && typeof userObj === 'object' && userObj.uid) ? userObj : currentUsers.find(u => u.uid === uid);
    const nm      = u ? (friendlyName(u.name) || uid.slice(-6)) : uid.slice(-6);
    const svc     = u?.service ? t('service.' + u.service) : '';
    const photo   = u?.photo   || '';
    const svcColor = SVC_COLORS[u?.service] || '#6366f1';
    const init    = nm.charAt(0).toUpperCase();

    // Update chat header
    const headerEl = body.querySelector('#adminChatHeader');
    if (headerEl) {
      headerEl.innerHTML = `
        ${photo
          ? `<img src="${escapeHtml(photo)}" style="width:42px;height:42px;border-radius:50%;object-fit:cover;flex-shrink:0;border:2px solid ${svcColor}40;">`
          : `<div style="width:42px;height:42px;border-radius:50%;background:${svcColor};color:#fff;font-weight:800;font-size:18px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${init}</div>`}
        <div class="chat-header-info">
          <strong style="font-family:'Cairo',sans-serif;font-size:15px;">${escapeHtml(nm)}</strong>
          ${svc ? `<span style="font-size:11px;color:${svcColor};font-weight:600;">${escapeHtml(svc)}</span>` : ''}
        </div>`;
    }

    // Load messages with real-time listener
    const msgBox = body.querySelector('#adminChatMsgs');
    if (!msgBox) return;
    if (adminChatUnsub) { try { adminChatUnsub(); } catch {} adminChatUnsub = null; }
    msgBox.innerHTML = `<div style="text-align:center;padding:24px;"><div class="spinner" style="margin:0 auto;"></div></div>`;

    adminChatUnsub = onMessagesUpdate(uid, 'admin', (msgs) => {
      // Refresh user info from live cache (might have updated since panel opened)
      const liveUser = currentUsers.find(cu => cu.uid === uid) || u;
      const livePhoto   = liveUser?.photo   || photo;
      const liveSvcColor = SVC_COLORS[liveUser?.service] || svcColor;

      msgBox.innerHTML = '';
      if (msgs.length === 0) {
        msgBox.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:12px;color:var(--muted);"><div style="font-size:48px;">💬</div><p style="font-family:'Cairo',sans-serif;">لا توجد رسائل بعد</p></div>`;
        return;
      }

      const adminName  = friendlyName(state.user?.name || state.user?.email) || 'الإدارة';
      const adminPhoto = state.user?.photoURL || '';

      msgs.forEach(msg => {
        const isSent      = msg.fromUserId === 'admin';
        const senderName2 = isSent ? adminName : (friendlyName(msg.fromUserName || liveUser?.name) || nm);
        const photo2      = isSent ? adminPhoto : (livePhoto || msg.fromUserPhoto || '');
        const color2      = isSent ? 'var(--primary,#6366f1)' : liveSvcColor;
        const init2       = senderName2.charAt(0).toUpperCase();
        const avatarHTML2 = photo2
          ? `<img src="${escapeHtml(photo2)}" class="wa-msg-avatar" style="border:2px solid ${color2}30;">`
          : `<div class="wa-msg-avatar" style="background:${color2};color:#fff;font-weight:800;font-size:14px;display:flex;align-items:center;justify-content:center;">${init2}</div>`;

        let timeStr2 = nowTime();
        if (msg.createdAt) {
          try {
            const d2 = msg.createdAt.toDate ? msg.createdAt.toDate() : new Date(msg.createdAt);
            timeStr2 = d2.toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit', hour12: false });
          } catch {}
        }

        const svcBadge = !isSent && (liveUser?.service || msg.fromUserService)
          ? ` <span style="font-size:10px;color:${liveSvcColor};font-weight:600;background:${liveSvcColor}18;padding:1px 6px;border-radius:10px;">${svc || t('service.' + (liveUser?.service || msg.fromUserService))}</span>`
          : '';

        let contentHTML = msg.file
          ? (msg.file.type?.startsWith('image/')
            ? `<a href="${escapeHtml(msg.file.url)}" target="_blank"><img src="${escapeHtml(msg.file.url)}" class="wa-file-img"></a>`
            : `<a href="${escapeHtml(msg.file.url)}" target="_blank" class="wa-file-attachment">📎 ${escapeHtml(msg.file.name)}</a>`)
          : `<div class="wa-msg-text-inner">${escapeHtml(msg.text || '')}</div>`;

        msgBox.insertAdjacentHTML('beforeend', `
          <div class="wa-msg ${isSent ? 'wa-sent' : 'wa-recv'}" data-msg-id="${msg.id}">
            ${avatarHTML2}
            <div class="wa-msg-body">
              <div class="wa-msg-sender">${escapeHtml(senderName2)}${svcBadge}</div>
              <div class="wa-bubble ${isSent ? 'wa-bubble-sent' : 'wa-bubble-recv'}">
                ${contentHTML}
                <div class="wa-msg-foot">
                  ${msg.edited ? '<span class="wa-edited">معدّل</span>' : ''}
                  <span class="wa-time">${timeStr2}</span>
                  ${isSent ? '<span class="wa-ticks">✓✓</span>' : ''}
                </div>
              </div>
              <div class="wa-msg-actions">
                <button class="wa-act-btn adm-del-btn" data-del-id="${msg.id}" title="حذف">🗑️</button>
              </div>
            </div>
          </div>`);
      });

      msgBox.querySelectorAll('.adm-del-btn').forEach(btn => {
        btn.onclick = async e => {
          e.stopPropagation();
          if (await showConfirm('حذف الرسالة', 'هل تريد حذف هذه الرسالة نهائياً؟')) {
            await deleteMessage(btn.dataset.delId);
          }
        };
      });
      scrollToBottom(msgBox);
    });
  }

  // ── Bind filter pills (re-renders the whole component with new filter) ──
  bindFilterPills(body, () => { cleanup(); renderAdminChats(body); });

  // ── Search input ──
  body.querySelector('#adminChatSearch')?.addEventListener('input', refreshContactsList);

  // ── Send message ──
  const adminInput    = body.querySelector('#adminChatInput');
  const adminSend     = body.querySelector('#adminChatSend');
  const adminFileInput = body.querySelector('#adminChatFile');

  async function sendAdminMsg() {
    const text = adminInput?.value?.trim();
    if (!text || !currentChatUid) return;
    adminInput.value = '';
    adminInput.style.height = 'auto';
    adminSend.disabled = true;
    const adminName = friendlyName(state.user?.name || state.user?.email || 'الإدارة');
    try {
      await sendMessage('admin', currentChatUid, text, adminName, state.user?.service || '', state.user?.photoURL || '');
    } catch { showToast('تعذر إرسال الرسالة', 'error'); }
    adminSend.disabled = false;
  }

  adminInput?.addEventListener('input', () => {
    adminInput.style.height = 'auto';
    adminInput.style.height = Math.min(adminInput.scrollHeight, 120) + 'px';
  });

  adminFileInput?.addEventListener('change', async () => {
    const file = adminFileInput.files[0];
    if (!file || !currentChatUid) { adminFileInput.value = ''; return; }
    showToast('جاري إرسال الملف...', 'info');
    const adminName = friendlyName(state.user?.name || state.user?.email || 'الإدارة');
    let fileUrl = null;
    const storageResult = await uploadFile(`chat/admin/${Date.now()}_${file.name}`, file);
    if (storageResult.success) {
      fileUrl = storageResult.url;
    } else if (file.type.startsWith('image/') || file.size <= 900 * 1024) {
      const reader = new FileReader();
      fileUrl = await new Promise(r => { reader.onload = e => r(e.target.result); reader.readAsDataURL(file); });
    } else {
      showToast('الملف كبير جداً، الحد الأقصى 900KB', 'error');
      adminFileInput.value = ''; return;
    }
    await sendMessageWithFile('admin', currentChatUid, '', adminName, state.user?.service || '', state.user?.photoURL || '', {
      url: fileUrl, name: file.name, type: file.type, path: null
    });
    showToast('✅ تم إرسال الملف', 'success');
    adminFileInput.value = '';
  });

  adminSend?.addEventListener('click', sendAdminMsg);
  adminInput?.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendAdminMsg(); } });

  // ── Start real-time sidebar listener ──
  adminSidebarUnsub = onAdminChatUsersUpdate(svcFilter, (users) => {
    currentUsers = users;
    refreshContactsList();
  });
}

function renderAdminServices(body) {
  body.innerHTML = `
    <div class="service-grid" style="margin-top:8px;">
      ${['professors', 'admin', 'contractors'].map(s => `
        <div class="service-card tone-${LAWS[s].tone}">
          <div class="service-icon">${svg(ICONS.book)}</div>
          <h3>${LAWS[s].title[state.language]}</h3>
        </div>`).join('')}
    </div>`;
}

async function renderAdminArchive(body) {
  const archive = await getArchive(state.adminFilter !== 'all' ? state.adminFilter : null);

  function processorBadge(r) {
    const name = r.processedByName || r.archivedByName || '';
    const pos = r.processedByPosition || r.archivedByPosition || '';
    const svc = r.processedByService || r.archivedByService || '';
    if (!name) return '';
    const svcLabel = svc ? ` · ${t('service.' + svc) || svc}` : '';
    const posLabel = pos ? ` · ${pos}` : '';
    return `<div style="margin-top:8px;padding:7px 12px;background:var(--surface);border-radius:8px;border-right:3px solid var(--primary);font-size:12px;color:var(--muted);display:flex;align-items:center;gap:6px;">
      <span style="font-size:14px;">👤</span>
      <div>
        <span style="color:var(--fg);font-weight:700;">${escapeHtml(name)}</span><span>${escapeHtml(posLabel + svcLabel)}</span>
        ${r.processedAt ? `<span style="margin-right:8px;color:var(--primary);">• ${formatDate(r.processedAt)}</span>` : ''}
      </div>
    </div>`;
  }

  body.innerHTML = `
    ${filterPillsHTML()}
    ${archive.length === 0
      ? `<div class="panel">${emptyState('archive', t('empty.admin.archive.title'), t('empty.admin.archive.sub'))}</div>`
      : `<div class="admin-req-list">
          ${archive.map(r => `
            <div class="admin-req-card archive-card">
              <div class="admin-req-header">
                <span class="admin-req-icon">${r.icon}</span>
                <div class="admin-req-info">
                  <strong>${escapeHtml(r.title)}</strong>
                  <span class="admin-req-meta">
                    ${t('admin.from')}: <em>${escapeHtml(r.userName || '-')}</em>
                    ${r.userService ? ` · ${t('service.' + r.userService)}` : ''}
                    - ${formatDate(r.createdAt)}
                  </span>
                </div>
                <span class="request-badge badge-${r.status}">${getStatusLabel(r.status)}</span>
              </div>
              ${processorBadge(r)}
              <div style="margin-top:6px;font-size:11px;color:var(--muted);">
                أُرشف: ${formatDate(r.archivedAt)}
              </div>
            </div>`).join('')}
        </div>`}`;

  bindFilterPills(body, () => renderAdminArchive(body));
}

async function renderAuditLog(body) {
  body.innerHTML = `<div style="text-align:center;padding:32px;"><div class="spinner" style="margin:0 auto;"></div></div>`;
  const logs = await getAuditLog(state.adminFilter !== 'all' ? state.adminFilter : null);

  const ACTION_LABELS = {
    approve_request: { label: 'قبول طلب', color: '#10b981', icon: '✅' },
    reject_request: { label: 'رفض طلب', color: '#ef4444', icon: '❌' },
    archive_request: { label: 'أرشفة طلب', color: '#6366f1', icon: '📁' },
    upload_document: { label: 'رفع وثيقة', color: '#0ea5e9', icon: '📄' },
    delete_document: { label: 'حذف وثيقة', color: '#f59e0b', icon: '🗑️' }
  };

  body.innerHTML = `
    ${filterPillsHTML()}
    <div style="margin:16px 0 8px;display:flex;align-items:center;justify-content:space-between;">
      <h3 style="font-family:'Cairo',sans-serif;font-size:16px;font-weight:800;color:var(--fg);margin:0;">🛡️ سجل العمليات</h3>
      <span style="font-size:12px;color:var(--muted);">${logs.length} عملية مسجلة</span>
    </div>
    ${logs.length === 0
      ? `<div class="panel">${emptyState('archive', 'لا توجد عمليات مسجلة', 'ستظهر العمليات هنا بعد قبول أو رفض أي طلب')}</div>`
      : `<div class="admin-req-list">
          ${logs.map(log => {
            const meta = ACTION_LABELS[log.action] || { label: log.action, color: '#6b7280', icon: '⚙️' };
            let ts = '';
            if (log.timestamp) {
              try { ts = (log.timestamp.toDate ? log.timestamp.toDate() : new Date(log.timestamp)).toLocaleString('ar-DZ'); } catch {}
            }
            const svcLabel = log.operatorService ? ` · ${t('service.' + log.operatorService) || log.operatorService}` : '';
            const targetSvc = log.targetService ? ` (${t('service.' + log.targetService) || log.targetService})` : '';
            return `
              <div class="admin-req-card" style="border-right:4px solid ${meta.color};">
                <div class="admin-req-header">
                  <span class="admin-req-icon" style="font-size:20px;">${meta.icon}</span>
                  <div class="admin-req-info">
                    <strong style="color:${meta.color};">${meta.label}</strong>
                    ${log.requestTitle ? `<div style="font-size:13px;color:var(--fg);margin-top:2px;">${escapeHtml(log.requestTitle)}</div>` : ''}
                    ${log.targetUser ? `<span class="admin-req-meta">المعني: <em>${escapeHtml(log.targetUser)}${escapeHtml(targetSvc)}</em></span>` : ''}
                  </div>
                  <span style="font-size:10px;color:var(--muted);white-space:nowrap;">${ts}</span>
                </div>
                <div style="margin-top:8px;padding:7px 12px;background:var(--surface);border-radius:8px;font-size:12px;color:var(--muted);display:flex;align-items:center;gap:6px;">
                  <span style="font-size:14px;">👤</span>
                  <span style="color:var(--fg);font-weight:700;">${escapeHtml(log.operatorName || 'الإدارة')}</span>
                  ${log.operatorPosition ? `<span>· ${escapeHtml(log.operatorPosition)}</span>` : ''}
                  ${svcLabel ? `<span style="padding:1px 7px;border-radius:20px;background:var(--primary-light,#eef2ff);color:var(--primary);">${svcLabel}</span>` : ''}
                </div>
              </div>`;
          }).join('')}
        </div>`}`;

  bindFilterPills(body, () => renderAuditLog(body));
}

// =====================================================================
//  ATTENDANCE TAB
// =====================================================================
async function renderAttendance(host) {
  const isAdmin = state.user?.role === 'staff';
  const records = isAdmin ? await getAllAttendance() : await getUserAttendance(state.user?.uid);

  const SERVICE_LABELS = {
    professors: 'مصلحة الأساتذة',
    admin: 'مصلحة الموظفين',
    contractors: 'مصلحة الأعوان المتعاقدين'
  };

  const rowHTML = (r) => {
    const statusBadge = r.checkOut
      ? `<span style="background:#d1fae5;color:#065f46;padding:2px 10px;border-radius:20px;font-size:12px;font-weight:700;">مكتمل</span>`
      : r.checkIn
        ? `<span style="background:#dbeafe;color:#1e40af;padding:2px 10px;border-radius:20px;font-size:12px;font-weight:700;">داخل</span>`
        : `<span style="background:#f3f4f6;color:#6b7280;padding:2px 10px;border-radius:20px;font-size:12px;font-weight:700;">غائب</span>`;
    const deptLabel = SERVICE_LABELS[r.userDept] || r.userDept || '—';
    const hours = r.workDuration ? Math.floor(r.workDuration / 60) : 0;
    const mins  = r.workDuration ? r.workDuration % 60 : 0;
    const duration = r.workDuration ? `${hours}س ${mins}د` : '—';
    return `
      <tr data-rec-id="${r.id}">
        ${isAdmin ? `<td><div style="font-weight:700;font-size:14px;">${escapeHtml(r.userName || '—')}</div><div style="font-size:11px;color:var(--muted);">${escapeHtml(r.userPosition || '')}</div></td>
        <td style="font-size:12px;">${escapeHtml(deptLabel)}</td>` : ''}
        <td style="font-family:monospace;">${r.date || '—'}</td>
        <td><span style="color:#10b981;font-weight:700;">${r.checkIn || '—'}</span></td>
        <td><span style="color:#6366f1;font-weight:700;">${r.checkOut || '—'}</span></td>
        <td>${duration}</td>
        <td>${r.lateMinutes > 0 ? `<span style="color:#ef4444;">+${r.lateMinutes}د</span>` : '<span style="color:#10b981;">في الوقت</span>'}</td>
        <td>${statusBadge}</td>
        ${isAdmin ? `<td><button class="btn-small btn-delete att-del-btn" data-att-id="${r.id}" title="حذف السجل" style="padding:4px 8px;font-size:12px;">🗑️</button></td>` : ''}
      </tr>`;
  };

  host.innerHTML = `
    <h2 class="dash-h1">${t('tabs.attendance')}</h2>
    <p class="dash-sub">${isAdmin ? 'سجل حضور وانصراف جميع الموظفين' : t('tabs.attendanceSub')}</p>

    <div class="attendance-actions" style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:20px;">
      <div style="display:flex;align-items:center;gap:8px;background:var(--card-solid);border:1px solid var(--border);border-radius:10px;padding:8px 14px;font-size:14px;color:var(--muted);">
        📊 إجمالي السجلات: <strong style="color:var(--fg)">${records.length}</strong>
      </div>
      ${!isAdmin ? `<button class="btn-secondary" onclick="openQRScanner()" style="display:flex;align-items:center;gap:8px;">
        ${svg(ICONS.qr)} مسح QR لتسجيل الحضور
      </button>` : ''}
    </div>

    <div class="panel" style="overflow-x:auto;">
      <table class="attendance-table" style="width:100%;min-width:700px;border-collapse:collapse;">
        <thead>
          <tr style="background:var(--surface);text-align:right;">
            ${isAdmin ? `<th style="padding:12px 10px;font-size:13px;color:var(--muted);">الموظف</th>
            <th style="padding:12px 10px;font-size:13px;color:var(--muted);">المصلحة</th>` : ''}
            <th style="padding:12px 10px;font-size:13px;color:var(--muted);">التاريخ</th>
            <th style="padding:12px 10px;font-size:13px;color:var(--muted);">الدخول</th>
            <th style="padding:12px 10px;font-size:13px;color:var(--muted);">الخروج</th>
            <th style="padding:12px 10px;font-size:13px;color:var(--muted);">مدة العمل</th>
            <th style="padding:12px 10px;font-size:13px;color:var(--muted);">الانضباط</th>
            <th style="padding:12px 10px;font-size:13px;color:var(--muted);">الحالة</th>
            ${isAdmin ? `<th style="padding:12px 10px;font-size:13px;color:var(--muted);">حذف</th>` : ''}
          </tr>
        </thead>
        <tbody id="attendanceTbody">
          ${records.length > 0
            ? records.map(rowHTML).join('')
            : `<tr><td colspan="${isAdmin ? 9 : 6}" style="text-align:center;padding:48px;color:var(--muted);">لا توجد سجلات حضور بعد</td></tr>`}
        </tbody>
      </table>
    </div>`;

  if (isAdmin) {
    host.querySelectorAll('.att-del-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const ok = await showConfirm('حذف السجل', 'هل تريد حذف هذا السجل نهائياً؟');
        if (!ok) return;
        const result = await deleteAttendance(btn.dataset.attId);
        if (result.success) {
          btn.closest('tr').remove();
          showToast('تم حذف السجل ✓', 'info');
        } else {
          showToast('تعذر الحذف: ' + result.error, 'error');
        }
      });
    });
  }
}

window.openQRScanner = function() {
  const modal = document.getElementById('qrScannerModal');
  const video = document.getElementById('qrVideo');
  const canvas = document.getElementById('qrCanvas');
  const statusEl = document.getElementById('qrScanStatus');
  const closeBtn = document.getElementById('qrScannerClose');
  if (!modal) { showToast('عنصر الماسح غير موجود', 'error'); return; }

  modal.style.display = 'flex';
  let stream = null;
  let scanLoop = null;
  let lastScan = 0;

  function stopScanner() {
    if (scanLoop) { cancelAnimationFrame(scanLoop); scanLoop = null; }
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    modal.style.display = 'none';
  }

  closeBtn.onclick = stopScanner;

  async function startCamera() {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
      video.srcObject = stream;
      await video.play();
      statusEl.textContent = 'وجّه الكاميرا نحو رمز QR...';
      scanFrame();
    } catch(err) {
      statusEl.textContent = 'تعذر الوصول إلى الكاميرا: ' + err.message;
    }
  }

  function scanFrame() {
    if (!video.videoWidth) { scanLoop = requestAnimationFrame(scanFrame); return; }
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const code = typeof jsQR !== 'undefined' ? jsQR(imageData.data, imageData.width, imageData.height, { inversionAttempts: 'dontInvert' }) : null;
    if (code && Date.now() - lastScan > 3000) {
      lastScan = Date.now();
      handleQRResult(code.data);
    } else {
      scanLoop = requestAnimationFrame(scanFrame);
    }
  }

  async function handleQRResult(data) {
    statusEl.textContent = 'تم المسح! جاري تسجيل الحضور...';
    let uid = state.user?.uid;
    let parsedName = friendlyName(state.user?.name || state.user?.email || '');
    try {
      const parsed = JSON.parse(data);
      if (parsed.uid) uid = parsed.uid;
      if (parsed.name) parsedName = parsed.name;
    } catch { uid = uid || data; }

    if (!uid) {
      statusEl.textContent = 'بيانات QR غير صالحة';
      setTimeout(() => { scanLoop = requestAnimationFrame(scanFrame); }, 2000);
      return;
    }

    const result = await recordQRAttendance(uid, data);
    if (result.success) {
      let msg = '';
      if (result.type === 'in') {
        msg = `✓ تم تسجيل الدخول: ${parsedName} — الساعة ${result.time}`;
        if (result.lateMinutes > 0) msg += ` (تأخر ${result.lateMinutes} دقيقة)`;
      } else {
        const hours = result.workDuration ? Math.floor(result.workDuration / 60) : 0;
        const mins = result.workDuration ? result.workDuration % 60 : 0;
        msg = `✓ تم تسجيل الانصراف: ${parsedName} — ${hours}س ${mins}د عمل`;
      }
      statusEl.textContent = msg;
      showToast(msg, 'success');
      setTimeout(() => {
        stopScanner();
        renderAttendance(document.getElementById('dashContent'));
      }, 2500);
    } else if (result.error === 'already_complete') {
      statusEl.textContent = `سجل اليوم مكتمل: دخول ${result.checkIn} — خروج ${result.checkOut}`;
      setTimeout(() => { stopScanner(); }, 3000);
    } else {
      statusEl.textContent = 'حدث خطأ أثناء تسجيل الحضور: ' + (result.error || '');
      setTimeout(() => { scanLoop = requestAnimationFrame(scanFrame); }, 2000);
    }
  }

  startCamera();
};

// =====================================================================
//  HOME-PAGE QR SCANNER (no login required)
// =====================================================================
window.openHomeQRScanner = function() {
  const modal = document.getElementById('qrScannerModal');
  const video = document.getElementById('qrVideo');
  const canvas = document.getElementById('qrCanvas');
  const statusEl = document.getElementById('qrScanStatus');
  const closeBtn = document.getElementById('qrScannerClose');
  if (!modal) { alert('عنصر الماسح غير موجود'); return; }

  modal.style.display = 'flex';
  let stream = null;
  let scanLoop = null;
  let lastScan = 0;

  function stopScanner() {
    if (scanLoop) { cancelAnimationFrame(scanLoop); scanLoop = null; }
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    modal.style.display = 'none';
  }

  closeBtn.onclick = stopScanner;

  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
    .then(s => {
      stream = s;
      video.srcObject = s;
      return video.play();
    })
    .then(() => {
      statusEl.textContent = 'وجّه الكاميرا نحو رمز QR الخاص بالموظف...';
      scanFrame();
    })
    .catch(err => {
      statusEl.textContent = 'تعذر الوصول إلى الكاميرا: ' + err.message;
    });

  function scanFrame() {
    if (!video.videoWidth) { scanLoop = requestAnimationFrame(scanFrame); return; }
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const code = typeof jsQR !== 'undefined' ? jsQR(imageData.data, imageData.width, imageData.height, { inversionAttempts: 'dontInvert' }) : null;
    if (code && Date.now() - lastScan > 3000) {
      lastScan = Date.now();
      handleHomeQR(code.data);
    } else {
      scanLoop = requestAnimationFrame(scanFrame);
    }
  }

  async function handleHomeQR(data) {
    statusEl.textContent = 'تم المسح! جاري تسجيل الحضور...';
    let uid = null;
    try {
      const parsed = JSON.parse(data);
      uid = parsed.uid || null;
    } catch { uid = data; }

    if (!uid) {
      statusEl.textContent = 'بيانات QR غير صالحة — لم يُعثر على معرّف المستخدم';
      setTimeout(() => { scanLoop = requestAnimationFrame(scanFrame); }, 2500);
      return;
    }

    const result = await recordQRAttendance(uid, data);
    if (result.success) {
      const name = result.userName || uid.slice(-6);
      let msg = '';
      if (result.type === 'in') {
        msg = `✅ تم تسجيل الدخول\n${name}\nالساعة ${result.time}`;
        if (result.lateMinutes > 0) msg += `\n(تأخر ${result.lateMinutes} دقيقة)`;
      } else {
        const h = result.workDuration ? Math.floor(result.workDuration / 60) : 0;
        const m = result.workDuration ? result.workDuration % 60 : 0;
        msg = `✅ تم تسجيل الانصراف\n${name}\nمدة العمل: ${h}س ${m}د`;
      }
      statusEl.textContent = msg;
      setTimeout(() => stopScanner(), 3500);
    } else if (result.error === 'already_complete') {
      statusEl.textContent = `سجل اليوم مكتمل ✓\nدخول: ${result.checkIn} — خروج: ${result.checkOut}`;
      setTimeout(() => stopScanner(), 3500);
    } else {
      statusEl.textContent = 'حدث خطأ: ' + (result.error || '');
      setTimeout(() => { scanLoop = requestAnimationFrame(scanFrame); }, 2500);
    }
  }
};

// Dummy openIssueDocModal — search box + print button handles this
window.openIssueDocModal = function() {
  const empSearchInput = document.getElementById('empSearchInput');
  if (empSearchInput) { empSearchInput.focus(); }
};

// =====================================================================
//  UTILITY FUNCTIONS
// =====================================================================
function formatDate(timestamp) {
  if (!timestamp) return '-';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  const locale = { ar: 'ar-DZ', fr: 'fr-FR', en: 'en-US' }[state.language] || 'ar-DZ';
  return date.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
}

function showToast(msg, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  
  setTimeout(() => toast.remove(), 3000);
}

// =====================================================================
//  INITIALIZATION
// =====================================================================
function init() {
  console.log('[App] Initializing...');
  
  applyTheme(state.theme);
  applyLanguage(state.language);
  updateLiveTime();

  // Theme toggle
  document.getElementById('themeToggle')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    saveState();
  });

  // Language buttons
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.addEventListener('click', () => {
      applyLanguage(b.dataset.lang);
      saveState();
    });
  });

  // Navigation buttons
  document.querySelectorAll('[data-go]').forEach(b => {
    b.addEventListener('click', () => showPage(b.dataset.go));
  });

  // Guest login
  document.querySelectorAll('[data-act="guest"]').forEach(b => {
    b.addEventListener('click', doGuestLogin);
  });

  // Service selection
  document.querySelectorAll('[data-service]').forEach(b => {
    b.addEventListener('click', () => {
      state.selectedService = b.dataset.service;
      saveState();
      showPage('login');
    });
  });

  // Login form
  document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    await doLogin('user', state.selectedService, fd.get('email'), fd.get('password'), false);
  });

  // Staff login form
  document.getElementById('staffLoginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    await doLogin('staff', null, fd.get('email'), fd.get('password'), true);
  });

  // Sidebar navigation
  document.querySelectorAll('.side-link').forEach(b => {
    b.addEventListener('click', () => {
      state.activeTab = b.dataset.tab;
      saveState();
      renderDashboard();
    });
  });

  // Logout
  document.getElementById('logoutBtn')?.addEventListener('click', doLogout);

  // Listen to auth state changes (only for page refresh / auto-login scenarios)
  onAuthChange(async (user) => {
    console.log('[App] Auth state changed:', user ? user.email : 'logged out');
    // Only auto-navigate if we're not already logged in via state
    if (user && !state.user) {
      const userData = await getUserData(user.uid);
      state.user = { 
        uid: user.uid, 
        email: user.email, 
        ...(userData || {}) 
      };
      state.activeTab = state.user.role === 'staff' ? 'admin' : 'services';
      saveState();
      showPage('dashboard');
    }
  });

  // Check if user is already logged in
  if (state.user) {
    console.log('[App] User already logged in:', state.user.email);
    showPage('dashboard');
  } else {
    showPage('home');
  }
  
  console.log('[App] Initialization complete');
}

// =====================================================================
//  NOTIFICATIONS SYSTEM
// =====================================================================
let _notifUnsubscribe = null;

function initNotifications() {
  if (!state.user?.uid || state.user.role === 'guest') return;
  
  const bellWrap = document.getElementById('notifBell');
  const bellBtn = document.getElementById('notifBellBtn');
  const dropdown = document.getElementById('notifDropdown');
  const countBadge = document.getElementById('notifCount');
  const list = document.getElementById('notifList');
  const markAll = document.getElementById('notifMarkAll');
  
  if (bellWrap) bellWrap.hidden = false;
  
  bellBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.hidden = !dropdown.hidden;
    if (!dropdown.hidden) loadNotifications();
  });
  
  document.addEventListener('click', () => {
    if (dropdown) dropdown.hidden = true;
  });
  
  markAll?.addEventListener('click', async () => {
    await markNotificationsRead(state.user.uid);
    loadNotifications();
  });
  
  loadNotifications();
}

async function loadNotifications() {
  const countBadge = document.getElementById('notifCount');
  const list = document.getElementById('notifList');
  if (!state.user?.uid) return;
  
  try {
    const notifs = await getUserNotifications(state.user.uid);
    const unread = notifs.filter(n => !n.read);
    
    if (countBadge) {
      countBadge.textContent = unread.length;
      countBadge.hidden = unread.length === 0;
    }
    
    if (list) {
      if (notifs.length === 0) {
        list.innerHTML = '<div class="notif-empty">لا توجد إشعارات</div>';
      } else {
        list.innerHTML = notifs.slice(0, 15).map(n => `
          <div class="notif-item ${n.read ? '' : 'notif-unread'}">
            <div class="notif-item-icon">${n.type === 'request_update' ? '📋' : n.type === 'message' ? '💬' : '🔔'}</div>
            <div class="notif-item-body">
              <div class="notif-item-text">${escapeHtml(n.message || n.title || 'إشعار جديد')}</div>
              <div class="notif-item-time">${n.createdAt ? formatDate(n.createdAt) : ''}</div>
            </div>
            ${!n.read ? '<div class="notif-dot"></div>' : ''}
          </div>`).join('');
      }
    }
  } catch(e) {
    if (list) list.innerHTML = '<div class="notif-empty">تعذر تحميل الإشعارات</div>';
  }
}

// =====================================================================
//  CUSTOM CONFIRM DIALOG
// =====================================================================
function showConfirm(title, msg) {
  return new Promise(resolve => {
    const dialog = document.getElementById('confirmDialog');
    const titleEl = document.getElementById('confirmTitle');
    const msgEl = document.getElementById('confirmMsg');
    const yesBtn = document.getElementById('confirmYes');
    const noBtn = document.getElementById('confirmNo');
    
    if (!dialog) { resolve(window.confirm(msg || title)); return; }
    
    if (titleEl) titleEl.textContent = title || 'تأكيد';
    if (msgEl) msgEl.textContent = msg || '';
    dialog.style.display = 'flex';
    
    const cleanup = (result) => {
      dialog.style.display = 'none';
      yesBtn.onclick = null;
      noBtn.onclick = null;
      resolve(result);
    };
    
    yesBtn.onclick = () => cleanup(true);
    noBtn.onclick = () => cleanup(false);
  });
}

// Override native confirm() with custom dialog
window._nativeConfirm = window.confirm.bind(window);

// Start the app
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
