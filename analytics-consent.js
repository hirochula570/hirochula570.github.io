(() => {
  const measurementId = "G-7TQ72MQY3Y";
  const consentStorageKey = "automate-ai-analytics-consent-v1";
  const allowedEvents = new Set([
    "whatsapp_click",
    "email_click",
    "generate_lead",
    "demo_started",
    "demo_completed",
    "service_requested"
  ]);
  const copy = {
    en: {
      bannerLabel: "Privacy choices",
      bannerTitle: "Your privacy, your choice",
      bannerText: "Allow Google Analytics to collect limited, cookie-based usage information so we can understand how the site is used. Contact form details are never sent to Analytics.",
      privacy: "Privacy & cookies",
      accept: "Accept",
      reject: "Reject",
      settings: "Cookie settings",
      dialogTitle: "Cookie settings",
      dialogText: "Choose whether this site may use Google Analytics. You can change this choice at any time using Cookie settings in the footer.",
      necessaryTitle: "Essential storage",
      necessaryText: "Remembers your language and privacy choice. Always active; it does not enable Analytics.",
      analyticsTitle: "Google Analytics",
      analyticsText: "Loads only after you opt in. You may withdraw consent at any time.",
      alwaysActive: "Always active",
      save: "Save choice",
      close: "Close cookie settings"
    },
    fr: {
      bannerLabel: "Choix de confidentialité",
      bannerTitle: "Votre vie privée, votre choix",
      bannerText: "Autorisez Google Analytics à collecter des informations d’utilisation limitées, au moyen de cookies, afin de comprendre l’utilisation du site. Les données du formulaire ne sont jamais transmises à Analytics.",
      privacy: "Confidentialité et cookies",
      accept: "Accepter",
      reject: "Refuser",
      settings: "Paramètres des cookies",
      dialogTitle: "Paramètres des cookies",
      dialogText: "Choisissez si ce site peut utiliser Google Analytics. Vous pouvez modifier ce choix à tout moment avec le lien Paramètres des cookies dans le pied de page.",
      necessaryTitle: "Stockage essentiel",
      necessaryText: "Mémorise votre langue et votre choix de confidentialité. Toujours actif ; il n’active pas Analytics.",
      analyticsTitle: "Google Analytics",
      analyticsText: "Chargé uniquement après votre accord. Vous pouvez retirer votre consentement à tout moment.",
      alwaysActive: "Toujours actif",
      save: "Enregistrer mon choix",
      close: "Fermer les paramètres des cookies"
    },
    ar: {
      bannerLabel: "خيارات الخصوصية",
      bannerTitle: "خصوصيتك، وخيارك",
      bannerText: "اسمح لـ Google Analytics بجمع معلومات استخدام محدودة عبر ملفات تعريف الارتباط لفهم كيفية استخدام الموقع. لا تُرسل بيانات نموذج التواصل إلى Analytics مطلقًا.",
      privacy: "الخصوصية وملفات تعريف الارتباط",
      accept: "موافقة",
      reject: "رفض",
      settings: "إعدادات ملفات تعريف الارتباط",
      dialogTitle: "إعدادات ملفات تعريف الارتباط",
      dialogText: "اختر ما إذا كان بإمكان هذا الموقع استخدام Google Analytics. يمكنك تغيير هذا الخيار في أي وقت عبر إعدادات ملفات تعريف الارتباط في أسفل الصفحة.",
      necessaryTitle: "التخزين الضروري",
      necessaryText: "يحفظ اللغة واختيار الخصوصية. نشط دائمًا ولا يفعّل Analytics.",
      analyticsTitle: "Google Analytics",
      analyticsText: "لن يتم تحميله إلا بعد موافقتك. يمكنك سحب موافقتك في أي وقت.",
      alwaysActive: "نشط دائمًا",
      save: "حفظ الاختيار",
      close: "إغلاق إعدادات ملفات تعريف الارتباط"
    }
  };

  let consent = readConsent();
  let analyticsInitialized = false;

  function readConsent() {
    try {
      const saved = window.localStorage.getItem(consentStorageKey);
      return saved === "accepted" || saved === "rejected" ? saved : null;
    } catch (error) {
      return null;
    }
  }

  function saveConsent(value) {
    consent = value;
    try {
      window.localStorage.setItem(consentStorageKey, value);
    } catch (error) {
      // Consent still applies for this page view when storage is unavailable.
    }
  }

  const banner = document.querySelector("#cookie-consent-banner");
  const bannerTitle = banner.querySelector("[data-cookie-title]");
  const bannerText = banner.querySelector("[data-cookie-description]");
  const policyLink = banner.querySelector("[data-cookie-policy]");
  const acceptButton = banner.querySelector("[data-cookie-accept]");
  const rejectButton = banner.querySelector("[data-cookie-reject]");
  const settingsButton = banner.querySelector("[data-cookie-settings]");
  const dialog = document.querySelector("#cookie-settings-dialog");
  const dialogTitle = dialog.querySelector("[data-cookie-dialog-title]");
  const closeButton = dialog.querySelector("[data-cookie-close]");
  const dialogText = dialog.querySelector("[data-cookie-dialog-description]");
  const essentialTitle = dialog.querySelector("[data-cookie-essential-title]");
  const essentialText = dialog.querySelector("[data-cookie-essential-description]");
  const alwaysActive = dialog.querySelector("[data-cookie-always-active]");
  const analyticsTitle = dialog.querySelector("[data-cookie-analytics-title]");
  const analyticsText = dialog.querySelector("[data-cookie-analytics-description]");
  const analyticsToggle = dialog.querySelector("#analytics-consent-toggle");
  const saveButton = dialog.querySelector("[data-cookie-save]");

  function languageCopy() {
    return copy[document.documentElement.lang] || copy.en;
  }

  function renderLanguage() {
    const text = languageCopy();
    const isArabic = document.documentElement.lang === "ar";
    banner.setAttribute("aria-label", text.bannerLabel);
    bannerTitle.textContent = text.bannerTitle;
    bannerText.textContent = text.bannerText;
    policyLink.textContent = text.privacy;
    acceptButton.textContent = text.accept;
    rejectButton.textContent = text.reject;
    settingsButton.textContent = text.settings;
    dialogTitle.textContent = text.dialogTitle;
    dialogText.textContent = text.dialogText;
    essentialTitle.textContent = text.necessaryTitle;
    essentialText.textContent = text.necessaryText;
    alwaysActive.textContent = text.alwaysActive;
    analyticsTitle.textContent = text.analyticsTitle;
    analyticsText.textContent = text.analyticsText;
    analyticsToggle.setAttribute("aria-label", text.analyticsTitle);
    saveButton.textContent = text.save;
    closeButton.setAttribute("aria-label", text.close);
    banner.dir = isArabic ? "rtl" : "ltr";
    dialog.dir = isArabic ? "rtl" : "ltr";
  }

  function openSettings() {
    analyticsToggle.checked = consent === "accepted";
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeSettings() {
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  function removeAnalyticsCookies() {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie.split(";").forEach((cookie) => {
      const name = cookie.split("=")[0].trim();
      if (name === "_ga" || name.startsWith("_ga_")) {
        document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${secure}`;
        if (window.location.hostname) {
          document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${window.location.hostname}; SameSite=Lax${secure}`;
        }
      }
    });
  }

  function updateGoogleConsent(analyticsStorage) {
    if (typeof window.gtag !== "function") return;
    window.gtag("consent", "update", {
      analytics_storage: analyticsStorage,
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
  }

  function initializeAnalytics() {
    if (analyticsInitialized) {
      updateGoogleConsent("granted");
      return;
    }
    const existingTag = document.getElementById("google-analytics-script");
    if (existingTag) {
      analyticsInitialized = true;
      updateGoogleConsent("granted");
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    updateGoogleConsent("granted");
    window.gtag("config", measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: `${window.location.origin}${window.location.pathname}`
    });

    const tag = document.createElement("script");
    tag.id = "google-analytics-script";
    tag.async = true;
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.append(tag);
    analyticsInitialized = true;
  }

  function applyConsent(value) {
    saveConsent(value);
    document.documentElement.dataset.analyticsConsent = value;
    banner.hidden = true;
    if (value === "accepted") {
      initializeAnalytics();
    } else {
      updateGoogleConsent("denied");
      removeAnalyticsCookies();
    }
  }

  window.trackAutomateAiEvent = function (eventName) {
    if (consent !== "accepted" || !analyticsInitialized || !allowedEvents.has(eventName)) return;
    if (typeof window.gtag === "function") window.gtag("event", eventName);
  };

  document.addEventListener("click", (event) => {
    const clickedElement = event.target instanceof Element ? event.target : event.target.parentElement;
    if (!clickedElement) return;

    if (clickedElement.closest("[data-cookie-accept]")) {
      applyConsent("accepted");
      return;
    }
    if (clickedElement.closest("[data-cookie-reject]")) {
      applyConsent("rejected");
      return;
    }
    if (clickedElement.closest("[data-cookie-settings], #cookie-settings-link")) {
      event.preventDefault();
      openSettings();
      return;
    }
    if (clickedElement.closest("[data-cookie-close]")) {
      closeSettings();
      return;
    }
    if (clickedElement.closest("[data-cookie-save]")) {
      applyConsent(analyticsToggle.checked ? "accepted" : "rejected");
      closeSettings();
      return;
    }
    if (event.target === dialog) {
      closeSettings();
      return;
    }
    if (clickedElement.closest('a[href*="wa.me"]')) {
      window.trackAutomateAiEvent("whatsapp_click");
    } else if (clickedElement.closest('a[href^="mailto:"]')) {
      window.trackAutomateAiEvent("email_click");
    }
    if (clickedElement.closest("[data-request-service]")) {
      window.trackAutomateAiEvent("service_requested");
    }
  });

  renderLanguage();
  new MutationObserver(renderLanguage).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });

  if (consent === "accepted" || consent === "rejected") {
    document.documentElement.dataset.analyticsConsent = consent;
    banner.hidden = true;
    if (consent === "accepted") initializeAnalytics();
  } else {
    delete document.documentElement.dataset.analyticsConsent;
    banner.hidden = false;
  }
})();
