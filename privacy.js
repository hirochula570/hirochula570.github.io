(() => {
  const languageSelect = document.querySelector("#policy-language-select");
  const policySections = document.querySelectorAll("[data-policy-language]");
  const languageUi = {
    en: {
      back: "Back to Automate AI",
      cookieSettings: "Cookie settings",
      pageLanguage: "Page language",
      title: "Privacy & Cookie Policy | Automate AI",
      description: "Learn how Automate AI handles contact form submissions, Google Analytics consent, cookies, and your privacy choices."
    },
    fr: {
      back: "Retour à Automate AI",
      cookieSettings: "Paramètres des cookies",
      pageLanguage: "Langue de la page",
      title: "Confidentialité et cookies | Automate AI",
      description: "Découvrez comment Automate AI traite les formulaires de contact, le consentement Google Analytics, les cookies et vos choix de confidentialité."
    },
    ar: {
      back: "العودة إلى Automate AI",
      cookieSettings: "إعدادات ملفات تعريف الارتباط",
      pageLanguage: "لغة الصفحة",
      title: "سياسة الخصوصية وملفات تعريف الارتباط | Automate AI",
      description: "تعرف على كيفية تعامل Automate AI مع نماذج التواصل وموافقة Google Analytics وملفات تعريف الارتباط وخيارات الخصوصية."
    }
  };

  function setLanguage(language) {
    const selectedLanguage = languageUi[language] ? language : "en";
    document.documentElement.lang = selectedLanguage;
    document.documentElement.dir = selectedLanguage === "ar" ? "rtl" : "ltr";
    document.title = languageUi[selectedLanguage].title;
    document.querySelector('meta[name="description"]').content = languageUi[selectedLanguage].description;
    languageSelect.value = selectedLanguage;
    policySections.forEach((section) => {
      section.hidden = section.dataset.policyLanguage !== selectedLanguage;
    });
    document.querySelectorAll("[data-policy-ui]").forEach((node) => {
      node.textContent = languageUi[selectedLanguage][node.dataset.policyUi];
    });
    document.querySelectorAll("#cookie-settings-link").forEach((link) => {
      link.textContent = languageUi[selectedLanguage].cookieSettings;
    });
    languageSelect.setAttribute("aria-label", languageUi[selectedLanguage].pageLanguage);
    try {
      window.localStorage.setItem("automate-ai-language", selectedLanguage);
    } catch (error) {
      // The selected language remains active for this page view.
    }
  }

  let savedLanguage = "en";
  try {
    const storedLanguage = window.localStorage.getItem("automate-ai-language");
    if (languageUi[storedLanguage]) savedLanguage = storedLanguage;
  } catch (error) {
    // Use English when browser storage is unavailable.
  }
  setLanguage(savedLanguage);
  languageSelect.addEventListener("change", (event) => setLanguage(event.target.value));
})();
