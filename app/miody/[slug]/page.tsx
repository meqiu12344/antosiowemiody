import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getHoneyBySlug, honeys } from "@/lib/honeys";

type HoneyDetailPageProps = {
  params: Promise<{ slug: string }>; // 1. Update type: params is now a Promise
};

export function generateStaticParams() {
  return honeys.map((honey) => ({ slug: honey.slug }));
}

// 2. Make component async
export default async function HoneyDetailPage({ params }: HoneyDetailPageProps) {
  // 3. Await the params before using them
  const { slug } = await params; 
  const honey = getHoneyBySlug(slug);

  if (!honey) {
    notFound();
  }

  return (
    <div className="min-h-screen">
       {/* ... rest of your JSX remains exactly the same ... */}
       <header className="bg-gradient-to-r from-amber-50 via-amber-100/50 to-orange-50">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 sm:py-6">
          <Link href="/" className="flex items-center gap-1.5 sm:gap-2 text-base sm:text-xl font-bold tracking-tight text-amber-900">
            <span>🍯</span> <span className="hidden sm:inline">AntosioweMiody.pl</span><span className="sm:hidden">Miody</span>
          </Link>
          <div className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium">
            <Link href="/miody" className="text-amber-800/80 hover:text-amber-900 transition">
              Wszystkie miody
            </Link>
            <Link href="/#kontakt" className="hidden sm:block text-amber-800/80 hover:text-amber-900 transition">
              Kontakt
            </Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl space-y-6 sm:space-y-8 md:space-y-12 px-4 sm:px-6 py-6 sm:py-8 md:py-12">
        <Link
          href="/miody"
          className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold text-amber-700 hover:text-amber-800 transition"
        >
          <span>←</span> Wróć do listy miodów
        </Link>

        <section className="grid gap-6 sm:gap-8 md:gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div className="animate-fade-up">
            <div className="aspect-square rounded-2xl sm:rounded-3xl bg-gradient-to-br from-amber-50 via-amber-100/50 to-orange-50 flex items-center justify-center relative overflow-hidden">
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10">
                <span className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-bold text-white shadow-lg">
                  {honey.price}
                </span>
              </div>
              <Image
                src={honey.image}
                alt={honey.name}
                width={400}
                height={400}
                className="h-[100%] w-[100%] object-cover honey-detail-icon"
                priority
              />
            </div>
          </div>
          
          <div className="space-y-4 sm:space-y-6 animate-fade-up-delay">
            <h1 className="section-title text-2xl sm:text-3xl md:text-4xl font-bold">
              {honey.name}
            </h1>
            
            <p className="text-sm sm:text-base md:text-lg text-zinc-600 leading-relaxed">{honey.description}</p>
            
            <div className="flex flex-wrap gap-4 sm:gap-6 text-xs sm:text-sm">
              <div>
                <p className="text-zinc-500">Smak</p>
                <p className="font-semibold text-amber-900">{honey.taste}</p>
              </div>
              <div>
                <p className="text-zinc-500">Pojemność</p>
                <p className="font-semibold text-amber-900">{honey.weight}</p>
              </div>
              <div>
                <p className="text-zinc-500">Sezon</p>
                <p className="font-semibold text-amber-900">{honey.season}</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {honey.benefits.map((benefit) => (
                <span key={benefit} className="badge rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm">
                  {benefit}
                </span>
              ))}
            </div>
            
            <div className="flex flex-col gap-2 sm:gap-3 pt-2 sm:pt-4">
              <a
                href="mailto:kontakt@antosiowemiody.pl"
                className="btn-primary rounded-full px-6 py-3 sm:px-8 sm:py-4 text-center text-xs sm:text-sm"
              >
                Zapytaj o dostępność
              </a>
              <Link
                href="/miody"
                className="btn-secondary rounded-full px-6 py-3 sm:px-8 sm:py-4 text-center text-xs sm:text-sm"
              >
                Zobacz inne miody
              </Link>
            </div>
          </div>
        </section>

        <section className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-amber-100 via-amber-50 to-orange-100 p-4 sm:p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div>
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-amber-900">Zainteresowany tym miodem?</h3>
              <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-amber-700">Skontaktuj się z nami, aby zamówić lub dowiedzieć się więcej.</p>
            </div>
            <Link
              href="/#kontakt"
              className="btn-primary rounded-full px-5 py-2.5 sm:px-8 sm:py-3 text-center text-xs sm:text-sm whitespace-nowrap"
            >
              Skontaktuj się →
            </Link>
          </div>
        </section>
      </main>
      
      <footer className="border-t border-amber-100 bg-gradient-to-b from-white to-amber-50/50">
        <div className="mx-auto flex w-full max-w-6xl flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 py-5 sm:py-8">
          <span className="text-xs sm:text-sm text-zinc-500">© 2026 Antosiowe Miody</span>
          <Link href="/miody" className="text-xs sm:text-sm font-medium text-amber-700 hover:text-amber-800">
            ← Powrót do listy miodów
          </Link>
        </div>
      </footer>
    </div>
  );
}