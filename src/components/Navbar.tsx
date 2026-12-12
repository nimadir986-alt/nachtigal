"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, LogOut, UserCircle } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { createClient } from "@/lib/supabase/client";

interface NavUser {
  id: string;
  email?: string;
  fullName?: string;
}

export function Navbar({ initialUser }: { initialUser: NavUser | null }) {
  const { lang, toggleLang, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<NavUser | null>(initialUser);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          email: session.user.email,
          fullName:
            (session.user.user_metadata?.full_name as string | undefined) ||
            session.user.email?.split("@")[0],
        });
      } else {
        setUser(null);
      }
      router.refresh();
    });

    return () => subscription.unsubscribe();
  }, [router]);

  const handleSignOut = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setMobileOpen(false);
    router.refresh();
  };

  const links = [
    { href: "/xizmatlar", label: t.nav.services },
    { href: "/darslar", label: t.nav.lessons },
    { href: "/standartlar", label: t.nav.standards },
    { href: "/savol-javob", label: t.nav.qa },
  ];

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-stone-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3.5 group shrink-0">
          <div className="w-11 h-11 rounded-full burgundy-gradient border border-gold/60 flex flex-col items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <span className="brand-serif text-gold text-base font-bold tracking-wider leading-none">
              N
            </span>
            <span className="text-[7px] text-gold-light tracking-[0.2em] uppercase mt-0.5">
              X.T
            </span>
          </div>
          <div>
            <div className="brand-serif text-xl sm:text-2xl font-bold tracking-wide text-burgundy leading-none">
              NACHTIGAL
            </div>
            <div className="text-[10px] tracking-[0.25em] text-stone-500 uppercase font-medium mt-1">
              X.T Financial Group
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-stone-700">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors py-1 border-b-2 ${
                isActive(link.href)
                  ? "text-burgundy border-gold font-semibold"
                  : "border-transparent hover:text-burgundy"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language"
            className="px-3 py-1.5 rounded-full border border-stone-300 text-xs font-semibold text-stone-700 hover:border-burgundy hover:text-burgundy transition-colors cursor-pointer"
          >
            {lang === "uz" ? "UZ / EN" : "EN / UZ"}
          </button>

          {user ? (
            <div className="flex items-center gap-2 pl-1">
              <Link
                href="/savol-javob"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-burgundy/5 border border-burgundy/20 text-xs font-semibold text-burgundy hover:bg-burgundy/10 transition-colors"
              >
                <UserCircle className="w-3.5 h-3.5" />
                <span className="max-w-[110px] truncate">
                  {user.fullName || user.email}
                </span>
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                title={t.nav.logout}
                className="p-2 rounded-full border border-stone-300 text-stone-600 hover:text-burgundy hover:border-burgundy transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <Link
              href="/kirish"
              className="px-4 py-2 rounded-full border border-burgundy/30 text-xs font-semibold text-burgundy hover:bg-burgundy/5 transition-colors"
            >
              {t.nav.login}
            </Link>
          )}

          <Link
            href="/xizmatlar#konsultatsiya"
            className="inline-flex items-center px-5 py-2.5 rounded-full burgundy-gradient text-gold-light text-xs font-semibold tracking-wide uppercase hover:opacity-95 transition-opacity shadow-sm"
          >
            {t.nav.cta}
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="px-2.5 py-1.5 rounded-full border border-stone-300 text-xs font-semibold text-stone-700"
          >
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="p-2 rounded-xl border border-stone-300 text-charcoal"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-ivory px-4 py-4 space-y-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2.5 rounded-xl text-sm font-medium ${
                isActive(link.href)
                  ? "bg-burgundy/10 text-burgundy font-semibold"
                  : "text-stone-700 hover:bg-stone-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-stone-200 flex flex-col gap-2">
            {user ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm font-semibold text-stone-700 text-left flex items-center justify-between"
              >
                <span>{user.fullName || user.email}</span>
                <span className="text-burgundy text-xs">{t.nav.logout}</span>
              </button>
            ) : (
              <Link
                href="/kirish"
                onClick={() => setMobileOpen(false)}
                className="w-full px-4 py-2.5 rounded-xl border border-burgundy/30 text-sm font-semibold text-burgundy text-center"
              >
                {t.nav.login}
              </Link>
            )}
            <Link
              href="/xizmatlar#konsultatsiya"
              onClick={() => setMobileOpen(false)}
              className="w-full px-4 py-2.5 rounded-xl burgundy-gradient text-gold-light text-sm font-semibold text-center"
            >
              {t.nav.cta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
