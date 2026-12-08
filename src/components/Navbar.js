'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';

function FlagIcon({ code }) {
  switch (code) {
    case 'fr':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] shrink-0 shadow-xs" aria-hidden="true">
          <rect width="8" height="16" x="0" fill="#0055A4" />
          <rect width="8" height="16" x="8" fill="#FFFFFF" />
          <rect width="8" height="16" x="16" fill="#EF4135" />
        </svg>
      );
    case 'en':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] shrink-0 shadow-xs" aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0,0 L24,16 M24,0 L0,16" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" strokeWidth="1.5" />
          <path d="M12,0 V16 M0,8 H24" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M12,0 V16 M0,8 H24" stroke="#C8102E" strokeWidth="3" />
        </svg>
      );
    case 'ar':
      return (
        <svg viewBox="0 0 36 24" className="w-6 h-4 rounded-[2px] shrink-0 shadow-xs" aria-hidden="true">
          <rect width="36" height="24" fill="#E70013" />
          <circle cx="18" cy="12" r="7.5" fill="#FFFFFF" />
          <path
            d="M21.2,8.4 A5.2,5.2 0 1,0 21.2,15.6 A4.1,4.1 0 1,1 21.2,8.4 Z"
            fill="#E70013"
          />
          <polygon
            points="19.6,9.7 20.15,11.25 21.8,11.25 20.45,12.2 20.95,13.75 19.6,12.8 18.25,13.75 18.75,12.2 17.4,11.25 19.05,11.25"
            fill="#E70013"
          />
        </svg>
      );
    case 'de':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] shrink-0 shadow-xs" aria-hidden="true">
          <rect width="24" height="5.34" y="0" fill="#000000" />
          <rect width="24" height="5.33" y="5.33" fill="#DD0000" />
          <rect width="24" height="5.34" y="10.66" fill="#FFCE00" />
        </svg>
      );
    case 'it':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] shrink-0 shadow-xs" aria-hidden="true">
          <rect width="8" height="16" x="0" fill="#009246" />
          <rect width="8" height="16" x="8" fill="#FFFFFF" />
          <rect width="8" height="16" x="16" fill="#CE2B37" />
        </svg>
      );
    default:
      return null;
  }
}

const LANGUAGES = [
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ar', label: 'العربية', short: 'AR' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'it', label: 'Italiano', short: 'IT' },
];

const BOOKINGS_LABELS = {
  fr: 'Mes Réservations',
  en: 'My Bookings',
  ar: 'حجوزاتي',
  de: 'Meine Buchungen',
  it: 'Prenotazioni',
};

const LOGOUT_LABELS = {
  fr: 'Déconnexion',
  en: 'Sign Out',
  ar: 'تسجيل الخروج',
  de: 'Abmelden',
  it: 'Esci',
};

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { user, logoutUser } = useAuth();
  const [open, setOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dropdownRef = useRef(null);
  const headerRef = useRef(null);

  const activeLang = mounted ? lang : 'fr';
  const activeUser = mounted ? user : null;

  const currentLang = LANGUAGES.find((item) => item.code === activeLang) || LANGUAGES[0];
  const displayName = activeUser?.name || activeUser?.email?.split('@')[0] || '';
  const bookingsText = BOOKINGS_LABELS[activeLang] || BOOKINGS_LABELS.fr;

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/cars', label: t.nav.cars },
    { href: '/tours', label: t.nav.tours },
    { href: '/bookings', label: bookingsText },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <header
      ref={headerRef}
      dir={activeLang === 'ar' ? 'rtl' : 'ltr'}
      className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="text-base sm:text-xl font-black tracking-tight text-white flex items-center gap-1.5 shrink-0 whitespace-nowrap"
        >
          <span className="text-emerald-400">Tunisia</span>
          <span>Green</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-emerald-400 transition whitespace-nowrap">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions: Language Dropdown + Auth Controls + Mobile Menu Button */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              className="flex items-center gap-1.5 sm:gap-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap"
            >
              <span className="hidden sm:inline" aria-hidden="true">🌐</span>
              <FlagIcon code={currentLang.code} />
              <span>{currentLang.short}</span>
              <span className={`text-[10px] text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}>
                ▼
              </span>
            </button>

            {open && (
              <div
                className={`absolute mt-2 w-44 rounded-2xl bg-slate-900/95 backdrop-blur-md border border-slate-800 shadow-xl py-1.5 z-50 ${
                  activeLang === 'ar' ? 'left-0' : 'right-0'
                }`}
              >
                {LANGUAGES.map((item) => {
                  const active = activeLang === item.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => {
                        setLang(item.code);
                        setOpen(false);
                      }}
                      className={`w-full px-3.5 py-2 text-sm flex items-center justify-between transition cursor-pointer ${
                        active
                          ? 'bg-emerald-500/15 text-emerald-400 font-bold'
                          : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <FlagIcon code={item.code} />
                        <span>{item.label}</span>
                      </span>
                      {active && <span className="text-xs text-emerald-400">✓</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Auth Button / User State */}
          {activeUser ? (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="hidden lg:inline-flex items-center gap-1.5 bg-slate-900 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-semibold px-3 py-2 rounded-xl">
                <span>👤</span>
                <span className="max-w-[120px] truncate">{displayName}</span>
              </span>
              <button
                type="button"
                onClick={logoutUser}
                className="bg-slate-900 hover:bg-red-500/15 text-slate-200 hover:text-red-400 border border-slate-800 hover:border-red-500/30 font-bold text-xs sm:text-sm px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl transition cursor-pointer whitespace-nowrap"
              >
                {LOGOUT_LABELS[activeLang] || LOGOUT_LABELS.fr}
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl transition shadow-md shadow-emerald-500/20 whitespace-nowrap"
            >
              {t.nav.login}
            </Link>
          )}

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 transition cursor-pointer"
          >
            <span className="text-base leading-none">{mobileMenuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-slate-950/95 border-t border-slate-800 px-4 py-3 flex flex-col gap-1 text-sm font-medium text-slate-200"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl hover:bg-slate-900 hover:text-emerald-400 transition"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}