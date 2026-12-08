'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const { lang } = useLanguage();
  const { loginUser } = useAuth();
  const router = useRouter();

  // Basculer entre la connexion (login) et l'inscription (register)
  const [mode, setMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);

  // Champs du formulaire
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  // Modale de confirmation
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const authTranslations = {
    fr: {
      loginTab: 'Connexion',
      registerTab: 'Inscription',
      loginTitle: 'Bon retour sur ',
      registerTitle: 'Rejoignez ',
      brand: 'Tunisia Green',
      loginSubtitle: 'Connectez-vous pour gérer vos réservations de voitures et d’excursions.',
      registerSubtitle: 'Créez votre compte gratuitement pour réserver vos voyages en quelques clics.',
      fullName: 'Nom & Prénom',
      namePlaceholder: 'Ex: Marwa Ben Ali',
      email: 'Adresse E-mail',
      phone: 'Numéro de Téléphone',
      password: 'Mot de passe',
      forgotPassword: 'Mot de passe oublié ?',
      loginBtn: 'Se connecter 🚀',
      registerBtn: 'Créer mon compte ✨',
      noAccount: 'Vous n’avez pas encore de compte ?',
      hasAccount: 'Vous avez déjà un compte ?',
      switchToRegister: 'Inscrivez-vous',
      switchToLogin: 'Connectez-vous',
      backHome: 'Retour à l’accueil',
      successLoginTitle: 'Connexion Réussie !',
      successLoginMsg: 'Bienvenue sur Tunisia Green ! Vous êtes maintenant connecté(e).',
      successRegisterTitle: 'Compte Créé !',
      successRegisterMsg: 'Félicitations ! Votre compte Tunisia Green a été créé avec succès.',
      okBtn: 'Continuer',
    },
    en: {
      loginTab: 'Sign In',
      registerTab: 'Sign Up',
      loginTitle: 'Welcome back to ',
      registerTitle: 'Join ',
      brand: 'Tunisia Green',
      loginSubtitle: 'Sign in to manage your car rentals and tour bookings.',
      registerSubtitle: 'Create your free account to book your Tunisian adventures in seconds.',
      fullName: 'Full Name',
      namePlaceholder: 'e.g. Marwa Ben Ali',
      email: 'Email Address',
      phone: 'Phone Number',
      password: 'Password',
      forgotPassword: 'Forgot password?',
      loginBtn: 'Sign In 🚀',
      registerBtn: 'Create Account ✨',
      noAccount: 'Don’t have an account yet?',
      hasAccount: 'Already have an account?',
      switchToRegister: 'Sign Up',
      switchToLogin: 'Sign In',
      backHome: 'Back to Home',
      successLoginTitle: 'Welcome Back!',
      successLoginMsg: 'You have successfully signed in to Tunisia Green.',
      successRegisterTitle: 'Account Created!',
      successRegisterMsg: 'Congratulations! Your Tunisia Green account is ready.',
      okBtn: 'Continue',
    },
    ar: {
      loginTab: 'تسجيل الدخول',
      registerTab: 'إنشاء حساب',
      loginTitle: 'مرحباً بعودتك إلى ',
      registerTitle: 'انضم إلى ',
      brand: 'Tunisia Green',
      loginSubtitle: 'سجّل دخولك لإدارة حجوزات السيارات والرحلات السياحية بسهولة.',
      registerSubtitle: 'أنشئ حسابك مجاناً واحجز رحلتك القادمة في تونس خلال ثوانٍ.',
      fullName: 'الاسم الكامل',
      namePlaceholder: 'مثال: مروة بن علي',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      password: 'كلمة المرور',
      forgotPassword: 'نسيت كلمة المرور؟',
      loginBtn: 'تسجيل الدخول 🚀',
      registerBtn: 'إنشاء الحساب ✨',
      noAccount: 'ليس لديك حساب بعد؟',
      hasAccount: 'لديك حساب بالفعل؟',
      switchToRegister: 'أنشئ حساباً',
      switchToLogin: 'سجّل الدخول',
      backHome: 'العودة إلى الرئيسية',
      successLoginTitle: 'تم تسجيل الدخول بنجاح!',
      successLoginMsg: 'أهلاً بك في Tunisia Green! تم تسجيل دخولك بنجاح.',
      successRegisterTitle: 'تم إنشاء الحساب!',
      successRegisterMsg: 'تهانينا! تم إنشاء حسابك في Tunisia Green بنجاح.',
      okBtn: 'متابعة',
    },
    de: {
      loginTab: 'Anmelden',
      registerTab: 'Registrieren',
      loginTitle: 'Willkommen zurück bei ',
      registerTitle: 'Werde Teil von ',
      brand: 'Tunisia Green',
      loginSubtitle: 'Melden Sie sich an, um Ihre Mietwagen- und Ausflugsbuchungen zu verwalten.',
      registerSubtitle: 'Erstellen Sie Ihr kostenloses Konto und buchen Sie Ihre Reise in wenigen Klicks.',
      fullName: 'Vollständiger Name',
      namePlaceholder: 'z. B. Marwa Ben Ali',
      email: 'E-Mail-Adresse',
      phone: 'Telefonnummer',
      password: 'Passwort',
      forgotPassword: 'Passwort vergessen?',
      loginBtn: 'Anmelden 🚀',
      registerBtn: 'Konto erstellen ✨',
      noAccount: 'Noch kein Konto?',
      hasAccount: 'Bereits ein Konto vorhanden?',
      switchToRegister: 'Jetzt registrieren',
      switchToLogin: 'Anmelden',
      backHome: 'Zurück zur Startseite',
      successLoginTitle: 'Erfolgreich angemeldet!',
      successLoginMsg: 'Willkommen bei Tunisia Green! Sie sind jetzt angemeldet.',
      successRegisterTitle: 'Konto erstellt!',
      successRegisterMsg: 'Herzlichen Glückwunsch! Ihr Tunisia Green-Konto wurde erstellt.',
      okBtn: 'Weiter',
    },
    it: {
      loginTab: 'Accedi',
      registerTab: 'Registrati',
      loginTitle: 'Bentornato su ',
      registerTitle: 'Unisciti a ',
      brand: 'Tunisia Green',
      loginSubtitle: 'Accedi per gestire le tue prenotazioni di auto ed escursioni.',
      registerSubtitle: 'Crea il tuo account gratuito per prenotare i tuoi viaggi in pochi clic.',
      fullName: 'Nome e Cognome',
      namePlaceholder: 'Es: Marwa Ben Ali',
      email: 'Indirizzo E-mail',
      phone: 'Numero di Telefono',
      password: 'Password',
      forgotPassword: 'Password dimenticata?',
      loginBtn: 'Accedi 🚀',
      registerBtn: 'Crea Account ✨',
      noAccount: 'Non hai ancora un account?',
      hasAccount: 'Hai già un account?',
      switchToRegister: 'Registrati',
      switchToLogin: 'Accedi',
      backHome: 'Torna alla Home',
      successLoginTitle: 'Accesso Riuscito!',
      successLoginMsg: 'Benvenuto su Tunisia Green! Hai effettuato l’accesso.',
      successRegisterTitle: 'Account Creato!',
      successRegisterMsg: 'Congratulazioni! Il tuo account Tunisia Green è stato creato.',
      okBtn: 'Continua',
    },
  };

  const tr = authTranslations[lang] || authTranslations.fr;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;

    const cleanName =
      mode === 'register' && fullName.trim()
        ? fullName.trim()
        : email.split('@')[0];

    loginUser({
      name: cleanName,
      email: email.trim(),
      phone: phone.trim(),
    });

    setShowSuccessModal(true);
    setFullName('');
    setEmail('');
    setPhone('');
    setPassword('');
  };

  const handleModalContinue = () => {
    setShowSuccessModal(false);
    router.push('/');
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-emerald-500 selection:text-slate-900 flex flex-col justify-between">
      <Navbar />

      <section className="flex-1 flex items-center justify-center px-4 py-14">
        <div className="w-full max-w-md bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
          {/* Onglets de basculement entre Connexion et Inscription */}
          <div className="grid grid-cols-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 mb-6">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                mode === 'login'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tr.loginTab}
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                mode === 'register'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tr.registerTab}
            </button>
          </div>

          {/* Titre et sous-titre */}
          <div className="text-center mb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              {mode === 'login' ? tr.loginTitle : tr.registerTitle}
              <span className="text-emerald-400">{tr.brand}</span>
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              {mode === 'login' ? tr.loginSubtitle : tr.registerSubtitle}
            </p>
          </div>

          {/* Formulaire d'authentification */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">
                  {tr.fullName}
                </label>
                <input
                  type="text"
                  required
                  placeholder={tr.namePlaceholder}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 transition"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">
                {tr.email}
              </label>
              <input
                type="email"
                required
                dir="ltr"
                placeholder="exemple@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 transition"
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1.5">
                  {tr.phone}
                </label>
                <input
                  type="tel"
                  required
                  dir="ltr"
                  placeholder="+216 99 000 000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 transition"
                />
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold uppercase text-slate-400">
                  {tr.password}
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setMode('register')}
                    className="text-xs text-emerald-400 hover:text-emerald-300 transition cursor-pointer"
                  >
                    {tr.forgotPassword}
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  dir="ltr"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-white text-xs cursor-pointer"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3.5 rounded-xl transition shadow-lg shadow-emerald-500/20 text-sm cursor-pointer"
            >
              {mode === 'login' ? tr.loginBtn : tr.registerBtn}
            </button>
          </form>

          {/* Lien de basculement en bas du formulaire */}
          <div className="mt-6 pt-5 border-t border-slate-800 text-center text-xs text-slate-400 space-y-3">
            <p>
              {mode === 'login' ? tr.noAccount : tr.hasAccount}{' '}
              <button
                type="button"
                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                className="text-emerald-400 hover:text-emerald-300 font-bold underline underline-offset-4 cursor-pointer"
              >
                {mode === 'login' ? tr.switchToRegister : tr.switchToLogin}
              </button>
            </p>
            <div>
              <Link
                href="/"
                className="text-slate-400 hover:text-emerald-400 transition inline-flex items-center gap-1"
              >
                <span>←</span> {tr.backHome}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modale de succès */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-3xl p-6 text-center shadow-2xl text-white">
            <div className="w-12 h-12 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-400 text-2xl">
              ✓
            </div>
            <h3 className="text-xl font-bold text-emerald-400 mb-2">
              {mode === 'login' ? tr.successLoginTitle : tr.successRegisterTitle}
            </h3>
            <p className="text-slate-300 text-sm mb-6">
              {mode === 'login' ? tr.successLoginMsg : tr.successRegisterMsg}
            </p>
            <button
              type="button"
              onClick={handleModalContinue}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-xl transition cursor-pointer"
            >
              {tr.okBtn}
            </button>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}