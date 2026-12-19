import { Heart } from 'lucide-react'
import { useEffect, useState } from 'react'
import { readStringList, writeStringList } from '../../utils/storage'

export default function FavouriteButton({ slug, label }: { slug: string; label: string }) {
  const [active, setActive] = useState(() => readStringList('nalam-favourites').includes(slug))

  useEffect(() => {
    setActive(readStringList('nalam-favourites').includes(slug))
  }, [slug])

  const toggle = (event: React.MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()
    const current = readStringList('nalam-favourites')
    const next = current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]
    writeStringList('nalam-favourites', next)
    setActive(next.includes(slug))
  }

  return <button type="button" className={`favourite-button ${active ? 'active' : ''}`} onClick={toggle} aria-label={label} aria-pressed={active}><Heart size={19} fill={active ? 'currentColor' : 'none'} /></button>
}
