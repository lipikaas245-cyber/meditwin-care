import { createContext, useContext, useState, ReactNode, useCallback } from "react";

export type LangCode = "en" | "hi" | "kn";

interface Translations {
  [key: string]: { en: string; hi: string; kn: string };
}

export const t: Translations = {
  greeting_morning: { en: "Good morning", hi: "सुप्रभात", kn: "ಶುಭೋದಯ" },
  greeting_afternoon: { en: "Good afternoon", hi: "शुभ दोपहर", kn: "ಶುಭ ಮಧ್ಯಾಹ್ನ" },
  greeting_evening: { en: "Good evening", hi: "शुभ संध्या", kn: "ಶುಭ ಸಂಜೆ" },
  home: { en: "Home", hi: "होम", kn: "ಮುಖಪುಟ" },
  scan: { en: "Scan", hi: "स्कैन", kn: "ಸ್ಕ್ಯಾನ್" },
  services: { en: "Services", hi: "सेवाएं", kn: "ಸೇವೆಗಳು" },
  records: { en: "Records", hi: "रिकॉर्ड", kn: "ದಾಖಲೆಗಳು" },
  profile: { en: "Profile", hi: "प्रोफ़ाइल", kn: "ಪ್ರೊಫೈಲ್" },
  medication_reminders: { en: "Medication Reminders", hi: "दवा अनुस्मारक", kn: "ಔಷಧ ಜ್ಞಾಪನೆಗಳು" },
  upcoming_checkups: { en: "Upcoming Checkups", hi: "आगामी जांच", kn: "ಮುಂಬರುವ ತಪಾಸಣೆಗಳು" },
  health_status: { en: "Health Status", hi: "स्वास्थ्य स्थिति", kn: "ಆರೋಗ್ಯ ಸ್ಥಿತಿ" },
  next_dose: { en: "Next Dose", hi: "अगली खुराक", kn: "ಮುಂದಿನ ಡೋಸ್" },
  take_now: { en: "Take Now", hi: "अभी लें", kn: "ಈಗ ತೆಗೆದುಕೊಳ್ಳಿ" },
  taken: { en: "Taken", hi: "लिया", kn: "ತೆಗೆದುಕೊಂಡಿದ್ದೇನೆ" },
  snooze: { en: "Snooze", hi: "स्नूज़", kn: "ಸ್ನೂಜ್" },
  skip: { en: "Skip", hi: "छोड़ें", kn: "ಬಿಡಿ" },
  mark_taken: { en: "Mark as Taken", hi: "लिया गया", kn: "ತೆಗೆದುಕೊಂಡಿದ್ದೇನೆ ಎಂದು ಗುರುತಿಸಿ" },
  before_food: { en: "Before food", hi: "खाने से पहले", kn: "ಊಟಕ್ಕೆ ಮುಂಚೆ" },
  after_food: { en: "After food", hi: "खाने के बाद", kn: "ಊಟದ ನಂತರ" },
  with_water: { en: "With water", hi: "पानी के साथ", kn: "ನೀರಿನೊಂದಿಗೆ" },
  daily_checkup: { en: "Daily Checkup & Reports", hi: "दैनिक जांच और रिपोर्ट", kn: "ದೈನಂದಿನ ತಪಾಸಣೆ ಮತ್ತು ವರದಿಗಳು" },
  upload_report: { en: "Upload Report", hi: "रिपोर्ट अपलोड", kn: "ವರದಿ ಅಪ್‌ಲೋಡ್" },
  blood_sugar: { en: "Blood Sugar Test", hi: "रक्त शर्करा जांच", kn: "ರಕ್ತದ ಸಕ್ಕರೆ ಪರೀಕ್ಷೆ" },
  hba1c: { en: "HbA1c Test", hi: "HbA1c जांच", kn: "HbA1c ಪರೀಕ್ಷೆ" },
  doctor_visit: { en: "Doctor Visit", hi: "डॉक्टर का दौरा", kn: "ವೈದ್ಯರ ಭೇಟಿ" },
  voice_language: { en: "Voice & Language", hi: "आवाज और भाषा", kn: "ಧ್ವನಿ ಮತ್ತು ಭಾಷೆ" },
  change_lang_confirm: { en: "Language changed to English", hi: "भाषा हिन्दी में बदल दी गई", kn: "ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ" },
  todays_schedule: { en: "Today's Schedule", hi: "आज का शेड्यूल", kn: "ಇಂದಿನ ವೇಳಾಪಟ್ಟಿ" },
  insulin: { en: "Insulin", hi: "इंसुलिन", kn: "ಇನ್ಸುಲಿನ್" },
  tablet: { en: "Tablet", hi: "गोली", kn: "ಮಾತ್ರೆ" },
  disclaimer: { en: "This app is a supportive tool, not a replacement for medical advice.", hi: "यह ऐप एक सहायक उपकरण है, चिकित्सा सलाह का विकल्प नहीं।", kn: "ಈ ಅಪ್ಲಿಕೇಶನ್ ಸಹಾಯಕ ಸಾಧನವಾಗಿದೆ, ವೈದ್ಯಕೀಯ ಸಲಹೆಯ ಬದಲಿ ಅಲ್ಲ." },
};

interface LanguageContextType {
  lang: LangCode;
  setLang: (l: LangCode) => void;
  tr: (key: string) => string;
  speak: (text: string) => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  tr: (k) => k,
  speak: () => {},
});

const langMap: Record<LangCode, string> = { en: "en-US", hi: "hi-IN", kn: "kn-IN" };

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<LangCode>("en");

  const tr = useCallback((key: string) => {
    return t[key]?.[lang] ?? t[key]?.en ?? key;
  }, [lang]);

  const speak = useCallback((text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = langMap[lang];
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  }, [lang]);

  const setLang = useCallback((l: LangCode) => {
    setLangState(l);
    // Confirm language change with TTS
    setTimeout(() => {
      const confirmText = t.change_lang_confirm?.[l] ?? "Language changed";
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(confirmText);
        u.lang = langMap[l];
        u.rate = 0.85;
        window.speechSynthesis.speak(u);
      }
    }, 300);
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, tr, speak }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
