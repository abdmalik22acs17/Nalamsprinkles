import { Globe, Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '../../config/siteConfig'
import { categories } from '../../data/categories'

export default function Footer() {
  const { t, i18n } = useTranslation()
  const [copyrightYear] = useState(() => new Date().getFullYear())
  const lang = i18n.language.startsWith('en') ? 'en' : 'ta'
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="footer-brand"><img src={siteConfig.logo} alt={siteConfig.brandName} /><span>{siteConfig.brandName}</span></Link>
          <p>{t('footer.tamilTagline')}</p>
          <p>{t('footer.tagline')}</p>
        </div>
        <div>
          <h3>{t('footer.quick')}</h3>
          <Link to="/">{t('nav.home')}</Link><Link to="/products">{t('nav.products')}</Link>
          <Link to="/about">{t('nav.about')}</Link><Link to="/contact">{t('nav.contact')}</Link>
        </div>
        <div>
          <h3>{t('footer.categories')}</h3>
          {categories.slice(1).map((category) => <Link key={category.id} to={`/products?category=${encodeURIComponent(category.id)}`}>{category[lang]}</Link>)}
        </div>
        <div>
          <h3>{t('common.location')}</h3>
          <p className="footer-contact"><MapPin size={18} />{siteConfig.location}</p>
          {siteConfig.phone && <a className="footer-contact" href={`tel:${siteConfig.phone}`}><Phone size={18} />{siteConfig.phone}</a>}
          {siteConfig.email && <a className="footer-contact" href={`mailto:${siteConfig.email}`}><Mail size={18} />{siteConfig.email}</a>}
          {siteConfig.instagram && <a className="footer-contact" href={siteConfig.instagram} target="_blank" rel="noreferrer"><Globe size={18} />Instagram</a>}
        </div>
      </div>
      <div className="container copyright">© {copyrightYear} {siteConfig.brandName}</div>
    </footer>
  )
}
