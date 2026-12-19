import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { Heart } from 'lucide-react'
import { products } from '../data/products'
import { readStringList, writeStringList } from '../utils/storage'
import ProductGrid from '../components/products/ProductGrid'

export default function FavouritesPage() {
  const { t, i18n } = useTranslation()
  const [ids, setIds] = useState(() => readStringList('nalam-favourites'))
  const lang = i18n.language.startsWith('en') ? 'en' : 'ta'
  const favourites = products.filter((product) => ids.includes(product.slug))

  useEffect(() => {
    const sync = () => setIds(readStringList('nalam-favourites'))
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  const clear = () => {
    writeStringList('nalam-favourites', [])
    setIds([])
  }

  return (
    <>
      <Helmet><title>{lang === 'ta' ? 'பிடித்தவை' : 'Favourites'} | NALAM Sprinkles</title></Helmet>
      <section className="page-header"><div className="container"><h1>{lang === 'ta' ? 'பிடித்த தயாரிப்புகள்' : 'Favourite Products'}</h1></div></section>
      <section className="section"><div className="container">
        {favourites.length ? <><button type="button" className="clear-history" onClick={clear}>{t('common.clear')}</button><ProductGrid products={favourites} /></> :
          <div className="empty-state"><Heart size={38} /><h2>{lang === 'ta' ? 'இன்னும் பிடித்தவை இல்லை' : 'No favourites yet'}</h2><p>{lang === 'ta' ? 'தயாரிப்புகளின் இதய சின்னத்தைத் தேர்வு செய்யுங்கள்.' : 'Tap the heart icon on a product you like.'}</p></div>}
      </div></section>
    </>
  )
}
