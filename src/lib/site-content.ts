export type Locale =
  | "zh"
  | "en"
  | "ja"
  | "ko"
  | "fr"
  | "de"
  | "es"
  | "pt"
  | "ru"
  | "ar"
  | "hi";

export type SectionId =
  | "home"
  | "profile"
  | "portfolio"
  | "gallery"
  | "guestbook"
  | "hidden";

export type SectionContent = {
  id: SectionId;
  navLabel: string;
  title: string;
  subtitle: string;
  detail: string;
};

export type LocalePack = {
  localeLabel: string;
  name: string;
  role: string;
  scrollHint: string;
  navHeading: string;
  sections: SectionContent[];
  detailButton: string;
  viewAllButton: string;
  backHome: string;
  languageLabel: string;
  themeLabel: string;
  adminLabel: string;
  guestbook: {
    placeholderName: string;
    placeholderMessage: string;
    submit: string;
    noMessage: string;
  };
  hidden: {
    lockTitle: string;
    lockText: string;
    requestButton: string;
    pending: string;
  };
};

const SECTION_TEXT: Record<Locale, Record<SectionId, [string, string]>> = {
  zh: {
    home: ["主页", "欢迎来到我的个人网站。"],
    profile: ["个人简介", "赛道之外，我把灵感写成作品与故事。"],
    portfolio: ["作品集", "精选项目，强调美感、速度与体验细节。"],
    gallery: ["画廊", "记录灵感、旅途和瞬间。"],
    guestbook: ["留言板", "你可以在这里留下想法，我会认真阅读。"],
    hidden: ["隐藏内容", "该区域需要你授权后才可访问。"],
  },
  en: {
    home: ["Home", "Welcome to my personal website."],
    profile: ["Profile", "Beyond the track, I turn ideas into work and stories."],
    portfolio: ["Portfolio", "Selected work with design quality, speed and craft."],
    gallery: ["Gallery", "A visual diary of ideas, travel and moments."],
    guestbook: ["Guestbook", "Leave a note here. I read every message."],
    hidden: ["Hidden Content", "This area is available only after your approval."],
  },
  ja: {
    home: ["ホーム", "私のウェブサイトへようこそ。"],
    profile: ["プロフィール", "コース外では、着想を作品と物語に変えます。"],
    portfolio: ["ポートフォリオ", "美しさとスピード、体験設計にこだわった作品。"],
    gallery: ["ギャラリー", "ひらめき、旅、瞬間を記録。"],
    guestbook: ["メッセージ", "ここにメッセージを残してください。"],
    hidden: ["隠しコンテンツ", "このエリアは承認後に閲覧できます。"],
  },
  ko: {
    home: ["홈", "제 개인 웹사이트에 오신 것을 환영합니다."],
    profile: ["소개", "트랙 밖에서 아이디어를 작품과 이야기로 만듭니다."],
    portfolio: ["포트폴리오", "미감, 속도, 경험 완성도를 담은 작업들."],
    gallery: ["갤러리", "영감, 여행, 순간의 기록."],
    guestbook: ["방명록", "여기에 메시지를 남겨 주세요."],
    hidden: ["숨김 콘텐츠", "승인 후에만 접근 가능한 영역입니다."],
  },
  fr: {
    home: ["Accueil", "Bienvenue sur mon site personnel."],
    profile: ["Profil", "Au-dela de la piste, je transforme les idees en recits visuels."],
    portfolio: ["Portfolio", "Projets choisis avec style, vitesse et precision d'execution."],
    gallery: ["Galerie", "Carnet visuel d'idees, de voyages et de moments."],
    guestbook: ["Livre d'or", "Laissez un message, je les lis tous."],
    hidden: ["Contenu Cache", "Accessible uniquement apres validation."],
  },
  de: {
    home: ["Startseite", "Willkommen auf meiner persoenlichen Website."],
    profile: ["Profil", "Abseits der Strecke forme ich Ideen zu Werken und Geschichten."],
    portfolio: ["Portfolio", "Ausgewahlte Projekte mit Stil, Tempo und Erlebnisfokus."],
    gallery: ["Galerie", "Visuelles Tagebuch aus Ideen, Reisen und Momenten."],
    guestbook: ["Gaestebuch", "Hinterlasse eine Nachricht, ich lese alles."],
    hidden: ["Versteckter Bereich", "Nur nach Freigabe verfuegbar."],
  },
  es: {
    home: ["Inicio", "Bienvenido a mi sitio web personal."],
    profile: ["Perfil", "Fuera de pista convierto ideas en obras y relatos."],
    portfolio: ["Portafolio", "Proyectos seleccionados con diseno, ritmo y detalle."],
    gallery: ["Galeria", "Diario visual de ideas, viajes y momentos."],
    guestbook: ["Libro de visitas", "Deja un mensaje, leo todos."],
    hidden: ["Contenido oculto", "Solo disponible tras tu aprobacion."],
  },
  pt: {
    home: ["Inicio", "Bem-vindo ao meu site pessoal."],
    profile: ["Perfil", "Fora da pista, transformo ideias em trabalhos e historias."],
    portfolio: ["Portfolio", "Projetos com estilo, velocidade e foco na experiencia."],
    gallery: ["Galeria", "Diario visual de ideias, viagens e momentos."],
    guestbook: ["Livro de visitas", "Deixe uma mensagem, leio todas."],
    hidden: ["Conteudo oculto", "Disponivel apenas apos aprovacao."],
  },
  ru: {
    home: ["Главная", "Добро пожаловать на мой персональный сайт."],
    profile: ["Профиль", "За пределами трассы превращаю идеи в работы и истории."],
    portfolio: ["Портфолио", "Избранные проекты с акцентом на стиль и динамику."],
    gallery: ["Галерея", "Визуальный дневник идей, поездок и моментов."],
    guestbook: ["Гостевая книга", "Оставьте сообщение, я читаю каждое."],
    hidden: ["Скрытый раздел", "Доступ только после вашего одобрения."],
  },
  ar: {
    home: ["الرئيسية", "مرحبا بك في موقعي الشخصي."],
    profile: ["النبذة", "خارج الحلبة احول الافكار الى اعمال وقصص."],
    portfolio: ["الاعمال", "مشاريع مختارة تجمع الجمال والسرعة والتجربة."],
    gallery: ["المعرض", "مذكرات بصرية للافكار والرحلات واللحظات."],
    guestbook: ["دفتر الزوار", "اترك رسالة وساقراها."],
    hidden: ["محتوى مخفي", "الدخول بعد موافقتك فقط."],
  },
  hi: {
    home: ["होम", "मेरी व्यक्तिगत वेबसाइट पर आपका स्वागत है।"],
    profile: ["परिचय", "ट्रैक के बाहर मैं विचारों को काम और कहानियों में बदलता हूं।"],
    portfolio: ["पोर्टफोलियो", "डिजाइन, गति और अनुभव पर केंद्रित चुनिंदा प्रोजेक्ट।"],
    gallery: ["गैलरी", "आइडिया, यात्रा और पलों की विजुअल डायरी।"],
    guestbook: ["गेस्टबुक", "अपना संदेश छोड़ें, मैं सब पढ़ता हूं।"],
    hidden: ["हिडन कंटेंट", "केवल आपकी अनुमति के बाद उपलब्ध।"],
  },
};

const COMMON: Record<
  Locale,
  Omit<LocalePack, "sections" | "name" | "role" | "hidden" | "guestbook">
> = {
  zh: {
    localeLabel: "简体中文",
    scrollHint: "向下滑动探索",
    navHeading: "目录",
    detailButton: "查看详情",
    viewAllButton: "查看全部",
    backHome: "返回主页",
    languageLabel: "语言",
    themeLabel: "主题",
    adminLabel: "后台",
  },
  en: {
    localeLabel: "English",
    scrollHint: "Scroll to explore",
    navHeading: "Index",
    detailButton: "View details",
    viewAllButton: "View all",
    backHome: "Back to home",
    languageLabel: "Language",
    themeLabel: "Theme",
    adminLabel: "Admin",
  },
  ja: {
    localeLabel: "日本語",
    scrollHint: "スクロールして探索",
    navHeading: "メニュー",
    detailButton: "詳細を見る",
    viewAllButton: "すべて表示",
    backHome: "ホームへ戻る",
    languageLabel: "言語",
    themeLabel: "テーマ",
    adminLabel: "管理",
  },
  ko: {
    localeLabel: "한국어",
    scrollHint: "스크롤하여 탐색",
    navHeading: "목차",
    detailButton: "자세히 보기",
    viewAllButton: "전체 보기",
    backHome: "홈으로",
    languageLabel: "언어",
    themeLabel: "테마",
    adminLabel: "관리",
  },
  fr: {
    localeLabel: "Francais",
    scrollHint: "Faites defiler pour explorer",
    navHeading: "Menu",
    detailButton: "Voir le detail",
    viewAllButton: "Voir tout",
    backHome: "Retour accueil",
    languageLabel: "Langue",
    themeLabel: "Theme",
    adminLabel: "Admin",
  },
  de: {
    localeLabel: "Deutsch",
    scrollHint: "Scrollen zum Entdecken",
    navHeading: "Menue",
    detailButton: "Details ansehen",
    viewAllButton: "Alle ansehen",
    backHome: "Zur Startseite",
    languageLabel: "Sprache",
    themeLabel: "Thema",
    adminLabel: "Admin",
  },
  es: {
    localeLabel: "Espanol",
    scrollHint: "Desplaza para explorar",
    navHeading: "Indice",
    detailButton: "Ver detalle",
    viewAllButton: "Ver todo",
    backHome: "Volver al inicio",
    languageLabel: "Idioma",
    themeLabel: "Tema",
    adminLabel: "Admin",
  },
  pt: {
    localeLabel: "Portugues",
    scrollHint: "Role para explorar",
    navHeading: "Indice",
    detailButton: "Ver detalhes",
    viewAllButton: "Ver tudo",
    backHome: "Voltar ao inicio",
    languageLabel: "Idioma",
    themeLabel: "Tema",
    adminLabel: "Admin",
  },
  ru: {
    localeLabel: "Русский",
    scrollHint: "Прокрутите для просмотра",
    navHeading: "Меню",
    detailButton: "Подробнее",
    viewAllButton: "Смотреть все",
    backHome: "На главную",
    languageLabel: "Язык",
    themeLabel: "Тема",
    adminLabel: "Админ",
  },
  ar: {
    localeLabel: "العربية",
    scrollHint: "مرر للاكتشاف",
    navHeading: "القائمة",
    detailButton: "عرض التفاصيل",
    viewAllButton: "عرض الكل",
    backHome: "العودة للرئيسية",
    languageLabel: "اللغة",
    themeLabel: "الوضع",
    adminLabel: "الادارة",
  },
  hi: {
    localeLabel: "हिन्दी",
    scrollHint: "एक्सप्लोर करने के लिए स्क्रॉल करें",
    navHeading: "सूची",
    detailButton: "विवरण देखें",
    viewAllButton: "सभी देखें",
    backHome: "होम पर वापस",
    languageLabel: "भाषा",
    themeLabel: "थीम",
    adminLabel: "एडमिन",
  },
};

const baseDetail = "Placeholder detail text.";

const GUESTBOOK_I18N: Record<Locale, LocalePack["guestbook"]> = {
  zh: { placeholderName: "你的名字", placeholderMessage: "写下你的留言...", submit: "提交留言", noMessage: "还没有留言，成为第一个留言的人吧。" },
  en: { placeholderName: "Your name", placeholderMessage: "Write your message...", submit: "Post message", noMessage: "No messages yet. Be the first one." },
  ja: { placeholderName: "あなたの名前", placeholderMessage: "メッセージを書いてください...", submit: "送信", noMessage: "まだメッセージがありません。最初の一人になりましょう。" },
  ko: { placeholderName: "이름", placeholderMessage: "메시지를 남겨주세요...", submit: "게시", noMessage: "아직 메시지가 없습니다. 첫 번째가 되어주세요." },
  fr: { placeholderName: "Votre nom", placeholderMessage: "Votre message...", submit: "Envoyer", noMessage: "Aucun message. Soyez le premier." },
  de: { placeholderName: "Ihr Name", placeholderMessage: "Ihre Nachricht...", submit: "Absenden", noMessage: "Noch keine Nachrichten. Seien Sie der Erste." },
  es: { placeholderName: "Tu nombre", placeholderMessage: "Tu mensaje...", submit: "Enviar", noMessage: "Aún no hay mensajes. Sé el primero." },
  pt: { placeholderName: "Seu nome", placeholderMessage: "Sua mensagem...", submit: "Enviar", noMessage: "Nenhuma mensagem ainda. Seja o primeiro." },
  ru: { placeholderName: "Ваше имя", placeholderMessage: "Ваше сообщение...", submit: "Отправить", noMessage: "Сообщений пока нет. Станьте первым." },
  ar: { placeholderName: "اسمك", placeholderMessage: "اكتب رسالتك...", submit: "إرسال", noMessage: "لا توجد رسائل بعد. كن أول من يكتب." },
  hi: { placeholderName: "आपका नाम", placeholderMessage: "अपना संदेश लिखें...", submit: "भेजें", noMessage: "अभी कोई संदेश नहीं। पहले बनें।" },
};

const HIDDEN_I18N: Record<Locale, LocalePack["hidden"]> = {
  zh: { lockTitle: "访问受限", lockText: "访客需要先提交申请，等待站长同意后才可进入。", requestButton: "申请访问", pending: "申请已提交，等待站长审核。" },
  en: { lockTitle: "Restricted Access", lockText: "Visitors must request access first and wait for approval.", requestButton: "Request Access", pending: "Request sent. Waiting for approval." },
  ja: { lockTitle: "アクセス制限", lockText: "閲覧にはリクエストが必要です。承認をお待ちください。", requestButton: "アクセスを申請", pending: "申請済み。承認をお待ちください。" },
  ko: { lockTitle: "접근 제한", lockText: "방문자는 먼저 접근을 요청해야 합니다.", requestButton: "접근 요청", pending: "요청이 전송되었습니다. 승인 대기 중." },
  fr: { lockTitle: "Accès restreint", lockText: "Les visiteurs doivent demander l'accès et attendre l'approbation.", requestButton: "Demander l'accès", pending: "Demande envoyée. En attente." },
  de: { lockTitle: "Eingeschränkter Zugang", lockText: "Besucher müssen zuerst Zugang anfordern.", requestButton: "Zugang anfordern", pending: "Anfrage gesendet. Warten auf Freigabe." },
  es: { lockTitle: "Acceso restringido", lockText: "Los visitantes deben solicitar acceso y esperar aprobación.", requestButton: "Solicitar acceso", pending: "Solicitud enviada. Esperando aprobación." },
  pt: { lockTitle: "Acesso restrito", lockText: "Visitantes devem solicitar acesso e aguardar aprovação.", requestButton: "Solicitar acesso", pending: "Solicitação enviada. Aguardando aprovação." },
  ru: { lockTitle: "Ограниченный доступ", lockText: "Посетители должны запросить доступ и дождаться одобрения.", requestButton: "Запросить доступ", pending: "Запрос отправлен. Ожидание одобрения." },
  ar: { lockTitle: "وصول مقيد", lockText: "يجب على الزوار طلب الوصول أولاً وانتظار الموافقة.", requestButton: "طلب الوصول", pending: "تم إرسال الطلب. في انتظار الموافقة." },
  hi: { lockTitle: "प्रतिबंधित पहुंच", lockText: "आगंतुकों को पहले पहुंच का अनुरोध करना होगा।", requestButton: "पहुंच का अनुरोध करें", pending: "अनुरोध भेजा गया। अनुमोदन की प्रतीक्षा।" },
};

const buildSections = (locale: Locale): SectionContent[] => {
  const sectionText = SECTION_TEXT[locale];
  return [
    { id: "home", navLabel: sectionText.home[0], title: sectionText.home[0], subtitle: sectionText.home[1], detail: baseDetail },
    { id: "profile", navLabel: sectionText.profile[0], title: sectionText.profile[0], subtitle: sectionText.profile[1], detail: baseDetail },
    { id: "portfolio", navLabel: sectionText.portfolio[0], title: sectionText.portfolio[0], subtitle: sectionText.portfolio[1], detail: baseDetail },
    { id: "gallery", navLabel: sectionText.gallery[0], title: sectionText.gallery[0], subtitle: sectionText.gallery[1], detail: baseDetail },
    { id: "guestbook", navLabel: sectionText.guestbook[0], title: sectionText.guestbook[0], subtitle: sectionText.guestbook[1], detail: baseDetail },
    { id: "hidden", navLabel: sectionText.hidden[0], title: sectionText.hidden[0], subtitle: sectionText.hidden[1], detail: baseDetail },
  ];
};

export const localeContent: Record<Locale, LocalePack> = (Object.keys(COMMON) as Locale[]).reduce(
  (acc, locale) => {
    acc[locale] = {
      ...COMMON[locale],
      name: "YOUR NAME",
      role: "PLACEHOLDER ROLE",
      sections: buildSections(locale),
      guestbook: GUESTBOOK_I18N[locale],
      hidden: HIDDEN_I18N[locale],
    };
    return acc;
  },
  {} as Record<Locale, LocalePack>,
);

export const localeOptions = (Object.keys(COMMON) as Locale[]).map((locale) => ({
  value: locale,
  label: COMMON[locale].localeLabel,
}));

export const detailAccent: Record<SectionId, string> = {
  home: "lime",
  profile: "lime",
  portfolio: "cyan",
  gallery: "violet",
  guestbook: "amber",
  hidden: "rose",
};
