import Image from "next/image";
import Link from "next/link";
import { honeys } from "@/lib/honeys";

export default function HoneyListPage() {
  return (
    <div className="min-h-screen">
      <header className="bg-gradient-to-r from-amber-50 via-amber-100/50 to-orange-50">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 sm:py-6">
          <Link href="/" className="flex items-center gap-1.5 text-base sm:text-xl font-bold tracking-tight text-amber-900">
            <span>🍯</span> <span className="hidden xs:inline">AntosioweMiody</span><span className="xs:hidden">Miody</span>
          </Link>
          <div className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium">
            <Link href="/" className="text-amber-800/80 hover:text-amber-900 transition">
              Strona główna
            </Link>
            <Link href="/#kontakt" className="hidden sm:block text-amber-800/80 hover:text-amber-900 transition">
              Kontakt
            </Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl space-y-6 sm:space-y-10 px-4 sm:px-6 py-8 sm:py-12">
        <div className="space-y-3 sm:space-y-4 animate-fade-up">
          <span className="badge rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs uppercase tracking-wider">
            Kolekcja miodów
          </span>
          <h1 className="mt-5 section-title text-3xl sm:text-4xl md:text-5xl font-bold">
            Poznaj nasze miody
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-zinc-600">
            Każdy miód ma inny smak, zapach i wartości. Kliknij, aby poznać
            szczegóły.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {honeys.map((honey, index) => (
            <Link
              key={honey.slug}
              href={`/miody/${honey.slug}`}
              className={`card-glow glass flex h-full flex-col rounded-2xl sm:rounded-3xl overflow-hidden ${
                index < 3 ? 'animate-fade-up' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative aspect-cover bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center">
                <Image
                  src={honey.image}
                  alt={honey.name}
                  width={200}
                  height={200}
                  className="h-[100%] w-[100%] object-contain"
                />
              </div>
              <div className="p-3 sm:p-4 md:p-5 flex flex-col flex-1">
                <h2 className="text-sm sm:text-base md:text-lg font-bold text-amber-900 line-clamp-1">{honey.name}</h2>
                <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-zinc-500 line-clamp-1">{honey.taste}</p>
                <div className="mt-auto pt-2 sm:pt-4 flex items-center justify-between">
                  <span className="text-base sm:text-lg md:text-xl font-bold text-amber-600">{honey.price}</span>
                  <span className="text-[10px] sm:text-xs text-zinc-400">{honey.weight}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-amber-100 via-amber-50 to-orange-100 p-4 sm:p-6 md:p-8 text-center">
          <p className="text-sm sm:text-base md:text-lg font-medium text-amber-900">
            🏡 To sklep pokazowy – nie prowadzimy sprzedaży online.
          </p>
          <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-amber-700">
            <Link href="/#kontakt" className="underline hover:no-underline">Skontaktuj się z nami</Link>, aby zapytać o dostępność.
          </p>
        </div>
      </main>
      
      <footer className="border-t border-amber-100 bg-gradient-to-b from-white to-amber-50/50">
        <div className="mx-auto flex w-full max-w-6xl flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 py-6 sm:py-8">
          <span className="text-xs sm:text-sm text-zinc-500">© 2026 Antosiowe Miody</span>
          <Link href="/" className="text-xs sm:text-sm font-medium text-amber-700 hover:text-amber-800">
            ← Powrót na stronę główną
          </Link>
        </div>
      </footer>
    </div>
  );
}
