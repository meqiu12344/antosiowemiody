import Image from "next/image";
import Link from "next/link";
import { featuredHoneys, honeys } from "@/lib/honeys";

export default function Home() {
  return (
    <div className="min-h-screen text-zinc-900">
      <header className="hero-gradient relative">
        <nav className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 sm:py-6">
          <Link href="/" className="text-base sm:text-xl font-bold tracking-tight text-amber-900">
            🍯 <span className="hidden sm:inline">AntosioweMiody.pl</span><span className="sm:hidden">Miody</span>
          </Link>
          <div className="hidden items-center gap-6 lg:gap-8 text-sm font-medium md:flex">
            <Link href="/#o-nas" className="text-amber-900/80 transition hover:text-amber-900">
              O nas
            </Link>
            <Link href="/miody" className="text-amber-900/80 transition hover:text-amber-900">
              Wszystkie miody
            </Link>
            <Link href="/#kontakt" className="text-amber-900/80 transition hover:text-amber-900">
              Kontakt
            </Link>
          </div>
          <Link
            href="/miody"
            className="btn-primary rounded-full px-4 py-2 sm:px-6 sm:py-2.5 text-xs sm:text-sm"
          >
            Zobacz ofertę
          </Link>
        </nav>

        <section className="relative z-10 mx-auto grid w-full max-w-6xl gap-8 sm:gap-12 px-4 sm:px-6 pb-12 sm:pb-20 pt-8 sm:pt-12 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div className="space-y-5 sm:space-y-8 animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/60 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold text-amber-800 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-green-500 animate-pulse"></span>
              Świeży zbiór 2026
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-amber-900">
              Naturalne miody
              <span className="block text-amber-600">prosto z pasieki</span>
            </h1>
            <p className="text-base sm:text-lg text-amber-800/80 max-w-lg">
              Odkryj kolekcję miodów o różnych smakach i właściwościach. Rodzinny sklep pokazowy 
              z tradycją i pasją do pszczelarstwa.
            </p>
            <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row">
              <Link
                href="/miody"
                className="btn-primary rounded-full px-6 py-3 sm:px-8 sm:py-4 text-center text-xs sm:text-sm"
              >
                Poznaj wszystkie miody →
              </Link>
              <Link
                href="/#o-nas"
                className="btn-secondary rounded-full px-6 py-3 sm:px-8 sm:py-4 text-center text-xs sm:text-sm"
              >
                Dowiedz się więcej
              </Link>
            </div>
            <div className="flex items-center justify-between sm:justify-start sm:gap-8 pt-2 sm:pt-4">
              <div className="text-center">
                <p className="text-2xl sm:text-3xl font-bold text-amber-900">9</p>
                <p className="text-[10px] sm:text-xs text-amber-700">rodzajów</p>
              </div>
              <div className="h-6 sm:h-8 w-px bg-amber-300"></div>
              <div className="text-center">
                <p className="text-2xl sm:text-3xl font-bold text-amber-900">100%</p>
                <p className="text-[10px] sm:text-xs text-amber-700">naturalnie</p>
              </div>
              <div className="h-6 sm:h-8 w-px bg-amber-300"></div>
              <div className="text-center">
                <p className="text-2xl sm:text-3xl font-bold text-amber-900">❤️</p>
                <p className="text-[10px] sm:text-xs text-amber-700">z pasją</p>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-up-delay hidden sm:block">
            <div className="absolute -top-4 -right-4 h-24 w-24 sm:h-32 sm:w-32 rounded-full bg-amber-400/30 blur-3xl"></div>
            <div className="absolute -bottom-4 -left-4 h-16 w-16 sm:h-24 sm:w-24 rounded-full bg-orange-400/30 blur-3xl"></div>
            <div className="glass card-glow rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 relative">
              <div className="absolute z-10 top-3 right-3 sm:top-4 sm:right-4 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-2 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-bold text-white">
                Bestseller
              </div>
              <Image
                src="/images/miod_lipowy.jpg"
                alt="Miód lipowy"
                width={480}
                height={480}
                className="h-auto w-full rounded-2xl sm:rounded-3xl animate-float honey-icon"
                priority
              />
              <div className="mt-4 sm:mt-6 space-y-2 sm:space-y-3 text-center">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-amber-900">Miód lipowy</h3>
                <p className="text-xs sm:text-sm text-zinc-600">
                  Wyraźny aromat kwiatów lipy i delikatna nuta ziołowa.
                </p>
                <p className="text-lg sm:text-xl md:text-2xl font-bold text-amber-600">40 zł</p>
              </div>
            </div>
          </div>
        </section>
      </header>

      <main className="mx-auto w-full max-w-6xl space-y-12 sm:space-y-16 md:space-y-24 px-4 sm:px-6 py-10 sm:py-16 md:py-20">
        <section id="o-nas" className="grid gap-8 sm:gap-12 md:grid-cols-[1fr_1fr] md:items-center">
          <div className="space-y-4 sm:space-y-6">
            <span className="badge rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs uppercase tracking-wider">
              Nasza historia
            </span>
            <h2 className="mt-5 section-title text-2xl sm:text-3xl md:text-4xl font-bold">
              Rodzinne pszczelarstwo z pasją
            </h2>
            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed">
              Antosiowe Miody to mała pasieka, w której dbamy o pszczoły i
              tradycyjne metody pozyskiwania miodu. Każdy słoik ma swoją historię.
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {[
                "🐝 Etyczna opieka",
                "🌿 Ręczne wirowanie",
                "📍 Lokalne pochodzenie",
              ].map((item) => (
                <span
                  key={item}
                  className="badge rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {honeys.slice(0, 4).map((honey, index) => (
              <Link
                href={`/miody/${honey.slug}`}
                key={honey.slug}
                className={`card-glow glass flex items-center gap-4 rounded-2xl ${
                  index === 0 ? 'animate-fade-up' : 
                  index === 1 ? 'animate-fade-up-delay' : 
                  'animate-fade-up-delay-2'
                }`}
              >
                <div className="h-26 w-26 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center flex-shrink-0">
                  <Image
                    src={honey.image}
                    alt={honey.name}
                    width={80}
                    height={80}
                    className="h-[100%] w-[100%] object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-amber-900">{honey.name}</p>
                  <p className="text-sm font-bold text-amber-600">{honey.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-6 sm:space-y-10">
          <div className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2 sm:space-y-3">
              <span className="badge rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs uppercase tracking-wider">
                Polecane
              </span>
              <h2 className="mt-5 section-title text-2xl sm:text-3xl md:text-4xl font-bold">
                Nasze ulubione miody
              </h2>
            </div>
            <Link
              href="/miody"
              className="btn-secondary rounded-full px-4 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm w-fit"
            >
              Zobacz wszystkie →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 md:grid-cols-3">
            {featuredHoneys.map((honey, index) => (
              <Link
                key={honey.slug}
                href={`/miody/${honey.slug}`}
                className={`card-glow glass flex h-full flex-col rounded-2xl sm:rounded-3xl overflow-hidden ${
                  index === 0 ? 'animate-fade-up' : 
                  index === 1 ? 'animate-fade-up-delay' : 
                  'animate-fade-up-delay-2'
                }`}
              >
                <div className="aspect-square bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center">
                  <Image
                    src={honey.image}
                    alt={honey.name}
                    width={200}
                    height={200}
                    className="h-[100%] w-[100%] object-cover"
                  />
                </div>
                <div className="p-3 sm:p-4 md:p-5">
                  <h3 className="text-sm sm:text-base md:text-lg font-bold text-amber-900 line-clamp-1">{honey.name}</h3>
                  <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-zinc-500 line-clamp-1">{honey.taste}</p>
                  <div className="mt-2 sm:mt-3 flex items-center justify-between">
                    <span className="text-base sm:text-lg md:text-xl font-bold text-amber-600">{honey.price}</span>
                    <span className="text-[10px] sm:text-xs text-zinc-400">{honey.weight}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-amber-500 via-amber-400 to-orange-400 p-5 sm:p-8 md:p-10 lg:p-14" id="kontakt">
          <div className="absolute top-0 right-0 h-32 w-32 sm:h-48 sm:w-48 md:h-64 md:w-64 rounded-full bg-white/10 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 h-24 w-24 sm:h-36 sm:w-36 md:h-48 md:w-48 rounded-full bg-orange-600/20 blur-3xl"></div>
          <div className="relative z-10 grid gap-6 sm:gap-8 md:gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                Chcesz spróbować naszych miodów?
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-white/90">
                Skontaktuj się z nami – chętnie opowiemy o pasiece i podpowiemy,
                który miód wybrać.
              </p>
              <div className="flex flex-col gap-2 sm:gap-3 text-white text-sm sm:text-base">
                <span className="flex items-center gap-2 sm:gap-3 font-medium">
                  <span className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/20 text-sm">📍</span>
                  Pasieka Antosiowe Miody
                </span>
                <span className="flex items-center gap-2 sm:gap-3 font-medium">
                  <span className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/20 text-sm">📞</span>
                  +48 600 000 000
                </span>
                <span className="flex items-center gap-2 sm:gap-3 font-medium">
                  <span className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/20 text-sm">✉️</span>
                  kontakt@antosiowemiody.pl
                </span>
              </div>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <div className="rounded-xl sm:rounded-2xl bg-white/95 p-4 sm:p-6 backdrop-blur-sm">
                <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-amber-600">Godziny otwarcia</p>
                <p className="mt-1 sm:mt-2 text-lg sm:text-xl md:text-2xl font-bold text-amber-900">Pon–Sob 9:00–18:00</p>
                <p className="text-xs sm:text-sm text-zinc-600">Niedziela: po wcześniejszym kontakcie</p>
              </div>
              <Link
                href="/miody"
                className="flex items-center justify-center rounded-full bg-white px-4 py-3 sm:px-6 sm:py-4 text-xs sm:text-sm font-bold text-amber-700 shadow-lg transition hover:shadow-xl hover:-translate-y-1"
              >
                Zobacz wszystkie miody →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-amber-100 bg-gradient-to-b from-white to-amber-50/50">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 sm:gap-6 px-4 sm:px-6 py-6 sm:py-10 md:flex-row">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-xl sm:text-2xl">🍯</span>
            <span className="font-bold text-amber-900 text-sm sm:text-base">AntosioweMiody.pl</span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-500 text-center">© 2026 Antosiowe Miody</p>
          <div className="flex gap-4 sm:gap-6">
            <Link href="/miody" className="text-xs sm:text-sm font-medium text-zinc-600 hover:text-amber-700">
              Miody
            </Link>
            <Link href="/#kontakt" className="text-xs sm:text-sm font-medium text-zinc-600 hover:text-amber-700">
              Kontakt
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
