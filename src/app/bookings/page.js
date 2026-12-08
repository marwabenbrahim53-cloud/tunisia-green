'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { useBookings } from '@/context/BookingContext';

const UI_TEXT = {
  fr: {
    title: 'Mes Réservations',
    subtitle: 'Consultez et gérez vos réservations d’excursions et de voitures en Tunisie.',
    emptyTitle: 'Aucune réservation pour le moment',
    emptyDesc: 'Explorez nos excursions sahariennes ou louez une voiture pour commencer.',
    exploreTours: 'Découvrir les Excursions',
    exploreCars: 'Voir les Voitures',
    tourBadge: 'Excursion',
    carBadge: 'Voiture',
    client: 'Client',
    phone: 'Téléphone',
    guests: 'Personnes',
    total: 'Total',
    cancelBtn: 'Annuler la réservation',
    clearAll: 'Tout effacer',
    countLabel: 'réservation(s)',
  },
  en: {
    title: 'My Bookings',
    subtitle: 'View and manage your tour and car rental bookings across Tunisia.',
    emptyTitle: 'No bookings yet',
    emptyDesc: 'Browse our tours or rent a car to create your first booking.',
    exploreTours: 'Explore Tours',
    exploreCars: 'Browse Cars',
    tourBadge: 'Tour',
    carBadge: 'Car Rental',
    client: 'Guest',
    phone: 'Phone',
    guests: 'Guests',
    total: 'Total',
    cancelBtn: 'Cancel Booking',
    clearAll: 'Clear All',
    countLabel: 'booking(s)',
  },
  ar: {
    title: 'حجوزاتي',
    subtitle: 'تابع وأدر حجوزات الرحلات وكراء السيارات في تونس بكل سهولة.',
    emptyTitle: 'لا توجد حجوزات حالياً',
    emptyDesc: 'تصفح الرحلات السياحية أو احجز سيارة للبدء.',
    exploreTours: 'استكشاف الرحلات',
    exploreCars: 'تصفح السيارات',
    tourBadge: 'رحلة سياحية',
    carBadge: 'كراء سيارة',
    client: 'الاسم',
    phone: 'الهاتف',
    guests: 'الأشخاص',
    total: 'المجموع',
    cancelBtn: 'إلغاء الحجز',
    clearAll: 'مسح الكل',
    countLabel: 'حجز',
  },
  de: {
    title: 'Meine Buchungen',
    subtitle: 'Sehen und verwalten Sie Ihre Ausflugs- und Mietwagenbuchungen in Tunesien.',
    emptyTitle: 'Noch keine Buchungen vorhanden',
    emptyDesc: 'Entdecken Sie unsere Ausflüge oder mieten Sie ein Fahrzeug.',
    exploreTours: 'Ausflüge entdecken',
    exploreCars: 'Fahrzeuge ansehen',
    tourBadge: 'Ausflug',
    carBadge: 'Mietwagen',
    client: 'Gast',
    phone: 'Telefon',
    guests: 'Personen',
    total: 'Gesamt',
    cancelBtn: 'Buchung stornieren',
    clearAll: 'Alle löschen',
    countLabel: 'Buchung(en)',
  },
  it: {
    title: 'Le Mie Prenotazioni',
    subtitle: 'Controlla e gestisci le tue prenotazioni di escursioni e noleggio auto in Tunisia.',
    emptyTitle: 'Nessuna prenotazione al momento',
    emptyDesc: 'Esplora le nostre escursioni o noleggia un’auto per iniziare.',
    exploreTours: 'Scopri le Escursioni',
    exploreCars: 'Vedi le Auto',
    tourBadge: 'Escursione',
    carBadge: 'Noleggio Auto',
    client: 'Cliente',
    phone: 'Telefono',
    guests: 'Persone',
    total: 'Totale',
    cancelBtn: 'Annulla prenotazione',
    clearAll: 'Svuota tutto',
    countLabel: 'prenotazione/i',
  },
};

export default function BookingsPage() {
  const { lang } = useLanguage();
  const { bookings, cancelBooking, clearBookings } = useBookings();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const activeLang = mounted ? lang : 'fr';
  const list = mounted ? bookings : [];
  const tr = UI_TEXT[activeLang] || UI_TEXT.fr;

  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-emerald-500 selection:text-slate-900 flex flex-col">
      <Navbar />

      <section className="relative py-16 px-6 text-center bg-slate-900 border-b border-slate-800 overflow-hidden">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3">
            {tr.title}
          </h1>
          <p className="text-slate-300 text-sm md:text-base">{tr.subtitle}</p>
        </div>
      </section>

      <div className="max-w-5xl w-full mx-auto px-6 py-10 flex-1">
        {list.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="text-sm text-slate-400">
              <strong className="text-emerald-400 font-bold">{list.length}</strong>{' '}
              {tr.countLabel}
            </span>
            <button
              type="button"
              onClick={clearBookings}
              className="bg-slate-900 hover:bg-red-500/15 text-slate-300 hover:text-red-400 border border-slate-800 hover:border-red-500/30 text-xs font-bold px-4 py-2 rounded-xl transition cursor-pointer"
            >
              {tr.clearAll}
            </button>
          </div>
        )}

        {list.length === 0 ? (
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-12 text-center backdrop-blur-md">
            <p className="text-lg font-bold text-white mb-2">{tr.emptyTitle}</p>
            <p className="text-slate-400 text-sm mb-6">{tr.emptyDesc}</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/tours"
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm transition"
              >
                {tr.exploreTours}
              </Link>
              <Link
                href="/cars"
                className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition"
              >
                {tr.exploreCars}
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {list.map((item) => {
              const isCar = item.type === 'car';
              return (
                <div
                  key={item.id}
                  className="bg-slate-900/70 border border-slate-800 hover:border-emerald-500/40 rounded-3xl p-5 md:p-6 backdrop-blur-md transition flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full ${
                          isCar
                            ? 'bg-teal-500/15 text-teal-300 border border-teal-500/30'
                            : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                        }`}
                      >
                        {isCar ? tr.carBadge : tr.tourBadge}
                      </span>
                      <h2 className="text-lg font-bold text-white">{item.itemTitle}</h2>
                    </div>

                    <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-300 pt-1">
                      <span>
                        <strong className="text-slate-400">{tr.client}:</strong>{' '}
                        {item.customerName}
                      </span>
                      <span>
                        <strong className="text-slate-400">{tr.phone}:</strong>{' '}
                        {item.phone}
                      </span>
                      {item.peopleCount && (
                        <span>
                          <strong className="text-slate-400">{tr.guests}:</strong>{' '}
                          {item.peopleCount}
                        </span>
                      )}
                      {item.extraInfo && (
                        <span className="text-slate-400">{item.extraInfo}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-4 border-t md:border-t-0 border-slate-800 pt-3 md:pt-0">
                    <div className="text-emerald-400 font-extrabold text-base">
                      {tr.total}: {item.totalPrice} DT
                    </div>
                    <button
                      type="button"
                      onClick={() => cancelBooking(item.id)}
                      className="bg-slate-950 hover:bg-red-500/15 text-slate-300 hover:text-red-400 border border-slate-800 hover:border-red-500/30 text-xs font-bold px-4 py-2 rounded-xl transition cursor-pointer"
                    >
                      {tr.cancelBtn}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}