import Header from '../components/Header'
import Footer from '../components/Footer'

export default function About() {
  const stats = [
    { num: '250K+', label: 'משתמשים פעילים' },
    { num: '40+', label: 'מדינות' },
    { num: '4.9', label: 'דירוג בחנויות' },
    { num: '99.9%', label: 'זמינות שירות' },
  ]

  const values = [
    {
      icon: '🎯',
      title: 'מיקוד במשתמש',
      desc: 'כל החלטה מתחילה ונגמרת בשאלה אחת — האם זה משפר את החוויה של המשתמש? אם לא, זה לא נכנס.',
    },
    {
      icon: '🔒',
      title: 'פרטיות לפני הכל',
      desc: 'אנחנו אוספים את המינימום ההכרחי, מצפינים הכל, ולא מוכרים מידע לאף גורם שלישי. לעולם.',
    },
    {
      icon: '💡',
      title: 'חדשנות מתמדת',
      desc: 'אנחנו לא נחים על השעבל. מעדכנים, משפרים, ומקשיבים לקהילה — כל שבוע מחדש.',
    },
    {
      icon: '🤝',
      title: 'קהילה אמיתית',
      desc: 'PixelPlay לא נבנתה כדי למקסם זמן מסך. נבנתה כדי לחבר אנשים אמיתיים סביב משחקים אמיתיים.',
    },
  ]

  return (
    <div className="min-h-screen bg-ink-950 grain relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-radial-gold opacity-50 blur-3xl pointer-events-none" />

      <Header />

      <main className="relative z-10">
        {/* Hero */}
        <section className="container-x pt-12 pb-16 lg:pt-20 lg:pb-20">
          <div className="max-w-3xl fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/5 text-gold-400 text-xs font-medium mb-6">
              אודותינו
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] mb-6">
              אנחנו בונים את <span className="gold-text">הקהילה</span> שתמיד רצינו
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">
              PixelPlay נולדה משאלה פשוטה: איך מחברים גיימרים בצורה שלא מרגישה כמו עוד אפליקציה
              עמוסה בפרסומות והתראות מיותרות? התשובה שלנו — פלטפורמה אחת, נקייה, מודרנית, שעוצבה
              לאנשים אמיתיים שאוהבים לשחק יחד.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="container-x pb-16 lg:pb-20">
          <div className="rounded-3xl bg-gradient-to-br from-ink-800 to-ink-900 border border-white/5 p-8 lg:p-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
              {stats.map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black gold-text mb-2 font-display">
                    {s.num}
                  </div>
                  <div className="text-sm text-slate-400">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="container-x pb-16 lg:pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold text-gold-400 mb-3 tracking-wide uppercase">
                הסיפור שלנו
              </p>
              <h2 className="text-3xl sm:text-4xl font-black mb-6">
                מהיכן זה <span className="gold-text">התחיל?</span>
              </h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  ב-2023 התכנסה קבוצה קטנה של מפתחים, מעצבים, וחובבי גיימינג סביב שולחן אחד.
                  השאלה הייתה — למה אין פלטפורמה אחת שעושה את הכל ברמה הגבוהה ביותר?
                </p>
                <p>
                  אחרי שנתיים של פיתוח, בדיקות, ושעות בלתי-נספרות של פידבק מהקהילה, יצא לאוויר
                  PixelPlay. לא מהפכה, אבל בהחלט שינוי. פלטפורמה שמכבדת את הזמן שלכם, את
                  הפרטיות שלכם, ואת ההנאה שלכם.
                </p>
                <p>
                  היום אנחנו כבר רבע מיליון משתמשים, וזה רק מתחיל.
                </p>
              </div>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-gold-500/20 via-ink-800 to-ink-900 border border-white/5 p-8 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-radial-gold opacity-40" />
                <div className="relative grid grid-cols-3 gap-3 w-full">
                  {[...Array(9)].map((_, i) => (
                    <div
                      key={i}
                      className={`aspect-square rounded-xl ${
                        i === 4
                          ? 'bg-gradient-to-br from-gold-400 to-gold-600 shadow-glow'
                          : 'bg-white/5 border border-white/10'
                      } flex items-center justify-center text-2xl`}
                    >
                      {i === 4 ? '⚡' : ['🎮', '🏆', '👥', '💬', '', '🎯', '🔒', '🌟', '🎨'][i]}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="container-x pb-16 lg:pb-24">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-sm font-semibold text-gold-400 mb-3 tracking-wide uppercase">
              הערכים שלנו
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
              במה אנחנו <span className="gold-text">מאמינים</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {values.map((v, i) => (
              <div key={i} className="card card-hover p-7">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-500/20 to-gold-700/10 border border-gold-500/20 flex items-center justify-center text-2xl mb-4">
                  {v.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{v.title}</h3>
                <p className="text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="container-x pb-16 lg:pb-24">
          <div className="rounded-3xl bg-gradient-to-br from-gold-500/10 via-ink-800 to-ink-900 border border-gold-500/20 p-10 lg:p-14 text-center relative overflow-hidden">
            <div className="absolute -top-32 -left-32 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-black mb-4">
                מוכנים <span className="gold-text">להצטרף?</span>
              </h2>
              <p className="text-slate-400 mb-8 max-w-lg mx-auto">
                הורידו את האפליקציה והיו חלק מקהילה גלובלית של גיימרים מודרניים.
              </p>
              <a href="/" className="btn-gold">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                הורד עכשיו
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
