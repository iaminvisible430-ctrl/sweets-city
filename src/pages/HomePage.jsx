import React, { useState } from 'react';
import {
  Award,
  CalendarClock,
  Check,
  Clock,
  Heart,
  Leaf,
  Palette,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import {
  CATEGORIES,
  CDN_IMAGES,
  COMBO_DEALS,
  TESTIMONIALS,
  TRENDING_STYLES,
} from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

export default function HomePage({
  products,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onNavigate,
  searchQuery,
}) {
  const { t, fmt } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Interactive custom cake builder state
  const [cakeSize, setCakeSize] = useState('6" (8-10 slices)');
  const [cakeFlavor, setCakeFlavor] = useState('Vanilla Bean');
  const [cakeFilling, setCakeFilling] = useState('Raspberry Compote');
  const [frostingColor, setFrostingColor] = useState('#FBE8EA');
  const [topperText, setTopperText] = useState('');

  const sizePriceMap = {
    '4" Bento (2 slices)': 28,
    '6" (8-10 slices)': 58,
    '8" (14-16 slices)': 82,
    '2-Tier (30+ slices)': 168,
  };

  const customPrice =
    sizePriceMap[cakeSize] + (cakeFilling === 'Gold Leaf Truffle' ? 14 : cakeFilling === 'Pistachio Cream' ? 8 : 0);

  const filteredProducts = products.filter((p) => {
    if (!p.active) return false;
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleAddCustomCake = () => {
    onAddToCart({
      id: `custom-${Date.now()}`,
      name: `Custom ${cakeFlavor} Cake`,
      price: customPrice,
      image: CDN_IMAGES.heroCake,
      note: `${cakeSize} • ${cakeFilling} • "${topperText || t.sections.pipedPlaceholder}"`,
    });
  };

  const trustIcons = [Leaf, Award, Truck, ShieldCheck];
  const stepIcons = [Sparkles, CalendarClock, Truck];
  const kpiNums = ['12+', '12k+', '140+'];

  return (
    <div className="space-y-14 sm:space-y-20 pb-8">
      {/* 1. Asymmetric Split Hero */}
      <section className="relative overflow-hidden pt-6 pb-14 sm:pt-12 sm:pb-20">
        <div className="absolute -top-24 -right-24 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[var(--bg-tint)] blur-3xl opacity-70 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[var(--bg-tint)] shadow-sm text-[11px] sm:text-xs font-semibold tracking-wide text-[var(--primary)]">
              <Sparkles className="w-3.5 h-3.5" />
              {t.hero.badge}
            </span>

            <h1 className="font-serif text-[2.25rem] sm:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight">
              {t.hero.titleStart}{' '}
              <span className="italic font-medium text-[var(--primary)]">{t.hero.titleItalic}</span>
            </h1>

            <p className="text-sm sm:text-lg text-[#6C5A55] max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                onClick={() => onNavigate('order')}
                className="btn-shimmer w-full sm:w-auto px-7 py-3.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-semibold shadow-roseGlow transition"
              >
                {t.hero.ctaPrimary}
              </button>
              <a
                href="#custom-builder"
                className="w-full sm:w-auto text-center px-7 py-3.5 rounded-full border-2 border-[var(--ink)]/15 hover:border-[var(--primary)] bg-white/80 font-semibold transition"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>

            {/* Review Pill */}
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white shadow-warm border border-[var(--bg-tint)]">
              <div className="flex -space-x-2">
                {['NR', 'TH', 'FK'].map((init, i) => (
                  <span
                    key={i}
                    className="w-7 h-7 rounded-full border-2 border-white bg-[var(--bg-tint)] text-[10px] font-bold flex items-center justify-center text-[var(--wine)]"
                  >
                    {init}
                  </span>
                ))}
              </div>
              <div className="text-xs text-left">
                <div className="flex items-center gap-1 font-bold">
                  <Star className="w-3.5 h-3.5 fill-caramel text-caramel" /> {t.hero.rating}
                </div>
                <span className="text-[#6C5A55]">{t.hero.happyCustomers}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex justify-center px-2 sm:px-0">
            <div className="relative w-full max-w-[290px] sm:max-w-md aspect-[4/5] rounded-t-full rounded-b-[2rem] overflow-hidden shadow-warmLg border-8 border-white bg-blush">
              <img
                src={CDN_IMAGES.heroCake}
                alt="Signature celebration layer cake"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Trust Stamps */}
            <div className="animate-float absolute top-6 left-1 sm:top-10 sm:left-2 bg-white/95 backdrop-blur px-3 py-2 sm:px-4 sm:py-3 rounded-2xl shadow-warm border border-[var(--bg-tint)] flex items-center gap-2 sm:gap-2.5">
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-sage text-matcha flex items-center justify-center shrink-0">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
              <div className="text-[11px] sm:text-xs">
                <p className="font-bold leading-tight">{t.hero.sameDay}</p>
                <p className="text-[#6C5A55] hidden sm:block">{t.hero.chilledVan}</p>
              </div>
            </div>

            <div
              className="animate-float absolute bottom-6 right-1 sm:bottom-10 sm:right-2 bg-roast text-white px-3 py-2 sm:px-4 sm:py-3 rounded-2xl shadow-warmLg flex items-center gap-2 sm:gap-2.5"
              style={{ animationDelay: '1.2s' }}
            >
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-caramel/20 text-caramel flex items-center justify-center shrink-0">
                <Leaf className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
              <div className="text-[11px] sm:text-xs">
                <p className="font-bold leading-tight">{t.hero.natural}</p>
                <p className="text-[#D3C3B8] hidden sm:block">{t.hero.zeroGlaze}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust & Value Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 relative z-10">
        <div className="bg-white rounded-3xl shadow-warm border border-[var(--bg-tint)] p-4 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {t.trust.map((item, i) => {
            const Icon = trustIcons[i];
            return (
              <div key={i} className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-2.5 sm:gap-3.5">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[var(--bg-tint)] text-[var(--primary)] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-xs sm:text-sm">{item.title}</h3>
                  <p className="text-[11px] sm:text-xs text-[#6C5A55]">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Shop by Category (Horizontal Swipe on Mobile) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-1">
              {t.sections.categoriesEyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              {t.sections.categoriesTitle}{' '}
              <span className="italic font-medium">{t.sections.categoriesItalic}</span>
            </h2>
          </div>
          <button
            onClick={() => setSelectedCategory('all')}
            className="self-start sm:self-auto text-sm font-semibold text-[var(--primary)] hover:underline"
          >
            {t.sections.viewAll}
          </button>
        </div>

        <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-4 lg:grid-cols-7 sm:gap-4">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`snap-start shrink-0 w-[104px] sm:w-auto group flex flex-col items-center text-center p-2.5 sm:p-3 rounded-3xl transition ${
                  active ? 'bg-white shadow-warm ring-2 ring-[var(--primary)]' : 'hover:bg-white/70'
                }`}
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden mb-2.5 sm:mb-3 ring-4 ring-[var(--bg-tint)] group-hover:scale-105 transition">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <span className="font-semibold text-xs sm:text-sm leading-tight">{cat.name}</span>
                <span className="text-[11px] text-[#7D6B65]">
                  {cat.count} {t.sections.items}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Featured Products / Bestsellers Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-1">
              {t.sections.bestsellersEyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              {t.sections.bestsellersTitle}{' '}
              <span className="italic font-medium">{t.sections.bestsellersItalic}</span>
            </h2>
          </div>
          <span className="self-start sm:self-auto text-xs px-3 py-1.5 rounded-full bg-sage text-matcha font-semibold">
            {fmt(t.sections.showing, { count: filteredProducts.length })}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredProducts.map((product) => {
            const isFav = wishlist.includes(product.id);
            return (
              <article
                key={product.id}
                className="group bg-white rounded-3xl p-3.5 sm:p-4 shadow-warm border border-[var(--bg-tint)] flex flex-col hover:-translate-y-1 transition duration-300"
              >
                <div className="relative h-56 sm:h-60 rounded-2xl overflow-hidden bg-blush mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider bg-white/95 text-[var(--wine)] shadow-sm">
                      {product.badge}
                    </span>
                  )}
                  <button
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition"
                  >
                    <Heart
                      className={`w-4 h-4 ${isFav ? 'fill-berry text-berry' : 'text-[var(--ink)]'}`}
                    />
                  </button>
                </div>

                <div className="flex items-center gap-1 text-xs mb-1.5">
                  <Star className="w-3.5 h-3.5 fill-caramel text-caramel" />
                  <span className="font-semibold">{product.rating.toFixed(1)}</span>
                  <span className="text-[#8B7872]">({product.reviews})</span>
                </div>

                <h3 className="font-serif text-xl font-bold mb-1">{product.name}</h3>
                <p className="text-xs text-[#6C5A55] mb-4 flex-1">{product.subtitle}</p>

                <div className="flex items-center justify-between pt-3 border-t border-[var(--bg-tint)]/70">
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-lg">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-[#9E8B85] line-through">${product.originalPrice}</span>
                    )}
                  </div>
                  <button
                    onClick={() => onAddToCart(product)}
                    className="btn-shimmer inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-xs font-semibold transition"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" /> {t.sections.add}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. Combo Deals (Espresso & Caramel Luxury Band) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {COMBO_DEALS.map((deal) => (
            <div
              key={deal.id}
              className="relative overflow-hidden rounded-[2rem] bg-roast text-white p-5 sm:p-8 flex flex-col sm:flex-row items-center gap-5 sm:gap-6 shadow-warmLg"
            >
              <img
                src={deal.image}
                alt={deal.title}
                className="w-full sm:w-44 h-44 rounded-2xl object-cover shrink-0 ring-2 ring-caramel/30"
              />
              <div className="space-y-3 flex-1 w-full">
                <span className="inline-block px-3 py-1 rounded-full bg-caramel text-roast text-[10px] font-bold tracking-wider">
                  {deal.savings}
                </span>
                <h3 className="font-serif text-2xl font-bold">{deal.title}</h3>
                <p className="text-sm text-[#D3C3B8]">{deal.desc}</p>
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-caramel">${deal.price}</span>
                    <span className="text-xs line-through text-[#9E8B85]">${deal.compareAt}</span>
                  </div>
                  <button
                    onClick={() =>
                      onAddToCart({ id: deal.id, name: deal.title, price: deal.price, image: deal.image })
                    }
                    className="btn-shimmer px-5 py-2.5 rounded-full bg-caramel hover:bg-[#B88049] text-roast text-xs font-bold transition"
                  >
                    {t.sections.claimCombo}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Trending Styles Row (Horizontal Swipe on Mobile) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-1">
            {t.sections.trendingEyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            {t.sections.trendingTitle}{' '}
            <span className="italic font-medium">{t.sections.trendingItalic}</span>
          </h2>
        </div>
        <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:gap-4">
          {TRENDING_STYLES.map((style, i) => (
            <div key={i} className="snap-start shrink-0 w-[168px] sm:w-auto bg-white rounded-2xl p-3 border border-[var(--bg-tint)] shadow-sm hover:shadow-warm transition">
              <div className="h-32 sm:h-36 rounded-xl overflow-hidden mb-3 bg-blush">
                <img src={style.image} alt={style.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--primary)]">{style.tag}</span>
              <h4 className="font-serif font-semibold text-sm mt-0.5 leading-snug">{style.name}</h4>
              <p className="text-xs text-[#6C5A55] mt-1">{style.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Brand Story, KPIs & 3-Step Ordering Flow */}
      <section className="bg-[var(--bg-tint)]/55 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="rounded-t-full rounded-b-3xl overflow-hidden shadow-warmLg border-8 border-white aspect-[4/5] w-full max-w-[300px] sm:max-w-none">
              <img src={CDN_IMAGES.bakeryDisplay} alt="Artisan bakery craft" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
              {t.sections.storyEyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">
              {t.sections.storyTitleStart}{' '}
              <span className="italic font-medium text-[var(--primary)]">{t.sections.storyItalic}</span>{' '}
              {t.sections.storyTitleEnd}
            </h2>
            <p className="text-sm sm:text-base text-[#5C4B46] leading-relaxed">
              {t.sections.storyDesc}
            </p>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 py-2 sm:py-4">
              {kpiNums.map((num, i) => (
                <div key={i} className="bg-white rounded-2xl p-3 sm:p-4 shadow-sm border border-[var(--bg-tint)] text-center">
                  <div className="font-serif text-xl sm:text-3xl font-bold text-[var(--primary)]">{num}</div>
                  <div className="text-[11px] sm:text-xs text-[#6C5A55] mt-1">{t.sections.kpis[i]}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {t.sections.steps.map((title, i) => {
                const Icon = stepIcons[i];
                return (
                  <div key={i} className="flex items-center gap-3 bg-white/80 rounded-2xl p-3.5 border border-white">
                    <span className="font-serif font-bold text-lg text-[var(--primary)]">0{i + 1}</span>
                    <span className="text-sm font-semibold flex items-center gap-1.5">
                      <Icon className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" />
                      {title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Interactive Custom Cake Builder */}
      <section id="custom-builder" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2rem] shadow-warmLg border border-[var(--bg-tint)] p-5 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              className="w-52 h-52 sm:w-64 sm:h-64 rounded-full flex flex-col items-center justify-center p-5 sm:p-6 text-center shadow-warm transition-colors duration-300 border-8 border-white ring-4 ring-[var(--bg-tint)]"
              style={{ backgroundColor: frostingColor }}
            >
              <Palette className="w-6 h-6 sm:w-7 sm:h-7 text-[var(--wine)]/70 mb-2" />
              <p className="font-serif italic text-lg sm:text-xl font-semibold text-[var(--wine)] leading-tight">
                “{topperText || t.sections.pipedPlaceholder}”
              </p>
              <p className="text-[11px] sm:text-xs mt-2 text-[var(--wine)]/80 font-medium">
                {cakeSize} • {cakeFlavor}
              </p>
              <p className="text-[11px] text-[var(--wine)]/70">{cakeFilling}</p>
            </div>
            <div className="mt-5 text-center">
              <span className="text-xs uppercase tracking-widest text-[#8B7872]">{t.sections.estimatedPrice}</span>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-[var(--primary)]">${customPrice}</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-1">
                {t.sections.builderEyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold">
                {t.sections.builderTitle}{' '}
                <span className="italic font-medium">{t.sections.builderItalic}</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold block mb-1.5">{t.sections.size}</label>
                <select
                  value={cakeSize}
                  onChange={(e) => setCakeSize(e.target.value)}
                  className="w-full rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-3 text-sm"
                >
                  {Object.keys(sizePriceMap).map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1.5">{t.sections.flavor}</label>
                <select
                  value={cakeFlavor}
                  onChange={(e) => setCakeFlavor(e.target.value)}
                  className="w-full rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-3 text-sm"
                >
                  {['Vanilla Bean', 'Belgian Chocolate', 'Red Velvet', 'Uji Matcha', 'Lemon Blossom'].map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1.5">{t.sections.filling}</label>
                <select
                  value={cakeFilling}
                  onChange={(e) => setCakeFilling(e.target.value)}
                  className="w-full rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-3 text-sm"
                >
                  {['Raspberry Compote', 'Salted Caramel', 'Pistachio Cream', 'Gold Leaf Truffle'].map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1.5">{t.sections.pipedMessage}</label>
                <input
                  type="text"
                  maxLength={28}
                  value={topperText}
                  onChange={(e) => setTopperText(e.target.value)}
                  placeholder={t.sections.pipedPlaceholder}
                  className="w-full rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-3 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold block mb-2">{t.sections.frostingPalette}</label>
              <div className="flex flex-wrap items-center gap-3">
                {[
                  { hex: '#FBE8EA', label: 'Blush Rose' },
                  { hex: '#FFF9F6', label: 'Chantilly Ivory' },
                  { hex: '#E9EFE6', label: 'Matcha Sage' },
                  { hex: '#EFE3D3', label: 'Caramel Latte' },
                  { hex: '#E8D6DC', label: 'French Wine Mist' },
                ].map((sw) => (
                  <button
                    key={sw.hex}
                    title={sw.label}
                    aria-label={sw.label}
                    onClick={() => setFrostingColor(sw.hex)}
                    className={`w-10 h-10 rounded-full border-2 transition ${
                      frostingColor === sw.hex ? 'border-[var(--primary)] scale-110 shadow' : 'border-white shadow-sm'
                    }`}
                    style={{ backgroundColor: sw.hex }}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={handleAddCustomCake}
              className="btn-shimmer w-full sm:w-auto px-8 py-3.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-semibold shadow-roseGlow transition"
            >
              {t.sections.addCustom} (${customPrice})
            </button>
          </div>
        </div>
      </section>

      {/* 9. Social Proof Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-1">
            {t.sections.testimonialsEyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            {t.sections.testimonialsTitle}{' '}
            <span className="italic font-medium">{t.sections.testimonialsItalic}</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {TESTIMONIALS.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl p-5 sm:p-6 shadow-warm border border-[var(--bg-tint)] flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-caramel text-caramel" />
                  ))}
                </div>
                <p className="text-sm text-[#4F403B] leading-relaxed mb-6">“{item.quote}”</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--bg-tint)] text-[var(--wine)] font-bold text-xs flex items-center justify-center">
                  {item.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{item.name}</h4>
                  <p className="text-xs text-[#8B7872]">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Newsletter / Promo CTA Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[var(--bg-tint)] rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-12 text-center shadow-warm border border-white">
          <h2 className="font-serif text-2xl sm:text-4xl font-bold mb-2">
            {t.sections.newsletterTitle}{' '}
            <span className="italic font-medium text-[var(--primary)]">{t.sections.newsletterItalic}</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#6C5A55] max-w-md mx-auto mb-6">
            {t.sections.newsletterDesc}
          </p>
          {subscribed ? (
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sage text-matcha text-sm font-semibold">
              <Check className="w-4 h-4" /> {t.sections.newsletterSuccess}
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setSubscribed(true);
              }}
              className="flex flex-col sm:flex-row max-w-md mx-auto gap-3"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.sections.newsletterPlaceholder}
                className="flex-1 px-5 py-3 rounded-full bg-white border border-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/40"
              />
              <button
                type="submit"
                className="btn-shimmer px-7 py-3 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-semibold shadow-roseGlow transition"
              >
                {t.sections.subscribe}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
