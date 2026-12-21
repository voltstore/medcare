import site from './content/site.json';

export const PAGES = ['index', 'services', 'doctors', 'contact'];

export const SPECS = ['endo', 'ortho', 'kids', 'prost', 'gum', 'general'];

const LABELS = {
  ar: {
    nav: { index: 'الرئيسية', services: 'الخدمات', doctors: 'الأطباء', contact: 'الفروع والحجز' },
    langLabel: 'EN', book: 'احجز موعدك', close: 'إغلاق', more: 'اعرف المزيد', scroll: 'مرّر',
    heroBook: 'احجز موعدك', heroDoctors: 'تعرّف على الأطباء',
    heroStats: ['طبيباً وطبيبة', 'استشاريين', 'فرعان'],
    servicesEyebrow: 'خدماتنا', servicesTitle: 'كل ما تحتاجه ابتسامتك\nتحت سقف واحد.', allServices: 'جميع الخدمات',
    servicesLead: 'عشر تخصصات وخدمات يقدمها استشاريون وأخصائيون في فرعين بالمدينة المنورة.',
    fearEyebrow: 'راحتك أولاً', fearTitle: 'خايف من طبيب الأسنان؟', fearLead: 'لك خيارات تجعل العلاج هادئاً ومريحاً من أول لحظة.',
    fear: [
      { t: 'التسكين بالاستنشاق', d: 'أكسيد النيتروز والأكسجين لتهدئة القلق وأنت واعٍ ومرتاح، بإشراف استشارية معتمدة من الهيئة السعودية للتخصصات الصحية.' },
      { t: 'العلاج تحت التخدير الكلي', d: 'علاج شامل في جلسة واحدة دون ألم، مناسب للأطفال ولمن يعانون قلقاً شديداً من علاج الأسنان.' },
      { t: 'رعاية خاصة للأطفال', d: 'قسم مرح وأطباء أطفال يعرفون كيف يكسبون ثقة طفلك، مع رعاية ذوي الاحتياجات الخاصة.' },
    ],
    teamEyebrow: 'نخبة الاستشاريين', teamTitle: 'خبرة أكاديمية\nتثق بها.', teamLead: 'أساتذة في جامعة طيبة وحاصلون على البورد والدكتوراه من كندا وبريطانيا وأمريكا.', allDocs: 'جميع الأطباء',
    rank: { consultant: 'استشاري', registrar: 'نائب أول', specialist: 'أخصائي', general: 'طبيب عام' },
    rankF: { consultant: 'استشارية', registrar: 'نائب أول', specialist: 'أخصائية', general: 'طبيبة عامة' },
    spec: { all: 'الكل', consultants: 'الاستشاريون', endo: 'علاج الجذور', ortho: 'التقويم', kids: 'أسنان الأطفال', prost: 'التركيبات والتجميل', gum: 'اللثة والزراعة', general: 'طب الأسنان العام' },
    quals: 'المؤهلات والخبرات', exp: 'مجال الخبرة', days: 'مواعيد التواجد', bookDoc: 'احجز مع الطبيب', reviewsOf: 'من آراء المراجعين',
    casesEyebrow: 'نتائج حقيقية', casesTitle: 'قبل وبعد.', casesLead: 'اسحب الخط لترى الفرق. حالات حقيقية من عيادات ميدكير.', before: 'قبل', after: 'بعد', caseBy: 'الطبيب المعالج',
    reviewsEyebrow: 'آراء المراجعين', reviewsTitle: 'نعتز بثقتكم.', google: 'تقييم ★★★★★',
    branchesEyebrow: 'فروعنا', branchesTitle: 'فرعان قريبان منك\nفي المدينة المنورة.', openMap: 'الموقع على الخريطة', call: 'اتصال', hours: 'أوقات العمل',
    ctaTitle: 'ابتسامتك القادمة\nتبدأ بموعد.', ctaText: 'اختر الفرع والخدمة والطبيب، ونؤكد موعدك في أسرع وقت.',
    pageServices: 'خدمات متكاملة\nلابتسامة صحية.', pageServicesLead: 'من علاج الجذور بالمايكروسكوب إلى التقويم الشفاف والزراعة؛ تعرّف على كل خدمة والأطباء المختصين بها.',
    pageDoctors: 'أطباء تثق بهم\nعائلتك.', pageDoctorsLead: '19 طبيباً وطبيبة بينهم 8 استشاريين. اختر التخصص، واضغط على أي طبيب لتعرف مؤهلاته وتحجز معه.',
    pageContact: 'احجز موعدك\nبخطوة واحدة.', pageContactLead: 'فرعان في العزيزية وسلطانة، بدوام يومي حتى المساء.',
    svcDoctors: 'الأطباء المختصون', bookSvc: 'احجز هذه الخدمة', includes: 'تشمل',
    unified: 'الرقم الموحد',
    form: {
      title: 'طلب موعد', name: 'الاسم الكامل', phone: 'رقم الجوال', branch: 'الفرع', service: 'الخدمة', doctor: 'الطبيب (اختياري)', anyDoctor: 'أي طبيب متاح', anyService: 'استشارة / فحص',
      time: 'الوقت المفضل', times: ['صباحاً', 'مساءً', 'أي وقت'], note: 'ملاحظات (اختياري)', send: 'إرسال الطلب عبر واتساب',
      hint: 'سيفتح واتساب برسالة جاهزة فيها بيانات طلبك.', errName: 'يرجى كتابة الاسم', errPhone: 'يرجى كتابة رقم جوال صحيح', errBranch: 'يرجى اختيار الفرع',
      greet: 'السلام عليكم، أرغب في حجز موعد:',
      callTitle: 'الحجز عبر الرقم الموحد', callText: 'يسعد فريق الاستقبال بحجز موعدك وتحديد الطبيب المناسب لحالتك.',
    },
    waBook: 'السلام عليكم، أرغب في حجز موعد.',
    waBookDoc: (d) => `السلام عليكم، أرغب في حجز موعد مع ${d}.`,
    waBookSvc: (s) => `السلام عليكم، أرغب في حجز موعد لخدمة: ${s}.`,
    follow: 'تابعنا', rights: 'جميع الحقوق محفوظة', terms: 'تطبق الشروط والأحكام',
    marquee: ['علاج الجذور بالمايكروسكوب', 'التقويم الشفاف', 'زراعة الأسنان', 'أسنان الأطفال', 'التبييض', 'العدسات التجميلية', 'علاج اللثة', 'التخدير الكلي'],
  },
  en: {
    nav: { index: 'Home', services: 'Services', doctors: 'Doctors', contact: 'Branches & booking' },
    langLabel: 'ع', book: 'Book a visit', close: 'Close', more: 'Learn more', scroll: 'Scroll',
    heroBook: 'Book a visit', heroDoctors: 'Meet the doctors',
    heroStats: ['Dentists', 'Consultants', 'Branches'],
    servicesEyebrow: 'Our services', servicesTitle: 'Everything your smile needs,\nunder one roof.', allServices: 'All services',
    servicesLead: 'Ten specialties and services delivered by consultants and specialists across two branches in Madinah.',
    fearEyebrow: 'Your comfort first', fearTitle: 'Afraid of the dentist?', fearLead: 'You have options that make treatment calm and comfortable from the very first moment.',
    fear: [
      { t: 'Inhalation sedation', d: 'Nitrous oxide and oxygen to calm anxiety while you stay awake and relaxed, led by a certified consultant.' },
      { t: 'General anaesthesia', d: 'Complete treatment in one painless session, ideal for children and anyone with severe dental anxiety.' },
      { t: 'Special care for children', d: 'A playful department and paediatric dentists who earn your child’s trust, including care for special needs.' },
    ],
    teamEyebrow: 'Our consultants', teamTitle: 'Academic expertise\nyou can trust.', teamLead: 'Taibah University faculty with board certifications and doctorates from Canada, the UK and the US.', allDocs: 'All doctors',
    rank: { consultant: 'Consultant', registrar: 'Senior registrar', specialist: 'Specialist', general: 'General dentist' },
    rankF: { consultant: 'Consultant', registrar: 'Senior registrar', specialist: 'Specialist', general: 'General dentist' },
    spec: { all: 'All', consultants: 'Consultants', endo: 'Endodontics', ortho: 'Orthodontics', kids: 'Paediatric', prost: 'Prosthetics & cosmetic', gum: 'Gums & implants', general: 'General dentistry' },
    quals: 'Qualifications', exp: 'Areas of expertise', days: 'Clinic days', bookDoc: 'Book with this doctor', reviewsOf: 'What patients say',
    casesEyebrow: 'Real results', casesTitle: 'Before & after.', casesLead: 'Drag the line to see the difference. Real cases from Medcare clinics.', before: 'Before', after: 'After', caseBy: 'Treated by',
    reviewsEyebrow: 'Patient reviews', reviewsTitle: 'We value your trust.', google: 'Rated ★★★★★',
    branchesEyebrow: 'Our branches', branchesTitle: 'Two branches\nclose to you in Madinah.', openMap: 'Open in Maps', call: 'Call', hours: 'Opening hours',
    ctaTitle: 'Your next smile\nstarts with a visit.', ctaText: 'Choose the branch, service and doctor, and we will confirm your appointment quickly.',
    pageServices: 'Complete care\nfor a healthy smile.', pageServicesLead: 'From microscope root canals to clear aligners and implants: explore every service and the doctors behind it.',
    pageDoctors: 'Doctors your\nfamily can trust.', pageDoctorsLead: '19 dentists, including 8 consultants. Choose a specialty, and tap any doctor to see their qualifications and book.',
    pageContact: 'Book your visit\nin one step.', pageContactLead: 'Two branches, in Al-Aziziyah and Sultana, open every day into the evening.',
    svcDoctors: 'Specialist doctors', bookSvc: 'Book this service', includes: 'Includes',
    unified: 'Unified number',
    form: {
      title: 'Appointment request', name: 'Full name', phone: 'Mobile number', branch: 'Branch', service: 'Service', doctor: 'Doctor (optional)', anyDoctor: 'Any available doctor', anyService: 'Consultation / check-up',
      time: 'Preferred time', times: ['Morning', 'Evening', 'Any time'], note: 'Notes (optional)', send: 'Send request on WhatsApp',
      hint: 'WhatsApp opens with a ready message containing your request.', errName: 'Please enter your name', errPhone: 'Please enter a valid mobile number', errBranch: 'Please choose a branch',
      greet: 'Hello, I would like to book an appointment:',
      callTitle: 'Book through our unified number', callText: 'Our reception team will gladly book your visit and match you with the right doctor.',
    },
    waBook: 'Hello, I would like to book an appointment.',
    waBookDoc: (d) => `Hello, I would like to book an appointment with ${d}.`,
    waBookSvc: (s) => `Hello, I would like to book an appointment for: ${s}.`,
    follow: 'Follow us', rights: 'All rights reserved', terms: 'Terms and conditions apply',
    marquee: ['Microscope root canals', 'Clear aligners', 'Dental implants', 'Children’s dentistry', 'Whitening', 'Veneers', 'Gum care', 'General anaesthesia'],
  },
};

export function ctx(lang, page) {
  const isAr = lang === 'ar';
  const L = LABELS[lang];
  const root = isAr ? './' : '../';
  const file = (p) => (p === 'index' ? 'index.html' : `${p}.html`);
  const has = (v) => typeof v === 'string' && v.trim().length > 0;
  const t = (o, k) => (o?.[`${k}_${lang}`] ?? '').toString().trim();
  const u = (path) => (has(path) && path.startsWith('/') ? root + path.slice(1) : path || '');
  const href = (p) => (isAr ? root : root + 'en/') + file(p);
  const otherHref = isAr ? root + 'en/' + file(page) : root + file(page);
  const lines = (s) => (s || '').split('\n').map((x) => x.trim()).filter(Boolean);
  const digits = (s) => (s || '').replace(/\D/g, '');
  const wa = (num, msg = '') => {
    let n = digits(num);
    if (!n) return '';
    if (n.startsWith('05')) n = '966' + n.slice(1);
    else if (n.startsWith('5') && n.length === 9) n = '966' + n;
    return `https://wa.me/${n}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
  };
  const tel = (num) => (has(num) ? `tel:${num.replace(/[^\d+]/g, '')}` : '');
  const filled = (obj, key) => Object.entries(obj || {}).filter(([, x]) => has(t(x, key)));
  const C = site.contact || {};
  const mainWa = C.whatsapp || '';

  const branches = filled(site.branches, 'name').map(([id, b]) => ({
    id, ...b, name: t(b, 'name'), address: t(b, 'address'), hours: lines(t(b, 'hours')).map((h) => h.split('|').map((s) => s.trim())),
    img: u(b.image), tel: tel(b.phone || C.phone), phone: b.phone || C.phone, waNum: b.whatsapp || mainWa,
  }));
  const branch = (id) => branches.find((b) => b.id === id);
  const services = filled(site.services, 'title').map(([id, s]) => ({
    id, key: s.key || id, title: t(s, 'title'), desc: t(s, 'desc'), list: lines(t(s, 'list')), img: u(s.image),
  }));
  const service = (key) => services.find((s) => s.key === key);
  const rankOrder = { consultant: 0, registrar: 1, specialist: 2, general: 3 };
  const doctors = filled(site.doctors, 'name').map(([id, d], i) => {
    const name = t(d, 'name');
    const female = d.gender === 'f';
    const rank = d.rank || 'general';
    return {
      id, i, name, title: t(d, 'title'), rank, rankLabel: (female ? L.rankF : L.rank)[rank], female,
      spec: d.spec || 'general', specLabel: L.spec[d.spec || 'general'],
      branchIds: d.branch === 'both' ? branches.map((b) => b.id) : d.branch ? [d.branch] : [],
      days: t(d, 'days'), quals: lines(t(d, 'quals')), exp: lines(t(d, 'exp')), img: u(d.image),
      book: wa(mainWa, L.waBookDoc(name)),
    };
  }).sort((a, b) => rankOrder[a.rank] - rankOrder[b.rank] || a.i - b.i);
  const doctor = (id) => doctors.find((d) => d.id === id);
  const reviews = filled(site.reviews, 'text').map(([id, r]) => ({ id, text: t(r, 'text'), author: r.author || '', doctor: doctor(r.doctor) }));
  const cases = filled(site.cases, 'title').filter(([, x]) => has(x.before) && has(x.after)).map(([id, x]) => ({ id, title: t(x, 'title'), doctor: doctor(x.doctor), before: u(x.before), after: u(x.after) }));
  const SVC = { endo: ['endo'], ortho: ['ortho'], kids: ['kids'], ga: ['kids'], implant: ['gum', 'prost'], prost: ['prost'], gum: ['gum'], white: ['general'], jaw: [], general: ['general'] };
  const specDoctors = (key) => doctors.filter((d) => (SVC[key] || [key]).includes(d.spec));
  const initials = (name) => name.replace(/^(د\.|Dr\.)\s*/, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w.replace(/^(ال|Al-)/, '')[0]).join(isAr ? ' ' : '');
  const socials = [
    ['instagram', C.instagram], ['x', C.x], ['tiktok', C.tiktok], ['snapchat', C.snapchat],
  ].filter(([, v]) => has(v));

  return {
    lang, isAr, page, root, has, t, u, href, otherHref, site, L, lines, file,
    pad2: (i) => String(i + 1).padStart(2, '0'),
    wa, tel, mainWa, phone: C.phone || '', phoneTel: tel(C.phone), branches, branch, services, service, doctors, doctor, reviews, cases, specDoctors, initials, socials,
    bookLink: wa(mainWa, L.waBook),
  };
}
