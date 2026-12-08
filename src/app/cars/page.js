'use client';

import { useState, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useBookings } from '@/context/BookingContext';

export default function CarsPage() {
  const { t, lang } = useLanguage();
  const { user } = useAuth();
  const { addBooking } = useBookings();
  const c = t.carsPage;

  const today = useMemo(() => new Date().toISOString().split('T')[0], []);

  // États pour les filtres
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [fuelType, setFuelType] = useState('all');
  const [maxPrice, setMaxPrice] = useState(300);
  const [transmission, setTransmission] = useState('all');

  // États pour les modales Guides & Chauffeurs
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState(null);

  const [showDriverModal, setShowDriverModal] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState(null);

  // États pour la modale de Réservation (Louer Maintenant)
  const [bookingCar, setBookingCar] = useState(null);
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');

  // État pour la modale de succès
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successTitle, setSuccessTitle] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Tarifs journaliers des options (DT / jour)
  const guideDailyRate = 30;
  const driverDailyRate = 40;

  // Liste des voitures
  const carsList = [
    {
      id: 1,
      name: 'Clio 4',
      brand: 'Renault',
      fuel: 'Diesel',
      transmission: 'Manuelle',
      price: 90,
      image: '/images/clio.jpg',
    },
    {
      id: 2,
      name: 'Range Rover Velar',
      brand: 'Land Rover',
      fuel: 'Diesel',
      transmission: 'Automatique',
      price: 180,
      image: '/images/range.jpg',
    },
    {
      id: 3,
      name: 'Toyota Corolla',
      brand: 'Toyota',
      fuel: 'Essence',
      transmission: 'Automatique',
      price: 120,
      image: '/images/crolla.jpg',
    },
    {
      id: 4,
      name: 'Volkswagen Polo',
      brand: 'Volkswagen',
      fuel: 'Essence',
      transmission: 'Manuelle',
      price: 85,
      image: '/images/polo.jpg',
    },
  ];

  // Logique de filtrage
  const filteredCars = carsList.filter((car) => {
    const matchesBrand = selectedBrand === 'all' || car.brand === selectedBrand;
    const matchesFuel = fuelType === 'all' || car.fuel === fuelType;
    const matchesPrice = car.price <= Number(maxPrice);
    const matchesTransmission = transmission === 'all' || car.transmission === transmission;

    return matchesBrand && matchesFuel && matchesPrice && matchesTransmission;
  });

  // Calcul automatique du nombre de jours et du prix total (Voiture + Guide + Chauffeur)
  const calculateTotal = () => {
    if (!bookingCar || !pickupDate || !returnDate) return null;
    const start = new Date(`${pickupDate}T00:00:00`);
    const end = new Date(`${returnDate}T00:00:00`);
    const diffTime = end - start;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays <= 0) return null;

    let dailyTotal = bookingCar.price;
    if (selectedGuide) dailyTotal += guideDailyRate;
    if (selectedDriver) dailyTotal += driverDailyRate;

    return {
      days: diffDays,
      dailyTotal,
      total: diffDays * dailyTotal,
    };
  };

  const rentalSummary = calculateTotal();
  const hasInvalidDateRange =
    Boolean(pickupDate && returnDate) && new Date(`${returnDate}T00:00:00`) <= new Date(`${pickupDate}T00:00:00`);

  const handleSelectGuide = (guideName) => {
    setSelectedGuide(guideName);
    setShowGuideModal(false);
    setSuccessTitle(c.successTitle || 'Sélection réussie !');
    setSuccessMessage(
      (c.guideRequestSent || 'Demande envoyée avec succès au guide : ') + guideName
    );
    setShowSuccessModal(true);
  };

  const handleSelectDriver = (driverName) => {
    setSelectedDriver(driverName);
    setShowDriverModal(false);
    setSuccessTitle(c.successTitle || 'Sélection réussie !');
    setSuccessMessage(
      (c.driverRequestSent || 'Demande envoyée avec succès au chauffeur : ') + driverName
    );
    setShowSuccessModal(true);
  };

  const handleOpenBooking = (car) => {
    setBookingCar(car);
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!bookingCar || !pickupDate || !returnDate || !rentalSummary) return;

    const carName = bookingCar.name;
    const paymentLabel =
      paymentMethod === 'card'
        ? c.cardPayment || 'Carte Bancaire'
        : c.agencyPayment || "Paiement à l'agence";

    const clientInfo = user
      ? ` — ${user.name}${user.email ? ` (${user.email})` : ''}`
      : '';

    const extras = [];
    if (selectedGuide) extras.push(`🗺️ ${selectedGuide}`);
    if (selectedDriver) extras.push(`👨‍✈️ ${selectedDriver}`);
    const extraSummary = [
      `${pickupDate} → ${returnDate}`,
      rentalSummary ? `${rentalSummary.days}j` : null,
      paymentLabel,
      ...extras,
    ]
      .filter(Boolean)
      .join(' • ');

    addBooking({
      type: 'car',
      itemTitle: carName,
      customerName: user?.name || 'Client',
      phone: user?.phone || '-',
      totalPrice: rentalSummary ? rentalSummary.total : bookingCar.price,
      extraInfo: extraSummary,
    });

    setBookingCar(null);
    setSuccessTitle(c.bookingConfirmedTitle || 'Réservation confirmée !');
    setSuccessMessage(
      (c.bookingConfirmedMsg || 'Votre réservation pour ') +
        `${carName} (${pickupDate} → ${returnDate}) - ${paymentLabel}${clientInfo}`
    );
    setShowSuccessModal(true);
    setPickupDate('');
    setReturnDate('');
    setSelectedGuide(null);
    setSelectedDriver(null);
  };

  const formatFuel = (fuel) => {
    if (fuel === 'Diesel') return c.diesel || 'Diesel';
    if (fuel === 'Essence') return c.petrol || 'Essence';
    return fuel;
  };

  const formatTransmission = (trans) => {
    if (trans === 'Automatique') return c.automatic || 'Automatique 🚘';
    if (trans === 'Manuelle') return c.manual || 'Manuelle ⚙️';
    return trans;
  };

  return (
    <main
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen overflow-x-hidden bg-slate-950 text-white selection:bg-emerald-500 selection:text-slate-900"
    >
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 text-center bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-b border-slate-800/80 overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full bg-emerald-500/10 blur-3xl"></div>
        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            {c.title}
          </h1>
          <p className="text-slate-300 text-sm md:text-base">{c.subtitle}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Layout Principal : Sidebar + Grille */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Barre de Filtres */}
          <div className="lg:col-span-1 bg-slate-900/80 border border-slate-800 p-5 sm:p-6 rounded-3xl backdrop-blur-md h-fit shadow-xl">
            <h2 className="text-lg font-bold text-emerald-400 mb-6 flex items-center gap-2">
              {c.filterTitle}
            </h2>

            {/* Marque */}
            <div className="mb-5">
              <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
                {c.brand}
              </label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500 transition"
              >
                <option value="all">{c.allBrands}</option>
                <option value="Renault">Renault</option>
                <option value="Land Rover">Land Rover</option>
                <option value="Toyota">Toyota</option>
                <option value="Volkswagen">Volkswagen</option>
              </select>
            </div>

            {/* Carburant */}
            <div className="mb-5">
              <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
                {c.fuel}
              </label>
              <select
                value={fuelType}
                onChange={(e) => setFuelType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500 transition"
              >
                <option value="all">{c.allFuels}</option>
                <option value="Diesel">{c.diesel || 'Diesel'}</option>
                <option value="Essence">{c.petrol || 'Essence'}</option>
              </select>
            </div>

            {/* Prix Maximum */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold uppercase text-slate-400">
                  {c.maxPrice}
                </label>
                <span className="text-emerald-400 font-bold text-sm">{maxPrice} DT</span>
              </div>
              <input
                type="range"
                min="50"
                max="300"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full accent-emerald-500 cursor-pointer bg-slate-950"
              />
            </div>

            {/* Transmission */}
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-400 mb-3">
                {c.transmission}
              </label>
              <div className="space-y-2 text-sm text-slate-300">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="transmission"
                    checked={transmission === 'all'}
                    onChange={() => setTransmission('all')}
                    className="accent-emerald-500"
                  />
                  {c.allTransmissions}
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="transmission"
                    checked={transmission === 'Automatique'}
                    onChange={() => setTransmission('Automatique')}
                    className="accent-emerald-500"
                  />
                  {c.automatic}
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="transmission"
                    checked={transmission === 'Manuelle'}
                    onChange={() => setTransmission('Manuelle')}
                    className="accent-emerald-500"
                  />
                  {c.manual}
                </label>
              </div>
            </div>
          </div>

          {/* Grille des Voitures */}
          <div className="lg:col-span-3">
            {filteredCars.length === 0 ? (
              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-12 text-center backdrop-blur-md">
                <p className="text-slate-400 text-lg">{c.noCars}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {filteredCars.map((car) => (
                  <div
                    key={car.id}
                    className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden backdrop-blur-md hover:border-emerald-500/40 transition duration-300 flex flex-col h-full shadow-xl"
                  >
                    {/* Image */}
                    <div className="relative h-48 w-full bg-slate-800 overflow-hidden shrink-0">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-full object-cover hover:scale-105 transition duration-500"
                      />
                    </div>

                    {/* Détails */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">{car.name}</h3>
                        <p className="text-xs text-slate-400 mb-3">
                          {c.fuel} : {formatFuel(car.fuel)} • {c.transmission} :{' '}
                          {formatTransmission(car.transmission)}
                        </p>
                        <p className="text-emerald-400 font-extrabold text-lg mb-4">
                          {car.price} {c.perDay}
                        </p>

                        {/* Options */}
                        <div className="space-y-2 border-t border-slate-800 pt-4 mb-6 text-sm">
                          <div
                            onClick={() => setShowGuideModal(true)}
                            className="flex items-center justify-between gap-2 text-slate-300 hover:text-emerald-400 cursor-pointer p-2 rounded-xl hover:bg-slate-800/50 transition"
                          >
                            <span className="flex items-center gap-2 flex-wrap">
                              <span>🗺️</span> {c.withGuide}{' '}
                              {selectedGuide && (
                                <span className="text-xs text-emerald-400 font-medium">
                                  ({selectedGuide})
                                </span>
                              )}
                            </span>
                            <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-lg border border-emerald-500/30 shrink-0">
                              {c.choose}
                            </span>
                          </div>

                          <div
                            onClick={() => setShowDriverModal(true)}
                            className="flex items-center justify-between gap-2 text-slate-300 hover:text-emerald-400 cursor-pointer p-2 rounded-xl hover:bg-slate-800/50 transition"
                          >
                            <span className="flex items-center gap-2 flex-wrap">
                              <span>👨‍✈️</span> {c.withDriver}{' '}
                              {selectedDriver && (
                                <span className="text-xs text-emerald-400 font-medium">
                                  ({selectedDriver})
                                </span>
                              )}
                            </span>
                            <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-lg border border-emerald-500/30 shrink-0">
                              {c.choose}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Bouton Louer Maintenant */}
                      <button
                        type="button"
                        onClick={() => handleOpenBooking(car)}
                        className="w-full mt-auto bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-xl text-center transition shadow-lg shadow-emerald-500/20 cursor-pointer"
                      >
                        {c.rentNow}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 📅 Modale de Réservation */}
      {bookingCar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl p-5 sm:p-8 shadow-2xl text-white">
            <div className="flex justify-between items-center mb-5 sm:mb-6">
              <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                {c.modalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setBookingCar(null)}
                className="text-slate-400 hover:text-white text-xl font-bold px-2 py-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Informations du compte connecté si disponible */}
            {user && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl px-4 py-3 mb-4 text-xs text-slate-200 flex flex-wrap items-center justify-between gap-2">
                <span>
                  👤 <strong className="text-emerald-400">{user.name}</strong>
                  {user.email ? ` • ${user.email}` : ''}
                </span>
                {user.phone && <span className="text-slate-300">📞 {user.phone}</span>}
              </div>
            )}

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 mb-5 space-y-1.5 text-sm">
              <p className="font-semibold text-slate-200">
                🚗 {c.selectedCar}{' '}
                <span className="text-emerald-400 font-bold">{bookingCar.name}</span> (
                {bookingCar.price} {c.perDay})
              </p>
              {selectedGuide && (
                <p className="text-xs text-slate-300 flex justify-between gap-2">
                  <span>
                    🗺️ {c.guideIncluded}{' '}
                    <strong className="text-emerald-400">{selectedGuide}</strong>
                  </span>
                  <span className="text-slate-400 shrink-0">
                    +{guideDailyRate} {c.perDay}
                  </span>
                </p>
              )}
              {selectedDriver && (
                <p className="text-xs text-slate-300 flex justify-between gap-2">
                  <span>
                    👨‍✈️ {c.driverIncluded}{' '}
                    <strong className="text-emerald-400">{selectedDriver}</strong>
                  </span>
                  <span className="text-slate-400 shrink-0">
                    +{driverDailyRate} {c.perDay}
                  </span>
                </p>
              )}
            </div>

            <form onSubmit={handleConfirmBooking} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
                  {c.pickupDate}
                </label>
                <input
                  type="date"
                  required
                  min={today}
                  value={pickupDate}
                  onChange={(e) => {
                    const nextPickup = e.target.value;
                    setPickupDate(nextPickup);
                    if (returnDate && nextPickup && returnDate <= nextPickup) {
                      setReturnDate('');
                    }
                  }}
                  className="w-full min-w-0 bg-slate-950 border border-slate-800 rounded-xl px-3.5 sm:px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500 transition [color-scheme:dark]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
                  {c.returnDate}
                </label>
                <input
                  type="date"
                  required
                  min={pickupDate || today}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full min-w-0 bg-slate-950 border border-slate-800 rounded-xl px-3.5 sm:px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500 transition [color-scheme:dark]"
                />
              </div>

              {hasInvalidDateRange && (
                <p className="text-xs text-amber-400 bg-amber-500/10 border border-amber-500/30 rounded-xl px-3.5 py-2.5">
                  {c.invalidDates ||
                    'La date de retour doit être postérieure à la date de prise en charge.'}
                </p>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-2">
                  {c.paymentMethod}
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full min-w-0 bg-slate-950 border border-slate-800 rounded-xl px-3.5 sm:px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500 transition"
                >
                  <option value="card">💳 {c.cardPayment}</option>
                  <option value="agency">💵 {c.agencyPayment}</option>
                </select>
              </div>

              {rentalSummary && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-3.5 flex flex-wrap justify-between items-center gap-2 text-sm">
                  <span className="text-slate-300">
                    {c.duration}{' '}
                    <strong className="text-white">
                      {rentalSummary.days} {c.days}
                    </strong>
                  </span>
                  <span className="text-emerald-400 font-extrabold text-base">
                    {c.total} {rentalSummary.total} DT
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full mt-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3.5 rounded-xl transition shadow-lg shadow-emerald-500/20 cursor-pointer"
              >
                {c.confirmBooking}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 🗺️ Modale des Guides */}
      {showGuideModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl p-5 sm:p-8 shadow-2xl text-white">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg sm:text-xl font-bold text-emerald-400 flex items-center gap-2">
                {c.guidesModalTitle || 'Nos Guides Professionnels 🗺️'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="text-slate-400 hover:text-white text-xl font-bold px-2 py-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-950 border border-slate-800 p-4 rounded-2xl relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-500"></div>
                <div className="pl-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-white">Ahmed Ben Ali</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      {c.available || 'Disponible'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                    <span className="text-amber-400">⭐</span>{' '}
                    {c.guideAhmedMeta || 'Exp: 6 ans | Langues : Arabe, Français, Anglais'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectGuide('Ahmed Ben Ali')}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs transition cursor-pointer shrink-0 self-end sm:self-center"
                >
                  {c.selectBtn || 'Sélectionner'}
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-950 border border-slate-800 p-4 rounded-2xl relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-rose-500"></div>
                <div className="pl-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-white">Amel Mansour</span>
                    <span className="text-[10px] bg-rose-500/20 text-rose-400 px-2 py-0.5 rounded-full border border-rose-500/30">
                      {c.busyFemale || 'Occupée'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                    <span className="text-amber-400">⭐</span>{' '}
                    {c.guideAmelMeta || 'Exp: 9 ans | Langues : Arabe, Allemand, Italien'}
                  </p>
                </div>
                <button
                  type="button"
                  disabled
                  className="bg-slate-800 text-slate-500 px-4 py-2 rounded-xl text-xs cursor-not-allowed shrink-0 self-end sm:self-center"
                >
                  {c.selectBtn || 'Sélectionner'}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-3 rounded-xl transition text-sm cursor-pointer"
            >
              {c.closeBtn || 'Fermer'}
            </button>
          </div>
        </div>
      )}

      {/* 👨‍✈️ Modale des Chauffeurs */}
      {showDriverModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl p-5 sm:p-8 shadow-2xl text-white">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg sm:text-xl font-bold text-emerald-400 flex items-center gap-2">
                {c.driversModalTitle || 'Nos Chauffeurs Professionnels 👨‍✈️'}
              </h3>
              <button
                type="button"
                onClick={() => setShowDriverModal(false)}
                className="text-slate-400 hover:text-white text-xl font-bold px-2 py-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-950 border border-slate-800 p-4 rounded-2xl relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-500"></div>
                <div className="pl-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-white">Sami Ben Omar</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      {c.available || 'Disponible'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                    <span className="text-amber-400">⭐</span>{' '}
                    {c.driverSamiMeta || 'Exp: 5 ans | Permis : Catégorie B'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectDriver('Sami Ben Omar')}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs transition cursor-pointer shrink-0 self-end sm:self-center"
                >
                  {c.selectBtn || 'Sélectionner'}
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-950 border border-slate-800 p-4 rounded-2xl relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-rose-500"></div>
                <div className="pl-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-white">Mourad Trabelsi</span>
                    <span className="text-[10px] bg-rose-500/20 text-rose-400 px-2 py-0.5 rounded-full border border-rose-500/30">
                      {c.busyMale || 'Occupé'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                    <span className="text-amber-400">⭐</span>{' '}
                    {c.driverMouradMeta || 'Exp: 8 ans | Permis : Catégorie D'}
                  </p>
                </div>
                <button
                  type="button"
                  disabled
                  className="bg-slate-800 text-slate-500 px-4 py-2 rounded-xl text-xs cursor-not-allowed shrink-0 self-end sm:self-center"
                >
                  {c.selectBtn || 'Sélectionner'}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowDriverModal(false)}
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-3 rounded-xl transition text-sm cursor-pointer"
            >
              {c.closeBtn || 'Fermer'}
            </button>
          </div>
        </div>
      )}

      {/* ✅ Modale de Succès */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-6 text-center shadow-2xl text-white">
            <div className="w-12 h-12 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-400 text-2xl">
              ✓
            </div>
            <h3 className="text-xl font-bold text-emerald-400 mb-2">{successTitle}</h3>
            <p className="text-slate-300 text-sm mb-6">{successMessage}</p>
            <button
              type="button"
              onClick={() => setShowSuccessModal(false)}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-xl transition cursor-pointer"
            >
              {c.okBtn || 'OK'}
            </button>
          </div>
        </div>
      )}
      <Footer />
    </main>
  );
}