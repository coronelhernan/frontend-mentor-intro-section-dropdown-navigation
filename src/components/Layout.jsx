import Header from "./Header";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-almost-white font-epilogue text-almost-black">
      <Header />
      <main className="flex-1">{children}</main>
    </div>
  );
}
