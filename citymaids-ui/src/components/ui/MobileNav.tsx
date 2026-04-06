import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const tabs = [
  {
    label: 'Home',
    href: '/',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-primary-600' : 'text-slate-400'}`} fill={active ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 0 : 1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    label: 'Services',
    href: '/services',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-primary-600' : 'text-slate-400'}`} fill={active ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 0 : 1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    label: 'Book',
    href: '/booking',
    isCta: true,
    icon: (_active: boolean) => (
      <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: 'Pricing',
    href: '/pricing',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-primary-600' : 'text-slate-400'}`} fill={active ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 0 : 1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    label: 'Account',
    href: '/login',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-primary-600' : 'text-slate-400'}`} fill={active ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 0 : 1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
]

function useIsPWA() {
  const [isPWA, setIsPWA] = useState(false)

  useEffect(() => {
    // Check if running as installed PWA (standalone mode)
    const check = () => {
      const standalone = window.matchMedia('(display-mode: standalone)').matches
      // Also check iOS Safari standalone
      const iosStandalone = (window.navigator as Navigator & { standalone?: boolean }).standalone === true
      setIsPWA(standalone || iosStandalone)
    }

    check()

    // Listen for display mode changes
    const mq = window.matchMedia('(display-mode: standalone)')
    mq.addEventListener('change', check)
    return () => mq.removeEventListener('change', check)
  }, [])

  return isPWA
}

export default function MobileNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isPWA = useIsPWA()

  // Only show when running as installed PWA
  if (!isPWA) return null

  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href)
  const showBack = pathname !== '/'

  return (
    <>
      {/* Back button — top left on inner pages */}
      {showBack && (
        <button
          onClick={() => navigate(-1)}
          className="fixed top-4 left-4 z-40 flex items-center justify-center w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full shadow-md border border-slate-100 text-slate-600 active:scale-95 transition-transform"
          aria-label="Go back"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* Bottom navigation bar */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-100 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="flex items-center justify-around px-2 py-1">
          {tabs.map(tab => {
            const active = isActive(tab.href)
            if (tab.isCta) {
              return (
                <Link key={tab.href} to={tab.href}
                  className="flex flex-col items-center justify-center -mt-5">
                  <div className="w-14 h-14 rounded-full bg-primary-600 flex items-center justify-center shadow-blue active:scale-95 transition-transform">
                    {tab.icon(active)}
                  </div>
                  <span className="text-[10px] font-bold text-primary-600 mt-1">{tab.label}</span>
                </Link>
              )
            }
            return (
              <Link key={tab.href} to={tab.href}
                className="relative flex flex-col items-center justify-center py-2 px-3 min-w-0 flex-1 active:scale-95 transition-transform">
                {tab.icon(active)}
                <span className={`text-[10px] font-semibold mt-0.5 truncate ${active ? 'text-primary-600' : 'text-slate-400'}`}>
                  {tab.label}
                </span>
                {active && (
                  <span className="absolute bottom-0 w-1 h-1 rounded-full bg-primary-600" />
                )}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Spacer so content doesn't hide behind bottom nav */}
      <div className="h-20" />
    </>
  )
}
