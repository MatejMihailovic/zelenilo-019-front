import { BrowserRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import LanguageProvider from "./i18n/LanguageProvider.jsx";
import { DEFAULT_LANGUAGE, isSupportedLanguage } from "./i18n/languages.js";
import HomePage from "./pages/HomePage.jsx";

// Sends the visitor to the default (Serbian) page, optionally scrolled to a section.
function RedirectToLanguage({ hash = "" }) {
  return <Navigate to={{ pathname: `/${DEFAULT_LANGUAGE}`, hash }} replace />;
}

function LocalizedSite() {
  const { lang } = useParams();
  if (!isSupportedLanguage(lang)) return <RedirectToLanguage />;

  return (
    <LanguageProvider lang={lang}>
      <HomePage />
    </LanguageProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/:lang" element={<LocalizedSite />} />
        {/* Addresses of the previous version of the site */}
        <Route path="/gallery" element={<RedirectToLanguage hash="#projects" />} />
        <Route path="/contact" element={<RedirectToLanguage hash="#contact" />} />
        <Route path="*" element={<RedirectToLanguage />} />
      </Routes>
    </BrowserRouter>
  );
}
