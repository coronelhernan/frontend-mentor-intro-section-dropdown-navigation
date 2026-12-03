import { useEffect, useId, useRef, useState } from "react";
import { navigation } from "../data/navigation";

function Dropdown({ label, items, align, isOpen, onToggle, onClose }) {
  const panelId = useId();

  return (
    <>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={`flex items-center gap-2 transition-colors hover:text-almost-black ${
          isOpen ? "text-almost-black" : ""
        }`}
      >
        {label}
        <img
          src="/images/icon-arrow-down.svg"
          alt=""
          className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <ul
          id={panelId}
          className={`absolute top-full mt-6 flex w-max flex-col gap-4 rounded-xl bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.1)] ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {items.map(({ label, href, icon }) => (
            <li key={label}>
              <a
                href={href}
                onClick={onClose}
                className="flex items-center gap-4 transition-colors hover:text-almost-black"
              >
                {icon && <img src={icon} alt="" className="size-5" />}
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function DesktopNav() {
  const [openLabel, setOpenLabel] = useState(null);
  const linksRef = useRef(null);

  // Close with outside click or with Escape
  useEffect(() => {
    if (!openLabel) return;

    const onPointerDown = (e) => {
      if (!linksRef.current?.contains(e.target)) setOpenLabel(null);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpenLabel(null);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openLabel]);

  const closeDropdown = () => setOpenLabel(null);

  return (
    <div className="hidden w-full items-center justify-between text-sm text-medium-gray lg:flex">
      <ul ref={linksRef} className="flex items-center gap-10">
        {navigation.map(({ label, href, items, align }) => (
          <li key={label} className="relative">
            {items ? (
              <Dropdown
                label={label}
                items={items}
                align={align}
                isOpen={openLabel === label}
                onToggle={() =>
                  setOpenLabel(openLabel === label ? null : label)
                }
                onClose={closeDropdown}
              />
            ) : (
              <a
                href={href}
                className="transition-colors hover:text-almost-black"
              >
                {label}
              </a>
            )}
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-10">
        <a href="#" className="transition-colors hover:text-almost-black">
          Login
        </a>
        <a
          href="#"
          className="rounded-2xl border-2 border-medium-gray px-5 py-2.5 transition-colors hover:border-almost-black hover:text-almost-black"
        >
          Register
        </a>
      </div>
    </div>
  );
}
