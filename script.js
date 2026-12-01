const CONTACT_CONFIG = {
  formEndpoint: "https://formspree.io/f/xnpdklbw",
  email: "hello@example.com",
  whatsappNumber: "15555550199"
};

const phonePickerTranslations = {
  en: {
    selectedCountryAriaLabel: "Change country, currently selected ${countryName} (${dialCode})",
    noCountrySelected: "Select a country for the phone number",
    countryListAriaLabel: "List of countries",
    searchPlaceholder: "Search countries or dial codes",
    clearSearchAriaLabel: "Clear country search",
    closeCountrySelectorAriaLabel: "Close country selector",
    searchEmptyState: "No countries found",
    searchSummaryAria: (count) => count === 1 ? "1 country found" : `${count} countries found`
  },
  fr: {
    selectedCountryAriaLabel: "Changer de pays, sélection actuelle : ${countryName} (${dialCode})",
    noCountrySelected: "Sélectionner un pays pour le numéro",
    countryListAriaLabel: "Liste des pays",
    searchPlaceholder: "Rechercher un pays ou un indicatif",
    clearSearchAriaLabel: "Effacer la recherche",
    closeCountrySelectorAriaLabel: "Fermer la liste des pays",
    searchEmptyState: "Aucun pays trouvé",
    searchSummaryAria: (count) => count === 1 ? "1 pays trouvé" : `${count} pays trouvés`
  },
  ar: {
    selectedCountryAriaLabel: "تغيير البلد، البلد المحدد حاليًا ${countryName} (${dialCode})",
    noCountrySelected: "اختر بلدًا لرقم الهاتف",
    countryListAriaLabel: "قائمة البلدان",
    searchPlaceholder: "ابحث عن بلد أو رمز اتصال",
    clearSearchAriaLabel: "مسح البحث",
    closeCountrySelectorAriaLabel: "إغلاق قائمة البلدان",
    searchEmptyState: "لم يتم العثور على بلدان",
    searchSummaryAria: (count) => count === 1 ? "تم العثور على بلد واحد" : `تم العثور على ${count} بلدان`
  }
};

const intlTelInputUtils = "https://cdn.jsdelivr.net/npm/intl-tel-input@29.5.12/dist/js/utils.js";

const translations = {
  en: {
    navServices: "Services", navWork: "Our work", navProcess: "How it works", navAbout: "About us", navCta: "Let's talk", languageLabel: "Select language",
    heroEyebrow: "YOUR NEXT GROWTH ENGINE", heroTitle: "Make work flow.<br><span>Make room for</span><br><span class=\"gradient-text\">what's next.</span>", heroText: "We build intelligent automations, AI chatbots, and digital experiences that give ambitious teams their time back.", heroCta: "Build your advantage", heroSecondary: "See what we do", heroProof: "<strong>50+ teams</strong> work smarter with us", scrollLabel: "SCROLL TO EXPLORE",
    workflowTitle: "Smart workflow", workflowStatus: "Running smoothly", workflowTrigger: "New lead", workflowTriggerSub: "Website form", workflowAi: "AI qualification", workflowAiSub: "Personalized scoring", workflowAction: "CRM updated", workflowActionSub: "Sales team notified", workflowFoot: "3 steps automated", floatLeads: "more qualified leads", floatAlways: "Always on", floatSupport: "AI customer support", visualCaption: "LESS BUSYWORK. MORE MOMENTUM.", trustLabel: "THE SMARTER WAY TO WORK, FOR TEAMS LIKE",
    servicesEyebrow: "WHAT WE MAKE POSSIBLE", servicesTitle: "Less manual. <span class=\"muted-heading\">More meaningful.</span>", servicesIntro: "The right technology should feel like an extra teammate—not another thing to manage.",
    serviceOneTitle: "AI Automation", serviceOneText: "Connect your tools and make repetitive work disappear. We design custom workflows that keep your business moving—even while you sleep.", serviceTwoTitle: "AI Chatbots", serviceTwoText: "Give every customer a thoughtful answer, instantly. Helpful AI assistants that understand your business and sound like your brand.", serviceThreeTitle: "Web Development", serviceThreeText: "Fast, beautiful websites built to turn visitors into customers. Thoughtful design, modern technology, and no compromises.", tagWorkflows: "Smart workflows", tagIntegrations: "Tool integrations", tagOps: "24/7 operations", tagSupport: "Customer support", tagLead: "Lead generation", tagWebDesign: "Web design", tagDevelopment: "Development", exploreService: "Explore service",
    workEyebrow: "A FEW GOOD TRANSFORMATIONS", workTitle: "Proof is in <span class=\"muted-heading\">the progress.</span>", workCta: "Have a project in mind?", projectOneType: "AUTOMATION · E-COMMERCE", projectOneTitle: "A smoother path to scale", projectOneText: "Automated order and customer care workflows for a growing retail brand.", savedWeekly: "saved every week", projectTwoType: "AI CHATBOT · TRAVEL", projectTwoTitle: "Support that feels human", projectTwoText: "A brand-trained travel assistant, ready for every conversation.", customerRating: "customer rating", projectThreeType: "WEB DEVELOPMENT · WELLNESS", projectThreeTitle: "A digital home to grow into", projectThreeText: "A warm, conversion-focused experience for an independent studio.", moreBookings: "more bookings",
    processEyebrow: "GOOD WORK, NO GUESSWORK", processTitle: "From “what if?” <span class=\"muted-heading\">to “what's next?”</span>", processIntro: "A clear, collaborative process that gets you from idea to impact—without the mystery.", stepOneTitle: "Discover", stepOneText: "We learn how your business works, where the friction is, and what better could look like.", stepTwoTitle: "Design", stepTwoText: "Together, we shape the right solution around your team, your tools, and your goals.", stepThreeTitle: "Build", stepThreeText: "We bring it to life, keep you in the loop, and make sure everything works in the real world.", stepFourTitle: "Grow", stepFourText: "We fine-tune, measure what matters, and keep finding new ways to move you forward.",
    aboutEyebrow: "TECH SHOULD GIVE YOU MORE", aboutTitle: "More time for<br><span class=\"gradient-text\">the human stuff.</span>", aboutText: "We're a small, curious team helping good businesses make technology work for people. No jargon for jargon's sake. No one-size-fits-all playbooks. Just thoughtful solutions, built around you.", statPartners: "teams empowered", statHours: "hours given back", statRating: "partner happiness", aboutCta: "Get to know us",
    testimonialEyebrow: "KIND WORDS, REAL IMPACT", testimonialQuote: "“Automate AI didn't just give us a chatbot. They helped us rethink how we show up for our customers—and gave our small team a whole lot of breathing room.”", testimonialRole: "Founder, Morrow & Co.",
    contactEyebrow: "YOUR NEXT CHAPTER STARTS HERE", contactTitle: "Ready to make<br>work <span class=\"gradient-text\">work better?</span>", contactText: "Tell us what's on your mind. No pitch deck required—just a good conversation about what could be.", preferEmail: "Prefer email?", contactNote: "Thoughtful ideas, zero pressure. We usually reply within one business day.", formTitle: "Let's start with hello.", nameLabel: "Your name", namePlaceholder: "How should we call you?", emailLabel: "Email address", emailPlaceholder: "you@company.com", serviceLabel: "What can we help with?", servicePlaceholder: "Choose a service", optionAutomation: "AI automation", optionChatbots: "AI chatbots", optionWeb: "Web development", optionOther: "Something else", messageLabel: "A little about your project", messagePlaceholder: "What's taking up your time, or keeping you curious?", sendMessage: "Send us a message", formPrivacy: "Your details stay between us. Always.", newsletterSuccess: "You're on the list — thanks!", newsletterPlaceholder: "Your email address",
    phoneLabel: "Phone number", phoneHint: "Choose a country and enter your number. Morocco (+212) is selected by default.", phoneInvalid: "Enter a valid phone number for the selected country.", loadingMessage: "Sending your message…", formSuccess: "Thanks! Your message has been sent. We'll be in touch soon.", formError: "We couldn't send your message. Please try again or email us directly.", endpointError: "Form setup is not complete yet. Please contact us by email.", whatsappButton: "WhatsApp us", emailButton: "Email us", contactActions: "Contact us",
    footerTagline: "Intelligent by nature.<br>Human by design.", footerExplore: "EXPLORE", footerServices: "WHAT WE DO", newsletterTitle: "A little more possibility.", newsletterText: "Occasional ideas for a smarter way to work. No noise.", rights: "All good things reserved.", privacyLink: "Privacy", termsLink: "Terms", backTop: "Back to top"
  },
  fr: {
    navServices: "Services", navWork: "Nos projets", navProcess: "Notre méthode", navAbout: "À propos", navCta: "Parlons-en", languageLabel: "Choisir la langue",
    heroEyebrow: "VOTRE PROCHAIN MOTEUR DE CROISSANCE", heroTitle: "Le travail avance.<br><span>Faites place à</span><br><span class=\"gradient-text\">la suite.</span>", heroText: "Nous créons des automatisations intelligentes, des chatbots IA et des expériences numériques qui rendent leur temps aux équipes ambitieuses.", heroCta: "Prenez une longueur d'avance", heroSecondary: "Découvrez nos projets", heroProof: "<strong>Plus de 50 équipes</strong> avancent avec nous", scrollLabel: "DÉFILER POUR EXPLORER",
    workflowTitle: "Flux intelligent", workflowStatus: "Tout fonctionne", workflowTrigger: "Nouveau contact", workflowTriggerSub: "Formulaire du site", workflowAi: "Qualification par IA", workflowAiSub: "Évaluation personnalisée", workflowAction: "CRM mis à jour", workflowActionSub: "Équipe commerciale alertée", workflowFoot: "3 étapes automatisées", floatLeads: "de prospects qualifiés", floatAlways: "Toujours disponible", floatSupport: "Assistance client IA", visualCaption: "MOINS DE TÂCHES. PLUS D'ÉLAN.", trustLabel: "UNE FAÇON PLUS INTELLIGENTE DE TRAVAILLER, POUR DES ÉQUIPES COMME",
    servicesEyebrow: "CE QUE NOUS RENDONS POSSIBLE", servicesTitle: "Moins de manuel. <span class=\"muted-heading\">Plus de sens.</span>", servicesIntro: "La bonne technologie ressemble à un collègue en plus, pas à une nouvelle contrainte.",
    serviceOneTitle: "Automatisation IA", serviceOneText: "Connectez vos outils et éliminez les tâches répétitives. Nous concevons des flux personnalisés qui font avancer votre activité, même pendant votre sommeil.", serviceTwoTitle: "Chatbots IA", serviceTwoText: "Offrez à chaque client une réponse pertinente, instantanément. Des assistants IA qui comprennent votre activité et parlent avec votre voix.", serviceThreeTitle: "Développement web", serviceThreeText: "Des sites rapides et soignés qui transforment les visiteurs en clients. Un design réfléchi, une technologie moderne, sans compromis.", tagWorkflows: "Flux intelligents", tagIntegrations: "Outils connectés", tagOps: "Opérations 24 h/24", tagSupport: "Service client", tagLead: "Génération de prospects", tagWebDesign: "Design web", tagDevelopment: "Développement", exploreService: "Découvrir le service",
    workEyebrow: "QUELQUES BELLES TRANSFORMATIONS", workTitle: "La preuve est dans <span class=\"muted-heading\">les progrès.</span>", workCta: "Un projet en tête ?", projectOneType: "AUTOMATISATION · E-COMMERCE", projectOneTitle: "Une croissance plus fluide", projectOneText: "Automatisation des commandes et du service client pour une marque en plein essor.", savedWeekly: "économisées par semaine", projectTwoType: "CHATBOT IA · VOYAGE", projectTwoTitle: "Un service qui reste humain", projectTwoText: "Un assistant voyage formé à la marque, prêt pour chaque conversation.", customerRating: "note des clients", projectThreeType: "DÉVELOPPEMENT WEB · BIEN-ÊTRE", projectThreeTitle: "Un espace numérique pour grandir", projectThreeText: "Une expérience accueillante et efficace pour un studio indépendant.", moreBookings: "de réservations en plus",
    processEyebrow: "DU CONCRET, SANS DEVINETTES", processTitle: "De « et si ? » <span class=\"muted-heading\">à « et après ? »</span>", processIntro: "Un processus clair et collaboratif pour passer de l'idée à l'impact, en toute transparence.", stepOneTitle: "Découvrir", stepOneText: "Nous comprenons votre activité, ses points de friction et ce qui pourrait être amélioré.", stepTwoTitle: "Concevoir", stepTwoText: "Ensemble, nous imaginons une solution adaptée à votre équipe, vos outils et vos objectifs.", stepThreeTitle: "Construire", stepThreeText: "Nous donnons vie à votre projet, vous tenons informé et vérifions son efficacité sur le terrain.", stepFourTitle: "Évoluer", stepFourText: "Nous affinons, mesurons l'essentiel et trouvons sans cesse de nouvelles pistes de progrès.",
    aboutEyebrow: "LA TECHNOLOGIE DOIT VOUS EN OFFRIR PLUS", aboutTitle: "Plus de temps pour<br><span class=\"gradient-text\">l'essentiel humain.</span>", aboutText: "Petite équipe curieuse, nous aidons les entreprises à mettre la technologie au service des personnes. Pas de jargon inutile ni de recettes toutes faites : des solutions pensées pour vous.", statPartners: "équipes accompagnées", statHours: "heures rendues", statRating: "satisfaction client", aboutCta: "Faisons connaissance",
    testimonialEyebrow: "DES MOTS SINCÈRES, UN VRAI IMPACT", testimonialQuote: "« Automate AI ne nous a pas simplement créé un chatbot. L'équipe nous a aidés à repenser notre relation client et a offert un vrai souffle à notre petite équipe. »", testimonialRole: "Fondatrice, Morrow & Co.",
    contactEyebrow: "VOTRE PROCHAINE ÉTAPE COMMENCE ICI", contactTitle: "Prêt à rendre<br>le travail <span class=\"gradient-text\">plus simple ?</span>", contactText: "Parlez-nous de votre projet. Pas besoin de présentation, juste une bonne conversation sur ce qui est possible.", preferEmail: "Vous préférez l'e-mail ?", contactNote: "Des idées réfléchies, sans pression. Nous répondons généralement sous un jour ouvré.", formTitle: "Commençons par bonjour.", nameLabel: "Votre nom", namePlaceholder: "Comment vous appeler ?", emailLabel: "Adresse e-mail", emailPlaceholder: "vous@entreprise.com", serviceLabel: "Comment pouvons-nous vous aider ?", servicePlaceholder: "Choisissez un service", optionAutomation: "Automatisation IA", optionChatbots: "Chatbots IA", optionWeb: "Développement web", optionOther: "Autre demande", messageLabel: "Parlez-nous de votre projet", messagePlaceholder: "Qu'est-ce qui vous prend du temps ou vous inspire ?", sendMessage: "Envoyer un message", formPrivacy: "Vos informations restent confidentielles.", newsletterSuccess: "Inscription confirmée, merci !", newsletterPlaceholder: "Votre adresse e-mail",
    phoneLabel: "Numéro de téléphone", phoneHint: "Choisissez un pays et saisissez votre numéro. Le Maroc (+212) est sélectionné par défaut.", phoneInvalid: "Saisissez un numéro valide pour le pays sélectionné.", loadingMessage: "Envoi de votre message…", formSuccess: "Merci ! Votre message a bien été envoyé. Nous vous répondrons bientôt.", formError: "Votre message n'a pas pu être envoyé. Réessayez ou contactez-nous par e-mail.", endpointError: "Le formulaire n'est pas encore configuré. Contactez-nous par e-mail.", whatsappButton: "Écrivez-nous sur WhatsApp", emailButton: "Écrivez-nous", contactActions: "Nous contacter",
    footerTagline: "Intelligente par nature.<br>Humaine par conception.", footerExplore: "EXPLORER", footerServices: "NOS SERVICES", newsletterTitle: "Plus de possibilités.", newsletterText: "Des idées ponctuelles pour mieux travailler. Rien de superflu.", rights: "Tous droits réservés aux belles idées.", privacyLink: "Confidentialité", termsLink: "Conditions", backTop: "Retour en haut"
  },
  ar: {
    navServices: "خدماتنا", navWork: "أعمالنا", navProcess: "كيف نعمل", navAbout: "من نحن", navCta: "لنتحدث", languageLabel: "اختر اللغة",
    heroEyebrow: "محرك نموك القادم", heroTitle: "اجعل العمل أسهل.<br><span>واترك مساحة</span><br><span class=\"gradient-text\">لما هو قادم.</span>", heroText: "نبني أتمتة ذكية وروبوتات محادثة بالذكاء الاصطناعي وتجارب رقمية تعيد الوقت إلى الفرق الطموحة.", heroCta: "ابدأ بتطوير أعمالك", heroSecondary: "اكتشف ما نقدمه", heroProof: "<strong>أكثر من 50 فريقًا</strong> يعملون بذكاء معنا", scrollLabel: "مرر لاكتشاف المزيد",
    workflowTitle: "سير عمل ذكي", workflowStatus: "يعمل بسلاسة", workflowTrigger: "عميل محتمل جديد", workflowTriggerSub: "نموذج الموقع", workflowAi: "تقييم بالذكاء الاصطناعي", workflowAiSub: "تصنيف مخصص", workflowAction: "تم تحديث نظام العملاء", workflowActionSub: "تم إشعار فريق المبيعات", workflowFoot: "3 خطوات مؤتمتة", floatLeads: "عملاء محتملون مؤهلون", floatAlways: "متاح دائمًا", floatSupport: "دعم عملاء ذكي", visualCaption: "مهام متكررة أقل. إنجاز أكبر.", trustLabel: "طريقة أذكى للعمل، لفرق مثل",
    servicesEyebrow: "ما الذي نجعله ممكنًا", servicesTitle: "عمل يدوي أقل. <span class=\"muted-heading\">أثر أكبر.</span>", servicesIntro: "يجب أن تشعرك التقنية المناسبة بوجود زميل إضافي، لا بمهمة جديدة.",
    serviceOneTitle: "أتمتة الذكاء الاصطناعي", serviceOneText: "اربط أدواتك وتخلص من المهام المتكررة. نصمم مسارات عمل مخصصة تحافظ على تقدم أعمالك حتى أثناء نومك.", serviceTwoTitle: "روبوتات المحادثة الذكية", serviceTwoText: "امنح كل عميل إجابة مفيدة فورًا. مساعدين أذكياء يفهمون أعمالك ويتحدثون بصوت علامتك التجارية.", serviceThreeTitle: "تطوير المواقع", serviceThreeText: "مواقع سريعة وجميلة تحول الزوار إلى عملاء. تصميم مدروس وتقنيات حديثة بلا تنازلات.", tagWorkflows: "مسارات عمل ذكية", tagIntegrations: "تكامل الأدوات", tagOps: "عمليات على مدار الساعة", tagSupport: "دعم العملاء", tagLead: "جذب العملاء", tagWebDesign: "تصميم المواقع", tagDevelopment: "التطوير", exploreService: "اكتشف الخدمة",
    workEyebrow: "بعض التحولات المميزة", workTitle: "النتائج تظهر <span class=\"muted-heading\">في التقدم.</span>", workCta: "هل لديك مشروع؟", projectOneType: "أتمتة · تجارة إلكترونية", projectOneTitle: "طريق أسهل نحو النمو", projectOneText: "أتمتة الطلبات وخدمة العملاء لعلامة تجارية متنامية.", savedWeekly: "ساعة موفرة أسبوعيًا", projectTwoType: "روبوت ذكي · سفر", projectTwoTitle: "دعم يلامس الجانب الإنساني", projectTwoText: "مساعد سفر مدرب على هوية العلامة وجاهز لكل محادثة.", customerRating: "تقييم العملاء", projectThreeType: "تطوير مواقع · عافية", projectThreeTitle: "مساحة رقمية للنمو", projectThreeText: "تجربة دافئة تركز على التحويل لاستوديو مستقل.", moreBookings: "زيادة الحجوزات",
    processEyebrow: "عمل متقن، بلا تخمين", processTitle: "من «ماذا لو؟» <span class=\"muted-heading\">إلى «ما الخطوة التالية؟»</span>", processIntro: "عملية واضحة وتعاونية تنقلك من الفكرة إلى الأثر، بكل شفافية.", stepOneTitle: "اكتشاف", stepOneText: "نتعرف على طريقة عملك ومواطن التعقيد وما يمكن تحسينه.", stepTwoTitle: "تصميم", stepTwoText: "نصمم معًا الحل المناسب لفريقك وأدواتك وأهدافك.", stepThreeTitle: "تنفيذ", stepThreeText: "نحول فكرتك إلى واقع، ونبقيك على اطلاع ونتأكد من نجاحها عمليًا.", stepFourTitle: "نمو", stepFourText: "نحسن الحل ونقيس الأثر ونواصل اكتشاف فرص جديدة للتقدم.",
    aboutEyebrow: "التقنية تمنحك المزيد", aboutTitle: "وقت أطول<br><span class=\"gradient-text\">لما يهم حقًا.</span>", aboutText: "فريق صغير وفضولي يساعد الشركات على تسخير التقنية لخدمة الناس. بلا مصطلحات معقدة أو حلول جاهزة؛ نصمم حلولًا مدروسة تناسبك.", statPartners: "فريقًا تم تمكينه", statHours: "ساعة عمل مستعادة", statRating: "رضا العملاء", aboutCta: "تعرف علينا",
    testimonialEyebrow: "كلمات طيبة وأثر حقيقي", testimonialQuote: "«لم تكتفِ Automate AI ببناء روبوت محادثة لنا؛ بل ساعدتنا على إعادة التفكير في خدمة عملائنا ومنحت فريقنا الصغير مساحة للتنفس.»", testimonialRole: "المؤسسة، Morrow & Co.",
    contactEyebrow: "خطوتك القادمة تبدأ هنا", contactTitle: "هل أنت مستعد<br>لجعل العمل <span class=\"gradient-text\">أفضل؟</span>", contactText: "أخبرنا بما تفكر فيه. لا حاجة إلى عرض تقديمي، فقط حديث جيد حول ما يمكن تحقيقه.", preferEmail: "تفضل البريد الإلكتروني؟", contactNote: "أفكار مدروسة بلا ضغط. نرد عادة خلال يوم عمل واحد.", formTitle: "لنبدأ بالترحيب.", nameLabel: "اسمك", namePlaceholder: "كيف نناديك؟", emailLabel: "البريد الإلكتروني", emailPlaceholder: "you@company.com", serviceLabel: "كيف يمكننا مساعدتك؟", servicePlaceholder: "اختر خدمة", optionAutomation: "أتمتة الذكاء الاصطناعي", optionChatbots: "روبوتات المحادثة", optionWeb: "تطوير المواقع", optionOther: "شيء آخر", messageLabel: "أخبرنا عن مشروعك", messagePlaceholder: "ما الذي يشغل وقتك أو يثير فضولك؟", sendMessage: "أرسل رسالتك", formPrivacy: "ستبقى بياناتك خاصة بنا دائمًا.", newsletterSuccess: "تم تسجيلك، شكرًا لك!", newsletterPlaceholder: "بريدك الإلكتروني",
    phoneLabel: "رقم الهاتف", phoneHint: "اختر البلد وأدخل رقمك. تم اختيار المغرب (+212) افتراضيًا.", phoneInvalid: "أدخل رقم هاتف صالحًا للبلد المحدد.", loadingMessage: "جارٍ إرسال رسالتك…", formSuccess: "شكرًا لك! تم إرسال رسالتك بنجاح. سنتواصل معك قريبًا.", formError: "تعذر إرسال رسالتك. حاول مجددًا أو راسلنا عبر البريد الإلكتروني.", endpointError: "لم يكتمل إعداد النموذج بعد. يرجى التواصل معنا عبر البريد الإلكتروني.", whatsappButton: "راسلنا عبر واتساب", emailButton: "راسلنا عبر البريد", contactActions: "تواصل معنا",
    footerTagline: "ذكية بطبيعتها.<br>إنسانية في تصميمها.", footerExplore: "استكشف", footerServices: "خدماتنا", newsletterTitle: "مساحة أوسع للإمكانات.", newsletterText: "أفكار من وقت لآخر لعمل أذكى. بلا ضجيج.", rights: "جميع الحقوق محفوظة.", privacyLink: "الخصوصية", termsLink: "الشروط", backTop: "العودة للأعلى"
  }
};

const languageSelect = document.querySelector("#language-select");
const translatableNodes = document.querySelectorAll("[data-i18n]");
const placeholders = document.querySelectorAll("[data-i18n-placeholder]");
const formFeedback = document.querySelector("#form-feedback");
const newsletterFeedback = document.querySelector("#newsletter-feedback");
const phoneInput = document.querySelector("#phone");
let phoneWidget;
let toastTimer;

function initializePhoneInput(language, selectedCountry) {
  const phoneValue = phoneInput.value;
  if (phoneWidget) phoneWidget.destroy();
  phoneInput.value = phoneValue;
  phoneWidget = window.intlTelInput(phoneInput, {
    initialCountry: selectedCountry || "ma",
    countryNameLocale: language,
    countrySearch: true,
    countrySelectorMode: "AUTO",
    separateDialCode: true,
    dropdownParent: document.body,
    placeholderNumberType: "MOBILE",
    uiTranslations: phonePickerTranslations[language] || phonePickerTranslations.en,
    loadUtils: () => import(intlTelInputUtils)
  });
}

function clearPhoneValidation() {
  phoneInput.setCustomValidity("");
}

phoneInput.addEventListener("input", clearPhoneValidation);
phoneInput.addEventListener("countrychange", clearPhoneValidation);

function setLanguage(language) {
  const dictionary = translations[language] || translations.en;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", language === "ar");
  translatableNodes.forEach((node) => {
    const text = dictionary[node.dataset.i18n];
    if (text !== undefined) node.innerHTML = text;
  });
  placeholders.forEach((node) => {
    const text = dictionary[node.dataset.i18nPlaceholder];
    if (text !== undefined) node.placeholder = text;
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
    const text = dictionary[node.dataset.i18nAriaLabel];
    if (text !== undefined) node.setAttribute("aria-label", text);
  });
  if (formFeedback) {
    formFeedback.textContent = "";
    formFeedback.className = "form-feedback";
  }
  if (newsletterFeedback) newsletterFeedback.textContent = "";
  try { localStorage.setItem("automate-ai-language", language); } catch (error) { /* Language preference is optional when storage is unavailable. */ }
}

let savedLanguage = "en";
try {
  const storedLanguage = localStorage.getItem("automate-ai-language");
  if (storedLanguage && translations[storedLanguage]) savedLanguage = storedLanguage;
} catch (error) { /* Use English when browser storage is unavailable. */ }
languageSelect.value = savedLanguage;
setLanguage(savedLanguage);
initializePhoneInput(savedLanguage, "ma");
languageSelect.addEventListener("change", (event) => {
  const selectedCountry = phoneWidget.getSelectedCountry();
  clearPhoneValidation();
  setLanguage(event.target.value);
  initializePhoneInput(event.target.value, selectedCountry ? selectedCountry.iso2 : "ma");
});

const contactEmailLink = document.querySelector("#contact-email-link");
const floatingEmailLink = document.querySelector("#floating-email-link");
const whatsappLink = document.querySelector("#whatsapp-link");
const contactForm = document.querySelector("#contact-form");
contactEmailLink.href = `mailto:${CONTACT_CONFIG.email}`;
contactEmailLink.textContent = `${CONTACT_CONFIG.email} ↗`;
floatingEmailLink.href = `mailto:${CONTACT_CONFIG.email}`;
whatsappLink.href = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}`;
contactForm.action = CONTACT_CONFIG.formEndpoint;

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  mainNav.classList.toggle("open", !isExpanded);
});
mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}));

document.querySelector("#year").textContent = new Date().getFullYear();

const revealElements = document.querySelectorAll(".service-card, .project-card, .process-step, .testimonial-card");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.body.classList.add("reveal-ready");
  revealElements.forEach((element) => element.classList.add("reveal"));
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 4200);
}

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const dictionary = translations[languageSelect.value] || translations.en;
  if (!form.reportValidity()) return;

  try {
    await phoneWidget.promise;
  } catch (error) {
    formFeedback.textContent = dictionary.formError;
    formFeedback.className = "form-feedback is-error";
    return;
  }

  if (!phoneWidget.isValidNumber()) {
    phoneInput.setCustomValidity(dictionary.phoneInvalid);
    phoneInput.reportValidity();
    formFeedback.textContent = dictionary.phoneInvalid;
    formFeedback.className = "form-feedback is-error";
    return;
  }
  phoneInput.setCustomValidity("");

  const submitButton = form.querySelector(".submit-button");
  const submitLabel = form.querySelector("#submit-label");

  submitButton.disabled = true;
  submitButton.setAttribute("aria-busy", "true");
  submitButton.classList.add("is-loading");
  submitLabel.textContent = (translations[languageSelect.value] || translations.en).loadingMessage;
  formFeedback.textContent = submitLabel.textContent;
  formFeedback.className = "form-feedback is-loading";

  try {
    const formData = new FormData(form);
    formData.set("phone", phoneWidget.getNumber());
    const response = await fetch(CONTACT_CONFIG.formEndpoint, {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error(`Formspree returned ${response.status}`);

    form.reset();
    formFeedback.textContent = (translations[languageSelect.value] || translations.en).formSuccess;
    formFeedback.className = "form-feedback is-success";
  } catch (error) {
    formFeedback.textContent = (translations[languageSelect.value] || translations.en).formError;
    formFeedback.className = "form-feedback is-error";
  } finally {
    submitButton.disabled = false;
    submitButton.removeAttribute("aria-busy");
    submitButton.classList.remove("is-loading");
    submitLabel.textContent = (translations[languageSelect.value] || translations.en).sendMessage;
  }
});

document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const dictionary = translations[languageSelect.value] || translations.en;
  newsletterFeedback.textContent = dictionary.newsletterSuccess;
  form.reset();
});
