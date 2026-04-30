import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-ink-900/60">
      <div className="container-x py-14">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center font-display font-black text-ink-950 text-lg">
                P
              </div>
              <span className="font-display font-bold text-lg">
                Pixel<span className="gold-text">Play</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              קהילה דיגיטלית מודרנית לחובבי גיימינג. פלטפורמה אחת — כל המכשירים, כל החברים,
              כל המשחקים החברתיים שאתם אוהבים.
            </p>

            {/* Social */}
            <div className="flex gap-3 mt-5">
              {['instagram', 'twitter', 'youtube', 'discord'].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center hover:border-gold-500/40 hover:bg-white/5 transition-all"
                >
                  <SocialIcon name={s} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">ניווט</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-gold-400 transition-colors">דף הבית</Link></li>
              <li><Link to="/about" className="hover:text-gold-400 transition-colors">אודות</Link></li>
              <li><a href="#features" className="hover:text-gold-400 transition-colors">יתרונות</a></li>
              <li><a href="#faq" className="hover:text-gold-400 transition-colors">שאלות נפוצות</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">מידע</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#" className="hover:text-gold-400 transition-colors">תנאי שימוש</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">מדיניות פרטיות</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">צור קשר</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">תמיכה</a></li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 pt-8 border-t border-white/5">
          <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-5 mb-6">
            <p className="text-xs text-slate-400 leading-relaxed">
              <span className="text-gold-400 font-semibold">שימוש אחראי: </span>
              PixelPlay היא פלטפורמת קהילה לבידור בלבד. השירות מיועד למשתמשים מגיל 18 ומעלה.
              אנו ממליצים לנהל את זמן המסך בצורה מאוזנת ולהקפיד על הפסקות תקינות. אם נראה לך
              שהשימוש משפיע לרעה על חיי היומיום שלך, פנה לגורם מוסמך. דף זה הוא תצוגה מקדימה
              לצרכי עיצוב בלבד.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-xs text-slate-500">
              © 2026 PixelPlay. כל הזכויות שמורות.
            </p>
            <p className="text-xs text-slate-500">
              עוצב ופותח כתצוגה מקדימה
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

function SocialIcon({ name }) {
  const icons = {
    instagram: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-300">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01" />
      </svg>
    ),
    twitter: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-slate-300">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    youtube: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-300">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33z"/>
        <path d="M9.75 15.02l5.75-3.27-5.75-3.27v6.54z" fill="currentColor"/>
      </svg>
    ),
    discord: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-slate-300">
        <path d="M20.317 4.37a19.79 19.79 0 00-4.885-1.515.07.07 0 00-.073.034c-.211.375-.444.864-.608 1.249a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.249.077.077 0 00-.073-.034A19.74 19.74 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.1 13.1 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.099.245.198.372.292a.077.077 0 01-.006.127 12.3 12.3 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.84 19.84 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.42 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.334-.956 2.42-2.157 2.42zm7.975 0c-1.183 0-2.157-1.085-2.157-2.42 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.334-.946 2.42-2.157 2.42z"/>
      </svg>
    ),
  }
  return icons[name] || null
}
