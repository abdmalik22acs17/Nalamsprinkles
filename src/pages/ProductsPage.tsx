import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { Search, X } from 'lucide-react'
import { products } from '../data/products'
import { categories } from '../data/categories'
import ProductGrid from '../components/products/ProductGrid'

export default function ProductsPage() {
  const { t, i18n } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = sessionStorage.getItem('nalam-category') || searchParams.get('category') || 'all'
  const [category, setCategory] = useState(initialCategory)
  const [search, setSearch] = useState(sessionStorage.getItem('nalam-search') || '')
  const lang = i18n.language.startsWith('en') ? 'en' : 'ta'

  const chooseCategory = (id: string) => {
    setCategory(id)
    sessionStorage.setItem('nalam-category', id)
    if (id === 'all') setSearchParams({})
    else setSearchParams({ category: id })
  }

  const changeSearch = (value: string) => {
    setSearch(value)
    sessionStorage.setItem('nalam-search', value)
  }

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = category === 'all' || product.category === category
      const haystack = [
        product.name.ta,
        product.name.en,
        product.category,
        ...product.ingredients.flatMap((ingredient) => [ingredient.ta, ingredient.en]),
      ].join(' ').toLowerCase()
      const matchesSearch = !query || haystack.includes(query)
      return matchesCategory && matchesSearch
    })
  }, [category, search])

  return (
    <>
      <Helmet><title>{t('common.products')} | NALAM Sprinkles</title><meta name="description" content="Browse all NALAM Sprinkles traditional food powders and mixes." /></Helmet>
      <section className="page-header"><div className="container"><span>11 {lang === 'ta' ? 'தயாரிப்புகள்' : 'Products'}</span><h1>{t('common.products')}</h1></div></section>
      <section className="section products-section">
        <div className="container">
          <div className="product-tools">
            <div className="search-box"><Search size={20} /><input value={search} onChange={(event) => changeSearch(event.target.value)} placeholder={t('common.search')} aria-label={t('common.search')} />{search && <button type="button" onClick={() => changeSearch('')} aria-label={t('common.clear')}><X size={18} /></button>}</div>
            <div className="category-scroller" role="list">
              {categories.map((item) => <button key={item.id} type="button" role="listitem" className={category === item.id ? 'active' : ''} onClick={() => chooseCategory(item.id)}>{item[lang]}</button>)}
            </div>
          </div>
          {filtered.length ? <ProductGrid products={filtered} /> : <div className="empty-state"><Search size={38} /><h2>{t('common.noResults')}</h2><p>{t('common.noResultsHint')}</p><button className="button primary" type="button" onClick={() => { changeSearch(''); chooseCategory('all') }}>{t('common.clear')}</button></div>}
        </div>
      </section>
    </>
  )
}
