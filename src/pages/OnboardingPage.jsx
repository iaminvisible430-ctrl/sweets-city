import React, { useState } from 'react';
import { ArrowRight, Check, Palette, Sparkles, Store, User } from 'lucide-react';
import { THEME_PALETTES } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

export default function OnboardingPage({ theme, onSetTheme, onNavigate }) {
  const { t, fmt } = useLanguage();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState('owner');
  const [storeName, setStoreName] = useState('Sweets City Atelier');
  const [city, setCity] = useState('Dhaka');
  const [prefs, setPrefs] = useState(['Same-Day Delivery', 'Custom Cake Builder']);

  const togglePref = (item) => {
    setPrefs((prev) =>
      prev.includes(item) ? prev.filter((p) => p !== item) : [...prev, item]
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[var(--bg-tint)] text-[var(--primary)] text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" /> {t.onboarding.badge}
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold">
          {t.onboarding.welcome}{' '}
          <span className="italic font-medium text-[var(--primary)]">
            {t.brand.first} {t.brand.second}
          </span>
        </h1>
        <p className="text-sm text-[#6C5A55] mt-2">
          {t.onboarding.subtitle}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center justify-center gap-3 mb-10">
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex items-center gap-2">
            <span
              className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center transition ${
                step >= n ? 'bg-[var(--primary)] text-white shadow-roseGlow' : 'bg-[var(--bg-tint)] text-[#7D6B65]'
              }`}
            >
              {step > n ? <Check className="w-4 h-4" /> : n}
            </span>
            {n < 3 && <span className={`w-12 h-1 rounded-full ${step > n ? 'bg-[var(--primary)]' : 'bg-[var(--bg-tint)]'}`} />}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2rem] p-6 sm:p-10 shadow-warmLg border border-[var(--bg-tint)] space-y-8">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold">{t.onboarding.step1}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  id: 'owner',
                  icon: Store,
                  title: t.onboarding.ownerTitle,
                  desc: t.onboarding.ownerDesc,
                },
                {
                  id: 'customer',
                  icon: User,
                  title: t.onboarding.customerTitle,
                  desc: t.onboarding.customerDesc,
                },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setRole(item.id)}
                  className={`p-6 rounded-2xl border text-left transition ${
                    role === item.id
                      ? 'border-[var(--primary)] bg-[var(--bg-tint)]/55 ring-2 ring-[var(--primary)]/25'
                      : 'border-[var(--bg-tint)] hover:bg-[var(--bg-canvas)]'
                  }`}
                >
                  <item.icon className="w-6 h-6 text-[var(--primary)] mb-3" />
                  <h3 className="font-serif text-xl font-bold mb-1">{item.title}</h3>
                  <p className="text-xs text-[#6C5A55]">{item.desc}</p>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <input
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                placeholder={role === 'owner' ? t.onboarding.bakeryPlaceholder : t.onboarding.namePlaceholder}
                className="rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-4 py-3 text-sm"
              />
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={t.onboarding.cityPlaceholder}
                className="rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-4 py-3 text-sm"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold flex items-center gap-2">
              <Palette className="w-5 h-5 text-[var(--primary)]" /> {t.onboarding.step2}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {THEME_PALETTES.map((p) => (
                <button
                  key={p.id}
                  onClick={() => onSetTheme(p.id)}
                  className={`p-5 rounded-2xl border text-left transition ${
                    theme === p.id
                      ? 'border-[var(--primary)] bg-[var(--bg-tint)]/40 ring-2 ring-[var(--primary)]/30'
                      : 'border-[var(--bg-tint)] hover:bg-[var(--bg-canvas)]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-3">
                    {p.swatch.map((hex, i) => (
                      <span
                        key={i}
                        className="w-6 h-6 rounded-full border border-black/10"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                  <h4 className="font-semibold text-sm">{p.name}</h4>
                  <p className="text-xs text-[#6C5A55] mt-1">{p.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold">{t.onboarding.step3}</h2>
            <div className="flex flex-wrap gap-3">
              {[
                'Same-Day Delivery',
                'Custom Cake Builder',
                'Promo & Combo Engine',
                'WhatsApp Order Alerts',
                'Loyalty Macaron Club',
                'Live Admin Analytics',
              ].map((item) => {
                const active = prefs.includes(item);
                return (
                  <button
                    key={item}
                    onClick={() => togglePref(item)}
                    className={`px-4 py-2.5 rounded-full text-xs font-semibold border transition flex items-center gap-1.5 ${
                      active
                        ? 'bg-[var(--primary)] text-white border-[var(--primary)] shadow-sm'
                        : 'bg-[var(--bg-canvas)] border-[var(--bg-tint)] text-[var(--ink)]'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />} {item}
                  </button>
                );
              })}
            </div>
            <div className="rounded-2xl p-5 bg-sage/60 text-matcha text-sm">
              <strong>{fmt(t.onboarding.allSet, { store: storeName, city })}</strong>{' '}
              {fmt(t.onboarding.paletteLive, { theme, count: prefs.length })}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-[var(--bg-tint)]">
          <button
            disabled={step === 1}
            onClick={() => setStep(step - 1)}
            className="px-5 py-2.5 rounded-full border border-[var(--bg-tint)] text-sm font-medium disabled:opacity-40"
          >
            {t.onboarding.back}
          </button>

          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="btn-shimmer inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-semibold shadow-roseGlow"
            >
              {t.onboarding.continue} <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => onNavigate(role === 'owner' ? 'admin' : 'home')}
              className="btn-shimmer inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-semibold shadow-roseGlow"
            >
              {role === 'owner' ? t.onboarding.launchAdmin : t.onboarding.launchStore} <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
