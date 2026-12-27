import { TerminalChoice } from "../app/TerminalChoice";
import type { TerminalId } from "../engines/terminals";
import { useState, type FormEvent } from "react";
import { ChevronRight } from "lucide-react";
import { Logo } from "../app/shell";
import { Summit } from "../components/Summit";
import { normaliseLearnerName, validLearnerName } from "../engines/certificate";
import { tr, type UiLanguage } from "../locales/ui";
export function Onboarding({
  onDone,
  language = "en",
  setLanguage,
  setTerminal,
}: {
  onDone: (name: string) => void;
  language?: UiLanguage;
  setTerminal?: (id: TerminalId) => void;
  setLanguage?: (language: UiLanguage) => void;
}) {
  const t = (en: string, ar: string) => tr(language, en, ar);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    if (!validLearnerName(value)) {
      setError(
        t(
          "Enter the name you want printed on your certificate.",
          "أدخل الاسم الذي تريد طباعته على الشهادة.",
        ),
      );
      return;
    }
    onDone(normaliseLearnerName(value));
  }
  return (
    <main className="onboardingScreen">
      <div className="arrival">
        <section className="landscape">
          <Summit />
          <Logo />
          <div>
            <small>REACT NATIVE / EXPO</small>
            <h1>
              {t("Build your first", "أنشئ أول")}
              <br />
              {t("Android app.", "تطبيق Android لك.")}
            </h1>
            <p>
              {t(
                "Start your path from zero with JavaScript, then build, test and ship a project of your own.",
                "ابدأ من الصفر مع JavaScript، ثم ابنِ مشروعك واختبره وانشره.",
              )}
            </p>
          </div>
        </section>
        <form className="onboardingCard panel padded stack" onSubmit={submit}>
          <div className="eyebrow">{t("Your workspace", "مساحة عملك")}</div>
          <h2>{t("Welcome to Native Lab", "مرحبًا بك في Native Lab")}</h2>
          {setLanguage && (
            <label>
              {t("Language", "اللغة")}
              <select
                aria-label={t("Interface language", "لغة الواجهة")}
                value={language}
                onChange={(e) => setLanguage(e.target.value as UiLanguage)}
              >
                <option value="en">English</option>
                <option value="ar">العربية</option>
              </select>
            </label>
          )}
          {setTerminal && (
            <TerminalChoice change={setTerminal} ar={language === "ar"} />
          )}
          <label>
            {t("Your name", "اسمك")}
            <input
              aria-label={t("Name for certificate", "الاسم على الشهادة")}
              value={value}
              maxLength={80}
              placeholder={t("Enter your name", "أدخل اسمك")}
              onChange={(e) => {
                setValue(e.target.value);
                setError("");
              }}
            />
          </label>
          {error && (
            <small className="danger" role="alert">
              {error}
            </small>
          )}
          <button className="primary" type="submit">
            {t("Start the course", "ابدأ الدورة")} <ChevronRight />
          </button>
          <button
            type="button"
            className="sub guest"
            onClick={() => onDone("Guest")}
          >
            {t("Explore as a guest", "استكشف كضيف")}
          </button>
          <small className="privateCopy">
            {t(
              "Progress stays in this browser. Save a backup in Settings before switching devices.",
              "يُحفظ التقدم في المتصفح. احفظ نسخة احتياطية من الإعدادات قبل تغيير الجهاز.",
            )}
          </small>
        </form>
      </div>
    </main>
  );
}
