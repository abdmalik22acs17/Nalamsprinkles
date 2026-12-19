import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { Home, Leaf, ChefHat, PackageCheck, CookingPot, HeartHandshake, MapPin } from 'lucide-react'
import ProductGrid from '../components/products/ProductGrid'
import { products } from '../data/products'
import { readStringList } from '../utils/storage'
import { faqItems } from '../data/faq'

const icons = [Home, Leaf, ChefHat, CookingPot, HeartHandshake, MapPin]

export default function HomePage() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('en') ? 'en' : 'ta'
  const recentIds = readStringList('nalam-recent')
  const recentlyViewed = recentIds.map((id) => products.find((product) => product.slug === id)).filter((item): item is typeof products[number] => Boolean(item)).slice(0, 6)
  const scrollToProducts = () => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  return (
    <>
      <Helmet><title>NALAM Sprinkles | Traditional Homemade Foods</title><meta name="description" content="Explore traditional homemade food powders and health mixes from NALAM Sprinkles, Tirunelveli." /></Helmet>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">NALAM SPRINKLES · TIRUNELVELI</span>
            <h1>{t('hero.heading')}</h1>
            <p>{t('hero.description')}</p>
            <div className="hero-actions">
              <button type="button" className="button primary" onClick={scrollToProducts}>{t('hero.explore')}</button>
              <Link className="button secondary" to="/contact">{t('hero.contact')}</Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-halo" />
            <img src="/images/banners/hero-fallback.svg" alt="Traditional food bowls and natural ingredients" />
          </div>
        </div>
      </section>
      <section className="section" id="products">
        <div className="container">
          <div className="section-heading"><span>{t('common.products')}</span><h2>{t('common.products')}</h2></div>
          <ProductGrid products={products} />
        </div>
      </section>
      {recentlyViewed.length > 0 && <section className="section recently-section"><div className="container"><div className="section-heading"><span>{lang === 'ta' ? 'சமீபத்தில் பார்த்தவை' : 'Recently Viewed'}</span><h2>{lang === 'ta' ? 'திரும்பப் பாருங்கள்' : 'Take another look'}</h2></div><ProductGrid products={recentlyViewed} /></div></section>}
      <section className="section why-section">
        <div className="container">
          <div className="section-heading"><span>NALAM</span><h2>{t('why.title')}</h2></div>
          <div className="why-grid">
            {(t('why.items', { returnObjects: true }) as Array<{ title: string; text: string }>).map((item, index) => {
              const Icon = icons[index] || PackageCheck
              return <article className="why-card" key={item.title}><Icon size={28} /><h3>{item.title}</h3><p>{item.text}</p></article>
            })}
          </div>
        </div>
      </section>
      <section className="section about-preview">
        <div className="container about-preview-grid">
          <div className="about-preview-image"><img src="/images/banners/hero-fallback.svg" alt="NALAM Sprinkles traditional food" loading="lazy" /></div>
          <div><span className="eyebrow">{t('about.heading')}</span><h2>{t('about.p1')}</h2><p>{t('about.p2')}</p><Link className="button primary" to="/about">{t('common.readMore')}</Link></div>
        </div>
      </section>
      {faqItems.length > 0 && <section className="section faq-section"><div className="container faq-container"><div className="section-heading"><span>FAQ</span><h2>{lang === 'ta' ? 'அடிக்கடி கேட்கப்படும் கேள்விகள்' : 'Frequently Asked Questions'}</h2></div>{faqItems.map((item) => <details className="faq-item" key={item.question.en}><summary>{item.question[lang]}</summary><p>{item.answer[lang]}</p></details>)}</div></section>}
      <section className="section contact-preview">
        <div className="container contact-banner"><div><span className="eyebrow">{t('contact.heading')}</span><h2>{t('contact.location')}</h2></div><Link className="button secondary" to="/contact">{t('common.contact')}</Link></div>
      </section>
    </>
  )
}
