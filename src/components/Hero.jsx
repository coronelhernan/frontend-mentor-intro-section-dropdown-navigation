const clients = [
  { name: "Databiz", src: "/images/client-databiz.svg" },
  { name: "Audiophile", src: "/images/client-audiophile.svg" },
  { name: "Meet", src: "/images/client-meet.svg" },
  { name: "Maker", src: "/images/client-maker.svg" },
];

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="flex flex-col-reverse lg:flex-row lg:items-start lg:justify-between lg:gap-10 lg:px-10 lg:pt-12 lg:pb-12 xl:pl-[165px] xl:pr-[130px]"
    >
      {/* Bloque de texto */}
      <div className="flex flex-col items-center px-4 pt-12 pb-10 text-center lg:items-start lg:px-0 lg:pt-22 lg:pb-0 lg:text-left">
        <h1
          id="hero-title"
          className="text-[40px] leading-none font-bold tracking-tight md:text-5xl lg:text-6xl xl:text-[80px]"
        >
          Make <br className="max-lg:hidden" />
          remote work
        </h1>

        <p className="mt-6 max-w-[40ch] text-base text-gray-text md:max-w-[44ch] lg:mt-15 lg:text-lg xl:text-xl">
          Get your team in sync, no matter your location. Streamline processes,
          create team rituals, and watch productivity soar.
        </p>

        <a
          href="#"
          className="mt-8 rounded-2xl border-2 border-almost-black bg-almost-black px-8 py-3.5 font-bold text-almost-white transition-colors hover:bg-transparent hover:text-almost-black lg:mt-14"
        >
          Learn more
        </a>

        <ul
          aria-label="Empresas que confían en nosotros"
          className="mt-12 flex w-full items-center justify-between gap-4 lg:mt-26 lg:w-auto lg:justify-start lg:gap-10"
        >
          {clients.map(({ name, src }) => (
            <li key={name}>
              <img src={src} alt={name} className="h-4 w-auto lg:h-6" />
            </li>
          ))}
        </ul>
      </div>

      {/* Ilustración */}
      <figure className="lg:shrink-0">
        <picture>
          <source
            media="(min-width: 1024px)"
            srcSet="/images/image-hero-desktop.png"
          />
          <img
            src="/images/image-hero-mobile.png"
            alt="Hombre trabajando con una laptop rodeado de formas geométricas"
            className="h-auto w-full lg:w-[400px] xl:w-[480px]"
          />
        </picture>
      </figure>
    </section>
  );
}
