import { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import WhatsAppButton from '../ui/WhatsAppButton'
import LeadPopup from '../ui/LeadPopup'
import PWAInstallPrompt from '../ui/PWAInstallPrompt'
import MobileNav from '../ui/MobileNav'

export default function MainLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      {!isHome && <div className="h-16" />}
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
      <LeadPopup />
      <PWAInstallPrompt />
      <MobileNav />
    </div>
  )
}
