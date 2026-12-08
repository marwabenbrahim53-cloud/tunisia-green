'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useBookings } from '@/context/BookingContext';

export default function ToursPage() {
  const { t, lang } = useLanguage();
  const { user } = useAuth();
  const { addBooking } = useBookings();
  const tr = t.toursPage;

  // États pour la recherche et le filtrage
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedDuration, setSelectedDuration] = useState('all');

  // États pour la modale de réservation d'une excursion
  const [bookingTour, setBookingTour] = useState(null);
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [peopleCount, setPeopleCount] = useState(1);
  const [transportOption, setTransportOption] = useState('none');

  // État pour la modale de succès
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Traduction du contenu des cartes selon la langue active
  const tourDetailsByLang = {
    fr: {
      1: {
        title: 'Voyage à Ong Jmal au Sahara',
        tag: 'Expérience Sahara',
        route: 'Tunis -> Matmata -> Tozeur',
        description:
          'Explorez les décors emblématiques de Star Wars, montez à chameau à travers les dunes dorées et admirez un coucher de soleil inoubliable au cœur du désert.',
        features: ['🚗 Transport 4x4', '🏨 Hôtel 4*', '🗺️ Guide Certifié'],
      },
      2: {
        title: 'Excursion à Sidi Bou Saïd & Carthage',
        tag: 'Journée Culturelle',
        route: 'Circuit Tunis',
        description:
          'Promenez-vous dans les magnifiques ruelles bleues et blanches, savourez un thé à la menthe traditionnel et découvrez les majestueuses ruines romaines de Carthage.',
        features: ['🚌 Voiture Classique', '🍽️ Déjeuner Inclus', '🗺️ Guide'],
      },
      3: {
        title: 'Excursion à l’Oasis de Chebika',
        tag: 'Aventure Nature',
        route: 'Canyons de Tozeur',
        description:
          'Découvrez le "Château du Soleil", une superbe oasis de montagne cachée entre des rochers escarpés avec des cascades d’eau naturelle.',
        features: ['🚙 Véhicule 4x4', '🥤 Rafraîchissements', '🗺️ Guide Local'],
      },
      noCarsFound: 'Aucune excursion ne correspond à vos critères de recherche 🏜️❌',
      successTitle: 'Réservation Réussie !',
      okBtn: 'OK',
      carClio: 'Clio 4 (+90 DT/Jour)',
      carRange: 'Range Rover Velar (+180 DT/Jour)',
      successMsg: (name, title, count, phone) =>
        `Merci ${name} ! Votre réservation pour l'excursion "${title}" (${count} personne(s)) a été confirmée avec succès. Nous vous contacterons au ${phone}. 🐪`,
    },
    en: {
      1: {
        title: 'Trip to Ong Jmal Sahara',
        tag: 'Sahara Experience',
        route: 'Tunis -> Matmata -> Tozeur',
        description:
          'Explore iconic Star Wars filming locations, ride camels across golden dunes, and enjoy an unforgettable sunset in the heart of the desert.',
        features: ['🚗 4x4 Transport', '🏨 4* Hotel', '🗺️ Certified Guide'],
      },
      2: {
        title: 'Day Trip to Sidi Bou Said & Carthage',
        tag: 'Cultural Day',
        route: 'Tunis Tour',
        description:
          'Stroll through charming blue-and-white alleys, sip traditional mint tea, and discover the historic Roman ruins of Carthage.',
        features: ['🚌 Classic Car', '🍽️ Lunch Included', '🗺️ Guide'],
      },
      3: {
        title: 'Trip to Oasis Chebika',
        tag: 'Nature Adventure',
        route: 'Tozeur Canyons',
        description:
          'Discover the "Castle of the Sun", a stunning mountain oasis tucked between rugged cliffs with natural water springs.',
        features: ['🚙 4x4 Vehicle', '🥤 Refreshments', '🗺️ Local Guide'],
      },
      noCarsFound: 'No tours match your search criteria 🏜️❌',
      successTitle: 'Booking Confirmed!',
      okBtn: 'OK',
      carClio: 'Clio 4 (+90 DT/Day)',
      carRange: 'Range Rover Velar (+180 DT/Day)',
      successMsg: (name, title, count, phone) =>
        `Thank you ${name}! Your booking for "${title}" (${count} guest(s)) has been confirmed. We will contact you at ${phone}. 🐪`,
    },
    ar: {
      1: {
        title: 'رحلة إلى عنق الجمل بالصحراء',
        tag: 'تجربة الصحراء',
        route: 'تونس -> مطماطة -> توزر',
        description:
          'استكشف مواقع تصوير ستار وورز الشهيرة، واركب الجمال عبر الكثبان الذهبية، واستمتع بغروب شمس لا يُنسى في قلب الصحراء.',
        features: ['🚗 نقل رباعي الدفع 4x4', '🏨 فندق 4 نجوم', '🗺️ مرشد معتمد'],
      },
      2: {
        title: 'رحلة يوم إلى سيدي بوسعيد وقرطاج',
        tag: 'يوم ثقافي',
        route: 'جولة تونس العاصمة',
        description:
          'تجوّل في الأزقة الزرقاء والبيضاء الساحرة، وتذوّق شاي النعناع التقليدي، واكتشف آثار قرطاج الرومانية العريقة.',
        features: ['🚌 سيارة مريحة', '🍽️ غداء مشمول', '🗺️ مرشد سياحي'],
      },
      3: {
        title: 'رحلة إلى واحة شبيكة',
        tag: 'مغامرة طبيعية',
        route: 'أودية توزر',
        description:
          'اكتشف «قصر الشمس»، واحة جبلية خلابة بين الصخور الشاهقة وينابيع المياه الطبيعية.',
        features: ['🚙 سيارة 4x4', '🥤 مرطبات', '🗺️ مرشد محلي'],
      },
      noCarsFound: 'لا توجد رحلات مطابقة لمعايير البحث 🏜️❌',
      successTitle: 'تم الحجز بنجاح!',
      okBtn: 'حسناً',
      carClio: 'Clio 4 (+90 د.ت / اليوم)',
      carRange: 'Range Rover Velar (+180 د.ت / اليوم)',
      successMsg: (name, title, count, phone) =>
        `شكراً ${name}! تم تأكيد حجزك لرحلة "${title}" (${count} شخص) بنجاح. سنتواصل معك على الرقم ${phone}. 🐪`,
    },
    de: {
      1: {
        title: 'Reise nach Ong Jmal in die Sahara',
        tag: 'Wüstenerlebnis',
        route: 'Tunis -> Matmata -> Tozeur',
        description:
          'Entdecken Sie berühmte Star-Wars-Drehorte, reiten Sie auf Kamelen über goldene Dünen und erleben Sie einen unvergesslichen Sonnenuntergang in der Wüste.',
        features: ['🚗 4x4-Transfer', '🏨 4*-Hotel', '🗺️ Zertifizierter Guide'],
      },
      2: {
        title: 'Tagesausflug nach Sidi Bou Saïd & Karthago',
        tag: 'Kulturtag',
        route: 'Tunis-Tour',
        description:
          'Schlendern Sie durch blau-weiße Gassen, genießen Sie traditionellen Minztee und entdecken Sie die römischen Ruinen von Karthago.',
        features: ['🚌 Komfortfahrzeug', '🍽️ Mittagessen inkl.', '🗺️ Reiseleiter'],
      },
      3: {
        title: 'Ausflug zur Oase Chebika',
        tag: 'Naturabenteuer',
        route: 'Tozeur-Schluchten',
        description:
          'Entdecken Sie das „Schloss der Sonne“, eine beeindruckende Bergoase zwischen steilen Felsen und natürlichen Quellen.',
        features: ['🚙 4x4-Fahrzeug', '🥤 Erfrischungen', '🗺️ Lokaler Guide'],
      },
      noCarsFound: 'Keine Ausflüge entsprechen Ihren Suchkriterien 🏜️❌',
      successTitle: 'Buchung Erfolgreich!',
      okBtn: 'OK',
      carClio: 'Clio 4 (+90 DT/Tag)',
      carRange: 'Range Rover Velar (+180 DT/Tag)',
      successMsg: (name, title, count, phone) =>
        `Vielen Dank, ${name}! Ihre Buchung für "${title}" (${count} Person(en)) wurde bestätigt. Wir kontaktieren Sie unter ${phone}. 🐪`,
    },
    it: {
      1: {
        title: 'Viaggio a Ong Jmal nel Sahara',
        tag: 'Esperienza Sahara',
        route: 'Tunisi -> Matmata -> Tozeur',
        description:
          'Esplora le celebri location di Star Wars, fai una passeggiata in cammello tra le dune dorate e ammira un tramonto indimenticabile nel deserto.',
        features: ['🚗 Trasferimento 4x4', '🏨 Hotel 4*', '🗺️ Guida Certificata'],
      },
      2: {
        title: 'Escursione a Sidi Bou Saïd & Cartagine',
        tag: 'Giornata Culturale',
        route: 'Tour di Tunisi',
        description:
          'Passeggia tra i vicoli bianchi e blu, gusta un tè alla menta tradizionale e scopri le rovine romane di Cartagine.',
        features: ['🚌 Auto Confortevole', '🍽️ Pranzo Incluso', '🗺️ Guida'],
      },
      3: {
        title: 'Escursione all’Oasi di Chebika',
        tag: 'Avventura nella Natura',
        route: 'Canyon di Tozeur',
        description:
          'Scopri il "Castello del Sole", una splendida oasi di montagna tra pareti rocciose e sorgenti naturali.',
        features: ['🚙 Veicolo 4x4', '🥤 Rinfreschi', '🗺️ Guida Locale'],
      },
      noCarsFound: 'Nessuna escursione corrisponde ai tuoi criteri di ricerca 🏜️❌',
      successTitle: 'Prenotazione Riuscita!',
      okBtn: 'OK',
      carClio: 'Clio 4 (+90 DT/Giorno)',
      carRange: 'Range Rover Velar (+180 DT/Giorno)',
      successMsg: (name, title, count, phone) =>
        `Grazie ${name}! La tua prenotazione per "${title}" (${count} persona/e) è stata confermata. Ti contatteremo al numero ${phone}. 🐪`,
    },
  };

  const loc = tourDetailsByLang[lang] || tourDetailsByLang.fr;

  // Liste des excursions (conservation des clés region/duration pour le filtrage)
  const toursList = [
    {
      id: 1,
      title: loc[1].title,
      tag: loc[1].tag,
      region: 'Sud Tunisien',
      duration: '3 Days Pack',
      route: loc[1].route,
      description: loc[1].description,
      features: loc[1].features,
      price: 180,
      image: '/images/ongJmal.jpg',
    },
    {
      id: 2,
      title: loc[2].title,
      tag: loc[2].tag,
      region: 'Sahel & Plages',
      duration: '1 Day Trip',
      route: loc[2].route,
      description: loc[2].description,
      features: loc[2].features,
      price: 80,
      image: '/images/sidibous3id.jpg',
    },
    {
      id: 3,
      title: loc[3].title,
      tag: loc[3].tag,
      region: 'Sud Tunisien',
      duration: '1 Day Trip',
      route: loc[3].route,
      description: loc[3].description,
      features: loc[3].features,
      price: 110,
      image: '/images/chebika.jpg',
    },
  ];

  // Logique de filtrage
  const filteredTours = toursList.filter((tour) => {
    const matchesRegion = selectedRegion === 'all' || tour.region === selectedRegion;
    const matchesDuration = selectedDuration === 'all' || tour.duration === selectedDuration;
    return matchesRegion && matchesDuration;
  });

  // Ouverture de la modale avec pré-remplissage si l'utilisateur est connecté
  const handleOpenBooking = (tour) => {
    if (user) {
      if (!fullName && user.name) setFullName(user.name);
      if (!phoneNumber && user.phone) setPhoneNumber(user.phone);
    }
    setBookingTour(tour);
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    const tourTitle = bookingTour.title;
    const totalAmount = bookingTour.price * peopleCount;
    const transportLabel =
      transportOption === 'clio'
        ? loc.carClio
        : transportOption === 'range'
        ? loc.carRange
        : null;

    addBooking({
      type: 'tour',
      itemTitle: tourTitle,
      customerName: fullName,
      phone: phoneNumber,
      peopleCount,
      totalPrice: totalAmount,
      extraInfo: transportLabel ? `🚗 ${transportLabel}` : null,
    });

    setBookingTour(null);
    setSuccessMessage(loc.successMsg(fullName, tourTitle, peopleCount, phoneNumber));
    setShowSuccessModal(true);
    setFullName('');
    setPhoneNumber('');
    setPeopleCount(1);
    setTransportOption('none');
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-emerald-500 selection:text-slate-900">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 px-6 text-center bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-b border-slate-800/80 overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full bg-emerald-500/10 blur-3xl"></div>
        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            {tr.heroTitle}
          </h1>
          <p className="text-slate-300 text-sm md:text-base">{tr.heroSubtitle}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Barre de Filtres des Excursions */}
        <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl backdrop-blur-md mb-12 shadow-xl grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
              {tr.region}
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500 transition"
            >
              <option value="all">{tr.allRegions}</option>
              <option value="Sud Tunisien">{tr.south}</option>
              <option value="Sahel & Plages">{tr.sahel}</option>
              <option value="Nord & Histoire">{tr.north}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
              {tr.duration}
            </label>
            <select
              value={selectedDuration}
              onChange={(e) => setSelectedDuration(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500 transition"
            >
              <option value="all">{tr.allDurations}</option>
              <option value="1 Day Trip">{tr.oneDay}</option>
              <option value="3 Days Pack">{tr.threeDays}</option>
              <option value="Full Week">{tr.fullWeek}</option>
            </select>
          </div>

          <div className="flex items-end h-full pt-2 md:pt-6">
            <button
              onClick={() => {
                setSelectedRegion('all');
                setSelectedDuration('all');
              }}
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-3 rounded-xl transition text-sm cursor-pointer"
            >
              {tr.resetFilters}
            </button>
          </div>
        </div>

        {/* Section Titre des Excursions */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
            {tr.sectionTitle}
          </h2>
          <p className="text-slate-400 text-sm">{tr.sectionSubtitle}</p>
        </div>

        {/* Grille des Excursions avec effet de mouvement (Hover) */}
        {filteredTours.length === 0 ? (
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-12 text-center backdrop-blur-md">
            <p className="text-slate-400 text-lg">{loc.noCarsFound}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredTours.map((tour) => (
              <div
                key={tour.id}
                className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden backdrop-blur-md hover:border-emerald-500/40 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 transition duration-300 flex flex-col shadow-xl cursor-pointer"
              >
                {/* Image & Tag */}
                <div className="relative h-48 w-full bg-slate-800 overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                  <span
                    className={`absolute top-4 ${
                      lang === 'ar' ? 'right-4' : 'left-4'
                    } bg-emerald-500 text-slate-950 font-bold text-xs px-3 py-1 rounded-full shadow-lg`}
                  >
                    {tour.tag}
                  </span>
                </div>

                {/* Détails de la carte */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{tour.title}</h3>
                    <p className="text-xs text-emerald-400 font-semibold mb-3">
                      📍 {tour.route}
                    </p>
                    <p className="text-slate-300 text-xs leading-relaxed mb-4">
                      {tour.description}
                    </p>

                    {/* Caractéristiques */}
                    <div className="space-y-1.5 border-t border-slate-800 pt-4 mb-6 text-xs text-slate-300">
                      {tour.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Prix et Bouton de Réservation */}
                  <div className="border-t border-slate-800 pt-4 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase text-slate-400 block">
                        {tr.from}
                      </span>
                      <span className="text-emerald-400 font-extrabold text-lg">
                        {tour.price} DT
                      </span>
                    </div>
                    <button
                      onClick={() => handleOpenBooking(tour)}
                      className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl transition shadow-lg shadow-emerald-500/20 text-sm cursor-pointer"
                    >
                      {tr.bookTrip}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 🏜️ Modale de Réservation (Compacte & Stylée) */}
      {bookingTour && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-5 md:p-6 shadow-2xl text-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                {tr.modalTitle}
              </h3>
              <button
                onClick={() => setBookingTour(null)}
                className="text-slate-400 hover:text-white text-lg font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 mb-3.5 text-xs">
              <p className="text-slate-400">
                {tr.selectedTour}{' '}
                <span className="text-emerald-400 font-bold">{bookingTour.title}</span>
              </p>
            </div>

            <form onSubmit={handleConfirmBooking} className="space-y-3">
              {/* Full Name */}
              <div>
                <label className="block text-[11px] font-semibold uppercase text-slate-400 mb-1.5">
                  {tr.fullName}
                </label>
                <input
                  type="text"
                  required
                  placeholder={tr.namePlaceholder}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs focus:outline-none focus:border-emerald-500 transition placeholder:text-slate-600"
                />
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-[11px] font-semibold uppercase text-slate-400 mb-1.5">
                  {tr.phone}
                </label>
                <input
                  type="tel"
                  required
                  placeholder={tr.phonePlaceholder}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs focus:outline-none focus:border-emerald-500 transition placeholder:text-slate-600"
                />
              </div>

              {/* Number of People */}
              <div>
                <label className="block text-[11px] font-semibold uppercase text-slate-400 mb-1.5">
                  {tr.peopleCount}
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  required
                  value={peopleCount}
                  onChange={(e) => setPeopleCount(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs focus:outline-none focus:border-emerald-500 transition"
                />
              </div>

              {/* Private rental car option */}
              <div>
                <label className="block text-[11px] font-semibold uppercase text-slate-400 mb-1.5">
                  {tr.privateCar}
                </label>
                <select
                  value={transportOption}
                  onChange={(e) => setTransportOption(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs focus:outline-none focus:border-emerald-500 transition"
                >
                  <option value="none">{tr.noTransport}</option>
                  <option value="clio">{loc.carClio}</option>
                  <option value="range">{loc.carRange}</option>
                </select>
              </div>

              {/* Total Price estimation */}
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3 flex justify-between items-center text-xs">
                <span className="text-slate-300">
                  {tr.people} <strong className="text-white">{peopleCount}</strong>
                </span>
                <span className="text-emerald-400 font-extrabold text-sm">
                  {t.carsPage.total} {bookingTour.price * peopleCount} DT
                </span>
              </div>

              <button
                type="submit"
                className="w-full mt-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-xl transition shadow-lg shadow-emerald-500/20 text-xs cursor-pointer"
              >
                {tr.confirmReservation}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ✅ Modale de Succès */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-3xl p-5 text-center shadow-2xl text-white">
            <div className="w-10 h-10 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto mb-3 text-emerald-400 text-xl">
              ✓
            </div>
            <h3 className="text-lg font-bold text-emerald-400 mb-1.5">
              {loc.successTitle}
            </h3>
            <p className="text-slate-300 text-xs mb-4">{successMessage}</p>
            <button
              onClick={() => setShowSuccessModal(false)}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-2.5 rounded-xl transition text-xs cursor-pointer"
            >
              {loc.okBtn}
            </button>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}