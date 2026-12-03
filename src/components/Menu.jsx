import { useId, useState } from "react";
import { navigation } from "../data/navigation";

function MenuDropdown({ label, items, onNavigate }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex items-center gap-3 transition-colors hover:text-almost-black"
      >
        {label}
        <img
          src="/images/icon-arrow-down.svg"
          alt=""
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul id={panelId} className="mt-5 ml-6 flex flex-col gap-4">
          {items.map(({ label, href, icon }) => (
            <li key={label}>
              <a
                href={href}
                onClick={onNavigate}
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

export default function Menu({ id, isOpen, onClose }) {
  return (
    <>
      {/* Dark background */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-black/60 transition-[opacity,visibility] duration-300 lg:hidden ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      {/* Side panel */}
      <div
        id={id}
        className={`fixed inset-y-0 right-0 z-40 flex w-[64%] max-w-xs flex-col overflow-y-auto bg-almost-white px-6 pt-24 pb-10 transition-[transform,visibility] duration-300 lg:hidden ${
          isOpen ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <ul className="flex flex-col gap-5 text-medium-gray">
          {navigation.map(({ label, href, items }) => (
            <li key={label}>
              {items ? (
                <MenuDropdown
                  label={label}
                  items={items}
                  onNavigate={onClose}
                />
              ) : (
                <a
                  href={href}
                  onClick={onClose}
                  className="transition-colors hover:text-almost-black"
                >
                  {label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center gap-4 text-medium-gray">
          <a
            href="#"
            onClick={onClose}
            className="transition-colors hover:text-almost-black"
          >
            Login
          </a>
          <a
            href="#"
            onClick={onClose}
            className="w-full rounded-2xl border-2 border-medium-gray py-3 text-center transition-colors hover:border-almost-black hover:text-almost-black"
          >
            Register
          </a>
        </div>
      </div>
    </>
  );
}
