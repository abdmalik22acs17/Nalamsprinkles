import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { Check, Share2, TriangleAlert, Minus, Plus, Copy } from 'lucide-react'
import { products } from '../data/products'
import ImageWithFallback from '../components/common/ImageWithFallback'
import ProductGrid from '../components/products/ProductGrid'
import FavouriteButton from '../components/products/FavouriteButton'
import ProductQRCode from '../components/products/ProductQRCode'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { readStringList, writeStringList } from '../utils/storage'
import { siteConfig } from '../config/siteConfig'
import ContactNumbers from '../components/common/ContactNumbers'

export default function ProductDetailsPage() {
  const { slug } = useParams()
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('en') ? 'en' : 'ta'
  const product = products.find((item) => item.slug === slug)
  const [selectedVariant, setSelectedVariant] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!product) return
    const history = readStringList('nalam-recent').filter((item) => item !== product.slug)
    writeStringList('nalam-recent', [product.slug, ...history].slice(0, 6))
  }, [product])

  useEffect(() => {
    if (!product) return
    setSelectedVariant(product.variants.find((variant) => variant.price !== null && variant.inStock !== false)?.id || product.variants[0]?.id || '')
  }, [product])

  if (!product) {
    return <section className="section container"><h1>{t('notFound.title')}</h1><Link className="button primary" to="/products">{t('common.products')}</Link></section>
  }

  const name = product.name[lang]
  const variant = product.variants.find((item) => item.id === selectedVariant)
  const productUrl = `${window.location.origin}/products/${product.slug}`
  const whatsapp = getWhatsAppUrl(name, lang, { weight: variant?.weight, quantity, productUrl })
  const related = products.filter((item) => item.category === product.category && item.slug !== product.slug).slice(0, 4)
  const recentIds = readStringList('nalam-recent').filter((item) => item !== product.slug)
  const recentlyViewed = recentIds.map((id) => products.find((item) => item.slug === id)).filter((item): item is typeof products[number] => Boolean(item)).slice(0, 6)

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: name, text: name, url: productUrl })
      else {
        await navigator.clipboard.writeText(productUrl)
        setToast(t('common.copy'))
      }
    } catch {
      setToast(lang === 'ta' ? 'பகிர முடியவில்லை' : 'Unable to share')
    }
  }

  const copyLink = async () => {
    await navigator.clipboard.writeText(productUrl)
    setToast(t('common.copy'))
  }

  const clearRecent = () => {
    writeStringList('nalam-recent', [])
    setToast(lang === 'ta' ? 'சமீபத்திய வரலாறு அழிக்கப்பட்டது' : 'Recently viewed history cleared')
  }

  return (
    <>
      <Helmet>
        <title>{name} | NALAM Sprinkles</title>
        <meta name="description" content={product.description[lang]} />
        <meta property="og:title" content={`${name} | NALAM Sprinkles`} />
        <meta property="og:description" content={product.description[lang]} />
        <meta property="og:image" content={product.image} />
        {siteConfig.websiteUrl && <link rel="canonical" href={`${siteConfig.websiteUrl.replace(/\/$/, '')}/products/${product.slug}`} />}
      </Helmet>
      <section className="detail-page">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb"><Link to="/">{t('nav.home')}</Link><span>/</span><Link to="/products">{t('nav.products')}</Link><span>/</span><span>{name}</span></nav>
          <div className="detail-main">
            <div className="detail-image"><ImageWithFallback src={product.image} alt={name} /></div>
            <div className="detail-summary">
              <div className="detail-heading-row"><span className="category-badge">{product.category}</span><FavouriteButton slug={product.slug} label={lang === 'ta' ? 'பிடித்தவை' : 'Favourite'} /></div>
              {product.badge && <span className="detail-badge">{product.badge[lang]}</span>}
              <h1>{name}</h1>
              {product.intendedAge && <p className="age-note">{product.intendedAge[lang]}</p>}
              <p className="detail-description">{product.description[lang]}</p>

              {variant?.price != null && <p className="detail-price">₹{variant.price.toLocaleString('en-IN')}</p>}
              {variant?.price == null && product.variants.length > 0 && <p className="detail-price">{lang === 'ta' ? 'விலை விவரத்திற்குத் தொடர்பு கொள்ளவும்' : 'Enquire for price'}</p>}

              {product.variants.length > 0 && (
                <div className="weight-selector"><span>{lang === 'ta' ? 'எடை' : 'Weight'}</span><div>
                  {product.variants.map((item) => <button type="button" key={item.id} className={selectedVariant === item.id ? 'active' : ''} disabled={item.inStock === false} onClick={() => setSelectedVariant(item.id)}>{item.weight}</button>)}
                </div></div>
              )}

              {variant && variant.inStock !== null && <p className={variant.inStock ? 'stock in' : 'stock out'}>{variant.inStock ? (lang === 'ta' ? 'கையிருப்பில் உள்ளது' : 'In stock') : (lang === 'ta' ? 'இப்போது கிடைக்கவில்லை' : 'Currently unavailable')}</p>}

              <div className="quantity-selector"><span>{lang === 'ta' ? 'எண்ணிக்கை' : 'Quantity'}</span><div><button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label={lang === 'ta' ? 'குறைக்க' : 'Decrease'}><Minus size={16} /></button><strong>{quantity}</strong><button type="button" onClick={() => setQuantity((value) => value + 1)} aria-label={lang === 'ta' ? 'அதிகரிக்க' : 'Increase'}><Plus size={16} /></button></div></div>

              {product.bestFor.length > 0 && <p className="best-for-detail"><strong>{lang === 'ta' ? 'பயன்படுத்த ஏற்றது:' : 'Best for:'}</strong> {product.bestFor.map((item) => item[lang]).join(', ')}</p>}

              <div className="detail-actions">
                {whatsapp && variant?.inStock !== false && <a className="button primary" href={whatsapp} target="_blank" rel="noreferrer">{t('common.whatsapp')}</a>}
                <button type="button" className="button secondary" onClick={share}><Share2 size={18} />{t('common.share')}</button>
                <button type="button" className="button secondary" onClick={copyLink}><Copy size={18} />{lang === 'ta' ? 'இணைப்பை நகலெடு' : 'Copy link'}</button>
              </div>
              <ContactNumbers className="product-contact-numbers" />
              <ProductQRCode slug={product.slug} />
            </div>
          </div>

          <div className="detail-content">
            {product.ingredients.length > 0 && <section><h2>{t('common.ingredients')}</h2><div className="ingredient-chips">{product.ingredients.map((ingredient) => <span key={ingredient[lang]}>{ingredient[lang]}</span>)}</div></section>}
            {product.howToUse.length > 0 && <section><h2>{t('common.howToUse')}</h2><ol className="steps">{product.howToUse.map((step, index) => <li key={step[lang]}><span>{index + 1}</span><p>{step[lang]}</p></li>)}</ol></section>}
            {product.benefits.length > 0 && <section><h2>{t('common.benefits')}</h2><ul className="benefit-list">{product.benefits.map((benefit) => <li key={benefit[lang]}><Check size={18} /><span>{benefit[lang]}</span></li>)}</ul></section>}
            {product.storage && <section><h2>{t('common.storage')}</h2><p>{product.storage[lang]}</p></section>}
            {product.shelfLife && <section><h2>{lang === 'ta' ? 'காலாவதி விவரம்' : 'Shelf Life'}</h2><p>{product.shelfLife[lang]}</p></section>}
            {product.allergy && <section className="allergy-box"><h2><TriangleAlert size={20} />{t('common.allergy')}</h2><p>{product.allergy[lang]}</p></section>}
          </div>

          {related.length > 0 && <section className="related-section"><h2>{t('common.related')}</h2><ProductGrid products={related} /></section>}
          {recentlyViewed.length > 0 && <section className="related-section"><div className="recent-heading"><h2>{lang === 'ta' ? 'சமீபத்தில் பார்த்தவை' : 'Recently Viewed'}</h2><button type="button" onClick={clearRecent}>{lang === 'ta' ? 'வரலாற்றை அழி' : 'Clear history'}</button></div><ProductGrid products={recentlyViewed} /></section>}
        </div>
      </section>
      {whatsapp && variant?.inStock !== false && <a className="sticky-whatsapp" href={whatsapp} target="_blank" rel="noreferrer">{t('common.whatsapp')}</a>}
      {toast && <div className="toast" role="status">{toast}<button type="button" onClick={() => setToast('')}>×</button></div>}
    </>
  )
}
