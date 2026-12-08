'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactPage() {
  const { t, lang } = useLanguage();
  const tr = t.contactPage;

  // États pour les champs du formulaire
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Location de voiture');
  const [message, setMessage] = useState('');

  // État pour la modale de succès
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const okLabelByLang = {
    fr: 'OK',
    en: 'OK',
    ar: 'حسناً',
    de: 'OK',
    it: 'OK',
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !email || !message) return;

    // Afficher la modale de succès
    setShowSuccessModal(true);

    // Vider les champs
    setFullName('');
    setEmail('');
    setSubject('Location de voiture');
    setMessage('');
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-emerald-500 selection:text-slate-900">
      <Navbar />

      {/* Header Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-black mb-4">
          {tr.titlePrefix}
          <span className="text-emerald-400">{tr.titleHighlight}</span> 📞
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">{tr.subtitle}</p>
      </section>

      {/* Main Content Grid */}
      <section className="pb-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Contact Info & Support Cards */}
          <div className="space-y-6">
            <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl backdrop-blur-md">
              <h2 className="text-2xl font-bold mb-6 text-white">{tr.coordsTitle}</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-xl shrink-0">
                    📍
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-400">
                      {tr.addressLabel}
                    </h3>
                    <p className="text-white font-medium mt-1">{tr.addressValue}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-xl shrink-0">
                    📞
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-400">
                      {tr.phoneLabel}
                    </h3>
                    <p dir="ltr" className="text-white font-medium mt-1">
                      +216 99 000 000
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-xl shrink-0">
                    ✉️
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-400">
                      {tr.emailLabel}
                    </h3>
                    <p dir="ltr" className="text-white font-medium mt-1">
                      contact@tunisiagreen.tn
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours Card */}
            <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-white mb-2">{tr.hoursTitle}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{tr.hoursDesc}</p>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl backdrop-blur-md">
            <h2 className="text-2xl font-bold mb-6 text-white">{tr.formTitle}</h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
                  {tr.fullName}
                </label>
                <input
                  type="text"
                  required
                  placeholder={tr.namePlaceholder}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 transition duration-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
                  {tr.email}
                </label>
                <input
                  type="email"
                  required
                  placeholder="exemple@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 transition duration-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
                  {tr.subject}
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition duration-300"
                >
                  <option value="Location de voiture">{tr.subjectCar}</option>
                  <option value="Réservation de circuit">{tr.subjectTour}</option>
                  <option value="Autre demande">{tr.subjectOther}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
                  {tr.message}
                </label>
                <textarea
                  rows="4"
                  required
                  placeholder={tr.messagePlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 transition duration-300 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3.5 rounded-xl transition duration-300 shadow-lg shadow-emerald-500/20 cursor-pointer"
              >
                {tr.sendBtn}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ✅ Modale de Succès */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-6 text-center shadow-2xl text-white">
            <div className="w-12 h-12 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-400 text-2xl">
              ✓
            </div>
            <h3 className="text-xl font-bold text-emerald-400 mb-2">
              {tr.successTitle}
            </h3>
            <p className="text-slate-300 text-sm mb-6">{tr.successMsg}</p>
            <button
              onClick={() => setShowSuccessModal(false)}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-xl transition cursor-pointer"
            >
              {okLabelByLang[lang] || 'OK'}
            </button>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}