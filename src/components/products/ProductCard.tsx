import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MessageCircle } from 'lucide-react'
import type { Product } from '../../types/product'
import ImageWithFallback from '../common/ImageWithFallback'
import FavouriteButton from './FavouriteButton'
import { getWhatsAppUrl } from '../../utils/whatsapp'

export default function ProductCard({ product }: { product: Product }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('en') ? 'en' : 'ta'
  const available = product.variants.filter((variant) => variant.price !== null)
  const lowest = available.length ? Math.min(...available.map((variant) => variant.price as number)) : null
  const whatsapp = getWhatsAppUrl(product.name[lang], lang, { productUrl: `${window.location.origin}/products/${product.slug}` })
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link className="product-image-link" to={`/products/${product.slug}`} aria-label={product.name[lang]}>
          <ImageWithFallback src={product.image} alt={product.name[lang]} loading="lazy" />
        </Link>
        <FavouriteButton slug={product.slug} label={lang === 'ta' ? 'பிடித்தவை' : 'Favourite'} />
      </div>
      <div className="product-card-body">
        {product.badge && <span className="product-badge">{product.badge[lang]}</span>}
        <span className="category-label">{product.category}</span>
        <Link to={`/products/${product.slug}`}><h3>{product.name[lang]}</h3></Link>
        <p>{product.description[lang]}</p>
        {product.bestFor.length > 0 && <p className="best-for"><strong>{lang === 'ta' ? 'பயன்படுத்த ஏற்றது:' : 'Best for:'}</strong> {product.bestFor.map((item) => item[lang]).join(', ')}</p>}
        {lowest !== null && <p className="price-start">{lang === 'ta' ? 'தொடக்கம்' : 'From'} ₹{lowest.toLocaleString('en-IN')}</p>}
        {product.variants.length > 0 && <div className="card-weights">{product.variants.map((variant) => <span key={variant.id}>{variant.weight}</span>)}</div>}
        <div className="card-actions">
          <Link className="text-link" to={`/products/${product.slug}`}>{t('common.view')} <span aria-hidden="true">→</span></Link>
          {whatsapp && <a className="card-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()} aria-label={t('common.whatsapp')}><MessageCircle size={17} /></a>}
        </div>
      </div>
    </article>
  )
}
