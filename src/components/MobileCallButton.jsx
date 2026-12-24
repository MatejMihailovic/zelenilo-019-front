import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/context.js";
import company from "../data/company.js";
import Icon from "./Icon.jsx";

// Floating "call" button for phones, shown once the visitor scrolls past the hero.
export default function MobileCallButton() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={`tel:${company.phone}`}
      aria-label={`${t.hero.callLabel}: ${company.phoneDisplay}`}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-lime text-forest-900 shadow-xl shadow-forest-900/25 transition duration-300 lg:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <Icon name="phone" className="h-6 w-6" />
    </a>
  );
}
