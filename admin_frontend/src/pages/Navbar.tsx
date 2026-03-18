import { useState, useRef, useEffect } from "react";
import { FiUser, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useTranslation, type Language } from "../language/LanguageContext";

const languages: { code: Language; label: string }[] = [
  { code: "en", label: "E" },
  { code: "ja", label: "J" },
  { code: "es", label: "S" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { t, language, setLanguage } = useTranslation();

  const handleLogout = () => {
    console.log("Logged out");
    localStorage.removeItem("accessToken");
    navigate("/login");
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
      if (
        langRef.current &&
        !langRef.current.contains(event.target as Node)
      ) {
        setLangOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const currentLangLabel = languages.find((l) => l.code === language)?.label ?? "E";

  return (
    <header className="h-14 w-full flex items-center justify-between border-b border-border px-10 text-white shadow-md bg-brand">
      <h1 className="text-2xl font-semibold">{t("navbar.title")}</h1>

      <div className="flex items-center gap-3">
        {/* LANGUAGE DROPDOWN */}
        <div className="relative" ref={langRef}>
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="flex items-center justify-center w-10 h-10 bg-white text-blue-600 rounded-full hover:bg-blue-100 transition-colors font-bold text-sm"
          >
            {currentLangLabel}
          </button>

          {langOpen && (
            <div className="absolute left-1/2 mt-3 w-28 -translate-x-1/2 bg-white text-black rounded-lg shadow-lg z-50 overflow-hidden">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    setLangOpen(false);
                  }}
                  className={`
                    flex items-center justify-center gap-2
                    px-3 py-2 w-full
                    hover:bg-blue-50
                    transition-colors
                    font-medium text-sm
                    ${language === lang.code ? "bg-blue-100 text-blue-700" : "text-gray-700"}
                  `}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* USER ICON */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center justify-center w-10 h-10 bg-white text-blue-600 rounded-full hover:bg-blue-100 transition-colors"
          >
            <FiUser size={20} />
          </button>

          {open && (
            <div className="absolute left-1/2 mt-3 w-28 -translate-x-1/2 bg-white text-black rounded-lg shadow-lg z-50 overflow-hidden">
              <button
                onClick={handleLogout}
                className="
                  flex items-center justify-center gap-2
    px-3 py-2 w-full
    text-white
    hover:opacity-70
    transition-opacity
    font-medium
    bg-brand-button
                "
              >
                <FiLogOut size={16} />
                {t("navbar.logout")}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
