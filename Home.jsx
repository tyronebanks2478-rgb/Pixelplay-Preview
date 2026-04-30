import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-ink-950 grain relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-radial-gold opacity-60 blur-3xl pointer-events-none" />
      <div className="absolute top-[40%] left-0 w-[500px] h-[500px] bg-radial-gold opacity-40 blur-3xl pointer-events-none" />

      <Header />

      <main className="relative z-10">
        <Hero />
        <TrustSection />
        <DeviceCompatibility />
        <Steps />
        <Benefits />
        <FAQ />
      </main>

      <Footer />
    </div>
  )
}

/* ============== HERO ============== */
function Hero() {
  return (
    <section className="container-x pt-12 pb-20 lg:pt-20 lg:pb-28">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div className="fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/5 text-gold-400 text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
            גרסה 2026 — חדשה לחלוטין
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] mb-6">
            הקהילה החכמה <br />
            ל<span className="gold-text">גיימרים מודרניים</span>
          </h1>

          <p className="text-lg text-slate-400 leading-relaxed max-w-lg mb-8">
            הצטרפו ל-PixelPlay — פלטפורמה אחת שמחברת אתכם לחברים, טורנירים ומשחקים חברתיים.
            זמינה לכל המכשירים, מעוצבת בקפידה, מהירה כמו שצריך.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <a href="#download" className="btn-gold">
              <DownloadIcon />
              הורד עכשיו — חינם
            </a>
            <a href="#features" className="btn-ghost">
              גלה עוד
            </a>
          </div>

          {/* Trust row */}
          <div className="flex items-center gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#f5b133">
                    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8 5.8 21.3l2.4-7.4L2 9.4h7.6z" />
                  </svg>
                ))}
              </div>
              <span>4.9 / 5</span>
            </div>
            <div className="h-4 w-px bg-white/10" />
            <span>+250 אלף משתמשים פעילים</span>
          </div>
        </div>

        {/* Phone mockup */}
        <div className="relative fade-up" style={{ animationDelay: '0.2s' }}>
          <div className="relative mx-auto w-[280px] sm:w-[320px] float-anim">
            {/* Phone frame */}
            <div className="relative aspect-[9/19] rounded-[3rem] bg-gradient-to-br from-ink-700 to-ink-900 p-3 shadow-2xl border border-white/10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-ink-950 rounded-b-2xl z-10" />
              {/* Screen */}
              <div className="w-full h-full rounded-[2.3rem] bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 overflow-hidden relative">
                {/* Mock app UI */}
                <div className="p-5 pt-10">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-xs text-slate-500">שלום,</p>
                      <p className="text-sm font-semibold text-white">דניאל 👋</p>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold-400 to-gold-600" />
                  </div>

                  {/* Hero card */}
                  <div className="rounded-2xl bg-gradient-to-br from-gold-500/20 to-gold-700/10 border border-gold-500/30 p-4 mb-4">
                    <p className="text-[10px] text-gold-400 font-semibold mb-1">טורניר השבוע</p>
                    <p className="text-sm font-bold text-white mb-3">אליפות הקהילה</p>
                    <div className="flex items-center justify-between">
                      <div className="flex -space-x-2 space-x-reverse">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-gold-400 to-gold-700 border-2 border-ink-900" />
                        ))}
                      </div>
                      <span className="text-[10px] text-slate-400">+128 משתתפים</span>
                    </div>
                  </div>

                  {/* List */}
                  <p className="text-[11px] text-slate-500 mb-2 px-1">חברים פעילים</p>
                  {['רן', 'מאיה', 'אסף'].map((name, i) => (
                    <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 mb-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400/60 to-gold-700/60" />
                      <div className="flex-1">
                        <p className="text-xs font-medium text-white">{name}</p>
                        <p className="text-[9px] text-slate-500">פעיל עכשיו</p>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 px-3 py-2 rounded-xl bg-ink-800 border border-gold-500/30 shadow-glow text-xs font-semibold flex items-center gap-2">
              <span className="text-gold-400">⚡</span>
              מהיר במיוחד
            </div>
            <div className="absolute -bottom-4 -left-4 px-3 py-2 rounded-xl bg-ink-800 border border-white/10 shadow-card text-xs font-semibold flex items-center gap-2">
              <span className="text-emerald-400">●</span>
              מוצפן ובטוח
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============== TRUST FEATURES ============== */
function TrustSection() {
  const features = [
    { icon: '🛡️', title: 'בטיחות מקסימלית', desc: 'הצפנה מקצה לקצה, התחברות דו-שלבית, וגיבוי אוטומטי של כל הנתונים שלך.' },
    { icon: '⚡', title: 'ביצועים חלקים', desc: 'תשתית עולמית עם זמני תגובה מינימליים. האפליקציה רצה כמו שצריך, תמיד.' },
    { icon: '🌐', title: 'קהילה גלובלית', desc: 'הצטרפו לרבע מיליון משתמשים פעילים מכל העולם. תרגמו, צ׳טו, התחברו.' },
    { icon: '🎨', title: 'עיצוב מודרני', desc: 'ממשק שעוצב בקפידה, ידידותי לעין, ונוח לשימוש בכל גודל מסך.' },
  ]

  return (
    <section id="features" className="container-x py-16 lg:py-24">
      <div className="max-w-2xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-gold-400 mb-3 tracking-wide uppercase">למה לבחור בנו?</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
          בנוי כדי לתת לכם את <span className="gold-text">החוויה הטובה ביותר</span>
        </h2>
        <p className="text-slate-400">כל פרט עוצב במחשבה תחילה — מהממשק הראשון ועד לעדכון הבא.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map((f, i) => (
          <div key={i} className="card card-hover p-6 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-500/20 to-gold-700/10 border border-gold-500/20 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
              {f.icon}
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ============== DEVICE COMPATIBILITY ============== */
function DeviceCompatibility() {
  const devices = [
    { name: 'iPhone', icon: '📱', desc: 'iOS 14 ומעלה', tag: 'מומלץ' },
    { name: 'Android', icon: '🤖', desc: 'Android 9 ומעלה', tag: null },
    { name: 'מחשב', icon: '💻', desc: 'Windows / macOS', tag: null },
    { name: 'טאבלט', icon: '📋', desc: 'iPad / Android Tablet', tag: 'חדש' },
  ]

  return (
    <section id="download" className="container-x py-16 lg:py-24">
      <div className="rounded-3xl bg-gradient-to-br from-ink-800 to-ink-900 border border-white/5 p-8 lg:p-14 relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />

        <div className="relative">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-gold-400 mb-3 tracking-wide uppercase">תאימות מלאה</p>
            <h2 className="text-3xl sm:text-4xl font-black mb-4">
              זמין לכל <span className="gold-text">המכשירים שלכם</span>
            </h2>
            <p className="text-slate-400">בחרו את המכשיר שלכם והתחילו תוך דקות. הסנכרון אוטומטי בין כל המכשירים.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {devices.map((d, i) => (
              <a key={i} href="#" className="card card-hover p-6 relative cursor-pointer">
                {d.tag && (
                  <span className="absolute top-3 left-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-gold-500/20 text-gold-400 border border-gold-500/30">
                    {d.tag}
                  </span>
                )}
                <div className="text-4xl mb-3">{d.icon}</div>
                <h3 className="font-bold text-white mb-1">{d.name}</h3>
                <p className="text-xs text-slate-400 mb-4">{d.desc}</p>
                <div className="flex items-center gap-1.5 text-gold-400 text-sm font-semibold">
                  הורד עכשיו
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="rtl:rotate-180">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============== STEPS ============== */
function Steps() {
  const steps = [
    { num: '01', title: 'הורדה', desc: 'בחרו את המכשיר שלכם והורידו את האפליקציה. ההורדה לוקחת פחות מדקה.' },
    { num: '02', title: 'התקנה', desc: 'פתחו את הקובץ ועקבו אחרי ההוראות הפשוטות. ממשק ההתקנה מתורגם לעברית.' },
    { num: '03', title: 'יצירת חשבון', desc: 'הירשמו תוך 30 שניות עם מייל בלבד. ללא שאלות מיותרות, ללא טופסי בלאגן.' },
    { num: '04', title: 'התחילו לשחק', desc: 'התחברו לחברים, הצטרפו לקהילה, וגלו את כל מה ש-PixelPlay מציעה.' },
  ]

  return (
    <section className="container-x py-16 lg:py-24">
      <div className="max-w-2xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-gold-400 mb-3 tracking-wide uppercase">פשוט ומהיר</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
          ארבעה צעדים <span className="gold-text">להתחיל</span>
        </h2>
        <p className="text-slate-400">מההורדה ועד למשחק הראשון — פחות מ-3 דקות.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {steps.map((s, i) => (
          <div key={i} className="relative">
            <div className="card card-hover p-6 h-full">
              <div className="text-4xl font-black gold-text mb-3 font-display">{s.num}</div>
              <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
            {i < steps.length - 1 && (
              <div className="hidden lg:block absolute top-1/2 -left-3 -translate-y-1/2 z-10">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f5b133" strokeWidth="2" className="opacity-40">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

/* ============== BENEFITS ============== */
function Benefits() {
  const benefits = [
    {
      icon: '🏆',
      title: 'טורנירים שבועיים',
      desc: 'השתתפו בטורנירים קהילתיים, צברו נקודות, ועלו בדירוג השחקנים הגלובלי.',
    },
    {
      icon: '👥',
      title: 'מערכת חברים חכמה',
      desc: 'מצאו שחקנים בעלי תחומי עניין דומים, התחברו, וצרו קבוצות פרטיות.',
    },
    {
      icon: '💬',
      title: 'צ׳אט מובנה',
      desc: 'הודעות מיידיות, שיחות קוליות, ושיתוף מסך — הכל ישירות מהאפליקציה.',
    },
    {
      icon: '🎮',
      title: 'מצבי משחק רבים',
      desc: 'מגוון רחב של משחקים חברתיים — מקלאסיקות ועד חוויות חדשות לגמרי.',
    },
    {
      icon: '🔔',
      title: 'התראות חכמות',
      desc: 'הישארו מעודכנים בלי להיות מוטרדים. אתם בוחרים מה חשוב לכם.',
    },
    {
      icon: '🌙',
      title: 'מצב לילה',
      desc: 'ממשק מלוטש שעוצב לעיניים. שעות של שימוש ללא עייפות.',
    },
  ]

  return (
    <section className="container-x py-16 lg:py-24">
      <div className="max-w-2xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-gold-400 mb-3 tracking-wide uppercase">היתרונות שלנו</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
          הכל במקום <span className="gold-text">אחד</span>
        </h2>
        <p className="text-slate-400">כל הכלים שאתם צריכים בשביל ליהנות מקהילה מקוונת מודרנית.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {benefits.map((b, i) => (
          <div key={i} className="card card-hover p-6 group">
            <div className="text-3xl mb-4">{b.icon}</div>
            <h3 className="text-lg font-bold text-white mb-2">{b.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{b.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ============== FAQ ============== */
function FAQ() {
  const faqs = [
    { q: 'האם השימוש ב-PixelPlay חינמי?', a: 'כן, ההורדה והשימוש הבסיסי חינמיים לחלוטין. ישנן תוספות פרימיום אופציונליות לחוויה מורחבת.' },
    { q: 'אילו מכשירים נתמכים?', a: 'PixelPlay זמינה ב-iPhone (iOS 14+), Android (9+), Windows, macOS, וטאבלטים. הסנכרון בין מכשירים אוטומטי.' },
    { q: 'כמה זמן לוקחת ההתקנה?', a: 'בממוצע — פחות משלוש דקות, מההורדה ועד למסך הראשי. תהליך ההרשמה עצמו לוקח כ-30 שניות.' },
    { q: 'האם הנתונים שלי בטוחים?', a: 'בהחלט. אנחנו משתמשים בהצפנה מקצה לקצה, מאחסנים מידע מינימלי, ומציעים אימות דו-שלבי לכל המשתמשים.' },
    { q: 'האם אפשר לבטל את החשבון?', a: 'כן, ניתן למחוק חשבון בכל רגע מתוך הגדרות האפליקציה. כל הנתונים נמחקים תוך 30 יום.' },
    { q: 'יש תמיכה בעברית?', a: 'הממשק מתורגם במלואו לעברית, כולל RTL מלא. צוות התמיכה שלנו זמין בעברית 7 ימים בשבוע.' },
  ]

  return (
    <section id="faq" className="container-x py-16 lg:py-24">
      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold text-gold-400 mb-3 tracking-wide uppercase">שאלות נפוצות</p>
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            יש לכם <span className="gold-text">שאלות?</span>
          </h2>
          <p className="text-slate-400 mb-6">כתבנו תשובות לשאלות הנפוצות ביותר. לא מצאתם? צוות התמיכה שלנו פה בשבילכם.</p>
          <a href="#" className="btn-ghost text-sm">צרו קשר</a>
        </div>

        <div className="lg:col-span-2 space-y-3">
          {faqs.map((f, i) => (
            <details key={i} className="card group cursor-pointer overflow-hidden">
              <summary className="px-6 py-5 flex items-center justify-between gap-4 list-none">
                <span className="font-semibold text-white text-base">{f.q}</span>
                <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gold-400 group-open:rotate-45 transition-transform shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-5 text-sm text-slate-400 leading-relaxed">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </svg>
  )
}
