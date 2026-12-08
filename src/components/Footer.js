'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const footerText =
    t.footer ||
    t.contactPage?.footer ||
    '© 2026 Tunisia Green. Tous droits réservés. Réalisé avec ❤️ par Marwa.';

  const contactLabel =
    t.footerContactLink ||
    t.nav?.contact ||
    'Contactez-nous';

  return (
    <footer className="border-t border-slate-800/70 bg-slate-950/90 py-6 mt-12 text-center text-xs sm:text-sm text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center gap-1.5">
        <p dir="ltr" className="text-center">
          {footerText}
        </p>
        <Link
          href="/contact"
          className="text-emerald-400 hover:text-emerald-300 font-medium underline underline-offset-4 transition"
        >
          {contactLabel}
        </Link>
      </div>
    </footer>
  );
}