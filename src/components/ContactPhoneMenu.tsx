import { useEffect, useRef, useState } from "react";
import { MessageCircle, Phone, Send } from "lucide-react";
import { cn } from "./ui/Button";
import { SITE_CONTACTS } from "../data/site";

type ContactPhoneMenuProps = {
  label?: string;
  className?: string;
  menuAlign?: "left" | "right" | "center";
  menuSide?: "top" | "bottom";
  showIcon?: boolean;
  iconClassName?: string;
};

const PHONE_DIGITS = SITE_CONTACTS.phoneHref.replace("tel:+", "");
const TELEGRAM_HREF = `tg://resolve?phone=${PHONE_DIGITS}`;
const VIBER_HREF = `viber://chat?number=%2B${PHONE_DIGITS}`;

export const ContactPhoneMenu = ({
  label = SITE_CONTACTS.phone,
  className,
  menuAlign = "center",
  menuSide = "bottom",
  showIcon = false,
  iconClassName,
}: ContactPhoneMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const updateDevice = () => setIsMobile(query.matches);

    updateDevice();
    query.addEventListener("change", updateDevice);
    return () => query.removeEventListener("change", updateDevice);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const alignClass = {
    left: "left-0",
    right: "right-0",
    center: "left-1/2 -translate-x-1/2",
  }[menuAlign];
  const sideClass = menuSide === "top" ? "bottom-full mb-3" : "top-full mt-3";

  return (
    <div ref={wrapperRef} className="relative inline-flex">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
        className={cn(
          "inline-flex items-center gap-2 rounded-lg font-semibold transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
          className
        )}
      >
        {showIcon ? <Phone className={cn("h-4 w-4", iconClassName)} /> : null}
        <span>{label}</span>
      </button>

      {isOpen ? (
        <div
          role="menu"
          className={cn(
            "absolute z-[70] w-72 rounded-xl border border-slate-200 bg-white p-3 text-left text-slate-900 shadow-xl",
            sideClass,
            alignClass
          )}
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500">
            {isMobile ? "Оберіть спосіб зв'язку" : "Написати через месенджер"}
          </p>

          <div className="space-y-2">
            {isMobile ? (
              <a
                role="menuitem"
                href={SITE_CONTACTS.phoneHref}
                className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-3 text-sm font-bold text-slate-800 hover:border-blue-300 hover:bg-blue-50"
              >
                <Phone className="h-5 w-5 text-blue-700" />
                Подзвонити через телефон
              </a>
            ) : null}

            <a
              role="menuitem"
              href={TELEGRAM_HREF}
              className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-3 text-sm font-bold text-slate-800 hover:border-blue-300 hover:bg-blue-50"
            >
              <Send className="h-5 w-5 text-sky-600" />
              Відкрити Telegram
            </a>

            <a
              role="menuitem"
              href={VIBER_HREF}
              className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-3 text-sm font-bold text-slate-800 hover:border-purple-300 hover:bg-purple-50"
            >
              <MessageCircle className="h-5 w-5 text-purple-700" />
              Відкрити Viber
            </a>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Якщо застосунок не відкрився, скористайтесь номером {SITE_CONTACTS.phone}.
          </p>
        </div>
      ) : null}
    </div>
  );
};
