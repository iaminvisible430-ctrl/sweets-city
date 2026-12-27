import React, { useState } from 'react';
import {
  CakeSlice,
  Globe,
  Home,
  LayoutDashboard,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { THEME_PALETTES } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

export default function Header({
  activePage,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenSearch,
  theme,
  onCycleTheme,
  onSetTheme,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, toggleLang, t } = useLanguage();

  const navItems = [
    { id: 'home', label: t.nav.home, shortLabel: t.nav.homeShort, icon: Home },
    { id: 'order', label: t.nav.order, shortLabel: t.nav.orderShort, icon: ShoppingBag },
    { id: 'onboarding', label: t.nav.onboarding, shortLabel: t.nav.onboardingShort, icon: User },
    { id: 'admin', label: t.nav.admin, shortLabel: t.nav.adminShort, icon: LayoutDashboard },
  ];

  const handleNavClick = (id) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="sticky top-0 z-40">
        {/* Announcement Bar */}
        <div className="bg-[var(--ink)] text-white text-[11px] sm:text-xs py-2 px-3 text-center tracking-wide leading-snug">
          <span className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
            <Sparkles className="w-3.5 h-3.5 text-caramel shrink-0" />
            <span>
              {t.announcement.prefix}{' '}
              <strong className="text-blushDeep font-semibold">SWEET20</strong>{' '}
              {t.announcement.suffix}
            </span>
          </span>
        </div>

        {/* Main Nav */}
        <div className="bg-[var(--bg-canvas)]/95 backdrop-blur-md border-b border-[var(--bg-tint)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
            {/* Logo */}
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none shrink-0"
            >
              <span className="w-9 h-9 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-roseGlow group-hover:scale-105 transition">
                <CakeSlice className="w-5 h-5" />
              </span>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight">
                {t.brand.first}{' '}
                <span className="italic font-medium text-[var(--primary)]">{t.brand.second}</span>
              </span>
            </button>

            {/* Desktop Center Links */}
            <nav className="hidden md:flex items-center gap-1 bg-white/70 border border-[var(--bg-tint)] rounded-full px-2 py-1 shadow-sm">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                    activePage === item.id
                      ? 'bg-[var(--primary)] text-white shadow-sm'
                      : 'text-[var(--ink)] hover:bg-[var(--bg-tint)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Right Utilities */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={toggleLang}
                title="Switch Language (English / বাংলা)"
                aria-label="Switch Language"
                className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full border border-[var(--bg-tint)] bg-white text-xs font-semibold hover:shadow-sm transition shrink-0"
              >
                <Globe className="w-3.5 h-3.5 text-[var(--primary)]" />
                <span>{lang === 'en' ? 'বাংলা' : 'EN'}</span>
              </button>

              <button
                onClick={onCycleTheme}
                title={`Theme: ${theme} (click to switch)`}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--bg-tint)] bg-white text-xs font-medium hover:shadow-sm transition"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--primary)]" />
                <span className="capitalize">{theme}</span>
              </button>

              <button
                onClick={onOpenSearch}
                aria-label="Search cakes"
                className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center rounded-full hover:bg-[var(--bg-tint)] transition"
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleNavClick('onboarding')}
                aria-label={t.nav.onboarding}
                className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full hover:bg-[var(--bg-tint)] transition"
              >
                <User className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenCart}
                aria-label="Open cart"
                className="relative w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center rounded-full hover:bg-[var(--bg-tint)] transition"
              >
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[var(--primary)] text-white text-[10px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle menu"
                className="md:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-[var(--bg-tint)] transition"
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <button
                onClick={() => handleNavClick('order')}
                className="btn-shimmer hidden lg:inline-flex items-center px-5 py-2 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-semibold shadow-roseGlow transition"
              >
                {t.nav.orderNow}
              </button>
            </div>
          </div>

          {/* Mobile Slide-down Menu */}
          {menuOpen && (
            <div className="md:hidden bg-white border-t border-[var(--bg-tint)] px-4 py-4 space-y-4 shadow-warm">
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`flex items-center gap-2 px-3.5 py-3 rounded-2xl text-sm font-semibold transition ${
                        activePage === item.id
                          ? 'bg-[var(--primary)] text-white shadow-sm'
                          : 'bg-[var(--bg-canvas)] text-[var(--ink)]'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-[var(--bg-tint)]">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8B7872] mb-2">
                  {t.nav.language}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setLang('en')}
                    className={`px-3 py-2 rounded-xl border text-xs font-semibold transition ${
                      lang === 'en'
                        ? 'border-[var(--primary)] bg-[var(--bg-tint)]/50 text-[var(--primary)]'
                        : 'border-[var(--bg-tint)] bg-white'
                    }`}
                  >
                    English (EN)
                  </button>
                  <button
                    onClick={() => setLang('bn')}
                    className={`px-3 py-2 rounded-xl border text-xs font-semibold transition ${
                      lang === 'bn'
                        ? 'border-[var(--primary)] bg-[var(--bg-tint)]/50 text-[var(--primary)]'
                        : 'border-[var(--bg-tint)] bg-white'
                    }`}
                  >
                    বাংলা (BN)
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-[var(--bg-tint)]">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8B7872] mb-2">
                  {t.nav.themePalette}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {THEME_PALETTES.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        if (onSetTheme) onSetTheme(p.id);
                        else onCycleTheme();
                      }}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition ${
                        theme === p.id
                          ? 'border-[var(--primary)] bg-[var(--bg-tint)]/50'
                          : 'border-[var(--bg-tint)] bg-white'
                      }`}
                    >
                      <span className="flex -space-x-1">
                        {p.swatch.slice(0, 3).map((hex, i) => (
                          <span
                            key={i}
                            className="w-3.5 h-3.5 rounded-full border border-white"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                      <span className="capitalize">{p.id}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Sticky Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[var(--bg-tint)] px-2 pt-2 safe-pb shadow-[0_-8px_24px_rgba(42,30,27,0.08)]"
      >
        <div className="grid grid-cols-5 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-semibold transition ${
                  active ? 'text-[var(--primary)]' : 'text-[#7D6B65]'
                }`}
              >
                <Icon className={`w-5 h-5 mb-0.5 ${active ? 'scale-110' : ''} transition`} />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
          <button
            onClick={onOpenCart}
            className="relative flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-semibold text-[#7D6B65]"
          >
            <span className="relative">
              <ShoppingBag className="w-5 h-5 mb-0.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[var(--primary)] text-white text-[9px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </span>
            <span>{t.nav.box}</span>
          </button>
        </div>
      </nav>
    </>
  );
}
