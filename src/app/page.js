'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function Home() {
  const { t } = useLanguage();
  const [returnToOtherCity, setReturnToOtherCity] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const h = t.home;

  const handleSearch = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-emerald-500 selection:text-slate-900 relative">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden py-16">
        {/* Background Image with Dark Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 scale-105"
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        >
          <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-[2px]" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-6 mb-8">
          <h1 className="text-4xl md:text-7xl font-black tracking-tight text-white mb-6 leading-tight">
            {h.heroTitleLine1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
              {h.heroTitleHighlight}
            </span>
          </h1>

          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-light">
            {h.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link
              href="/cars"
              className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg shadow-emerald-500/25 transition duration-300 hover:-translate-y-0.5"
            >
              {h.ctaCars}
            </Link>

            <Link
              href="/tours"
              className="w-full sm:w-auto bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700/80 font-semibold px-8 py-4 rounded-xl backdrop-blur-md transition duration-300 hover:-translate-y-0.5"
            >
              {h.ctaTours}
            </Link>
          </div>
        </div>

        {/* Quick Search Widget */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6">
          <div className="bg-slate-900/90 border border-slate-800 p-6 md:p-8 rounded-3xl backdrop-blur-xl shadow-2xl shadow-black/80">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              {h.searchTitle}
            </h2>

            <form
              onSubmit={handleSearch}
              className={`grid grid-cols-1 ${
                returnToOtherCity ? 'md:grid-cols-5' : 'md:grid-cols-4'
              } gap-4 transition-all duration-300`}
            >
              {/* Service Selection */}
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
                  {h.serviceLabel}
                </label>
                <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition duration-300 text-sm">
                  <option value="car">{h.serviceCar}</option>
                  <option value="tour">{h.serviceTour}</option>
                </select>
              </div>

              {/* Lieu de départ */}
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
                  {h.pickupLabel}
                </label>
                <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition duration-300 text-sm">
                  <option value="tunis">{h.cities.tunis}</option>
                  <option value="sousse">{h.cities.sousse}</option>
                  <option value="monastir">{h.cities.monastir}</option>
                  <option value="djerba">{h.cities.djerba}</option>
                  <option value="tozeur">{h.cities.tozeur}</option>
                </select>
              </div>

              {/* Lieu de Destination */}
              {returnToOtherCity && (
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
                    {h.dropoffLabel}
                  </label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition duration-300 text-sm">
                    <option value="sousse">{h.cities.soussePort}</option>
                    <option value="tunis">{h.cities.tunis}</option>
                    <option value="monastir">{h.cities.monastir}</option>
                    <option value="djerba">{h.cities.djerba}</option>
                    <option value="tozeur">{h.cities.tozeur}</option>
                  </select>
                </div>
              )}

              {/* Date */}
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
                  {h.dateLabel}
                </label>
                <input
                  type="date"
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition duration-300 text-sm cursor-pointer [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                />
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 px-6 rounded-xl transition duration-300 shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
                >
                  {h.searchBtn}
                </button>
              </div>
            </form>

            {/* Checkbox Option */}
            <div className="mt-4 flex items-center gap-2">
              <input
                type="checkbox"
                id="returnDiff"
                checked={returnToOtherCity}
                onChange={(e) => setReturnToOtherCity(e.target.checked)}
                className="w-4 h-4 rounded border-slate-700 text-emerald-500 focus:ring-emerald-500 bg-slate-950 cursor-pointer"
              />
              <label htmlFor="returnDiff" className="text-xs text-slate-400 cursor-pointer select-none">
                {h.returnDiffLabel}
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Modal النافذة المنبثقة للنتيجة */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-3xl p-6 md:p-8 shadow-2xl shadow-emerald-500/10 text-white animate-scaleUp">
            {/* Header */}
            <div className="text-center mb-6">
              <span className="text-2xl">📍</span>
              <h3 className="text-xl font-bold mt-2 text-emerald-400">{h.modal.title}</h3>
            </div>

            {/* Agence de Départ */}
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 mb-4">
              <span className="text-xs text-slate-400 block mb-1">{h.modal.pickupAgencyLabel}</span>
              <p className="font-semibold text-white text-sm md:text-base">{h.modal.pickupAgencyValue}</p>
            </div>

            {/* Agence de Retour */}
            {returnToOtherCity && (
              <div className="bg-teal-500/10 border border-teal-500/30 rounded-2xl p-4 mb-6">
                <span className="text-xs text-slate-400 block mb-1">{h.modal.dropoffAgencyLabel}</span>
                <p className="font-semibold text-white text-sm md:text-base">{h.modal.dropoffAgencyValue}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-3">
              <Link
                href="/cars"
                className="block w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3.5 rounded-xl text-center transition duration-300 shadow-lg shadow-emerald-500/20"
              >
                {h.modal.viewCarsBtn}
              </Link>
              <button
                onClick={() => setShowModal(false)}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-3 rounded-xl transition duration-300 text-sm"
              >
                {h.modal.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Features Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            {h.whyTitlePrefix} <span className="text-emerald-400">{h.whyTitleBrand}</span> ?
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">{h.whySubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-md hover:border-emerald-500/50 transition duration-300 flex flex-col">
            <div className="relative h-44 w-full overflow-hidden bg-slate-800">
              <img
                src="/images/toyota.jpg"
                alt={h.features.fleetTitle}
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <div className="p-8">
              <h3 className="text-xl font-bold mb-3 text-white">{h.features.fleetTitle}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{h.features.fleetDesc}</p>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-md hover:border-emerald-500/50 transition duration-300 flex flex-col">
            <div className="relative h-44 w-full overflow-hidden bg-slate-800">
              <img
                src="/images/card0.jpg"
                alt={h.features.toursTitle}
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <div className="p-8">
              <h3 className="text-xl font-bold mb-3 text-white">{h.features.toursTitle}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{h.features.toursDesc}</p>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-md hover:border-emerald-500/50 transition duration-300 flex flex-col">
            <div className="relative h-44 w-full overflow-hidden bg-slate-800">
              <img
                src="/images/keys.jpg"
                alt={h.features.bookingTitle}
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <div className="p-8">
              <h3 className="text-xl font-bold mb-3 text-white">{h.features.bookingTitle}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{h.features.bookingDesc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}