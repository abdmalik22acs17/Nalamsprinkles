import type { ImgHTMLAttributes } from 'react'
import { siteConfig } from '../../config/siteConfig'

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> & {
  alt?: string
}

export default function BrandLogo({ alt = `${siteConfig.brandName} logo`, ...props }: Props) {
  return <img src={siteConfig.logo} alt={alt} {...props} />
}
