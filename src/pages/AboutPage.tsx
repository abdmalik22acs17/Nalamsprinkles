import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { BookOpen, Target, Leaf, MapPin } from 'lucide-react'

export default function AboutPage() {
  const { t } = useTranslation()
  return (
    <>
      <Helmet><title>{t('about.heading')} | NALAM Sprinkles</title><meta name="description" content={t('about.p1')} /></Helmet>
      <section className="page-header"><div className="container"><span>NALAM SPRINKLES</span><h1>{t('about.heading')}</h1></div></section>
      <section className="section"><div className="container about-page-grid"><div><p className="lead">{t('about.p1')}</p><p>{t('about.p2')}</p><p>{t('about.p3')}</p><Link className="button primary" to="/products">{t('common.products')}</Link></div><div className="about-page-image"><img src="/images/banners/hero-fallback.svg" alt="Traditional homemade food" /></div></div></section>
      <section className="section about-values"><div className="container why-grid">
        {[{ icon: BookOpen, title: t('about.story') }, { icon: Target, title: t('about.mission') }, { icon: Leaf, title: t('about.culture') }, { icon: MapPin, title: t('about.made') }].map(({ icon: Icon, title }) => <article className="why-card" key={title}><Icon size={30} /><h3>{title}</h3></article>)}
      </div></section>
    </>
  )
}
