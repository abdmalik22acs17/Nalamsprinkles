import { MapPin, Mail, MessageCircle, Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { siteConfig } from '../config/siteConfig'
import ContactNumbers from '../components/common/ContactNumbers'

export default function ContactPage() {
  const { t } = useTranslation()
  return (
    <>
      <Helmet><title>{t('contact.heading')} | NALAM Sprinkles</title><meta name="description" content={t('contact.intro')} /></Helmet>
      <section className="page-header"><div className="container"><span>NALAM SPRINKLES</span><h1>{t('contact.heading')}</h1></div></section>
      <section className="section"><div className="container"><div className="contact-card"><div><span className="eyebrow">{t('contact.location')}</span><h2>{t('contact.intro')}</h2></div><div className="contact-options">
        <p><MapPin size={20} />{siteConfig.location}</p>
        <ContactNumbers className="page-contact-numbers" />
        {siteConfig.whatsapp && <a href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer"><MessageCircle size={20} />WhatsApp</a>}
        {siteConfig.email && <a href={`mailto:${siteConfig.email}`}><Mail size={20} />{siteConfig.email}</a>}
        {siteConfig.instagram && <a href={siteConfig.instagram} target="_blank" rel="noreferrer"><Globe size={20} />Instagram</a>}
      </div></div></div></section>
    </>
  )
}
