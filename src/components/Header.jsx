import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-4 py-5 lg:px-10">
      <a href="/" aria-label="Snap, inicio">
        <img src="/images/logo.svg" alt="" className="h-6 lg:h-7" />
      </a>
      <Navbar />
    </header>
  );
}
