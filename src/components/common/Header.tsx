import { useEffect, useState } from 'react'
import { Menu, X, MessageCircle, Heart } from 'lucide-react'
import { NavLink, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '../../config/siteConfig'
import LanguageSwitcher from './LanguageSwitcher'
import { readStringList } from '../../utils/storage'
import BrandLogo from './BrandLogo'
import ContactNumbers from './ContactNumbers'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { t } = useTranslation()
  const favouriteCount = readStringList('nalam-favourites').length
  useEffect(() => { document.body.classList.toggle('menu-open', open); return () => document.body.classList.remove('menu-open') }, [open])
  const linkClass = ({ isActive }: { isActive: boolean }) => isActive ? 'nav-link active' : 'nav-link'
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand-logo" to="/" aria-label={siteConfig.brandName}>
          <BrandLogo />
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <NavLink to="/" end className={linkClass}>{t('nav.home')}</NavLink>
          <NavLink to="/products" className={linkClass}>{t('nav.products')}</NavLink>
          <NavLink to="/about" className={linkClass}>{t('nav.about')}</NavLink>
          <NavLink to="/contact" className={linkClass}>{t('nav.contact')}</NavLink>
        </nav>
        <div className="header-actions">
          <LanguageSwitcher />
          <Link className="header-favourite" to="/favourites" aria-label={t('common.favourites') || 'Favourites'}><Heart size={18} /><span>{favouriteCount}</span></Link>
          <ContactNumbers className="header-contact-numbers" />
          <a className="header-whatsapp" href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={18} /><span>{t('common.whatsapp')}</span></a>
          <button className="menu-button" type="button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <NavLink to="/" end onClick={() => setOpen(false)}>{t('nav.home')}</NavLink>
          <NavLink to="/products" onClick={() => setOpen(false)}>{t('nav.products')}</NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>{t('nav.about')}</NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)}>{t('nav.contact')}</NavLink>
          <ContactNumbers className="mobile-contact-numbers" />
        </nav>
      )}
    </header>
  )
}
