import { useEffect, useState, type ImgHTMLAttributes } from 'react'

type Props = ImgHTMLAttributes<HTMLImageElement> & { fallback?: string }

export default function ImageWithFallback({ fallback = '/images/products/fallback.svg', onError, ...props }: Props) {
  const [src, setSrc] = useState(props.src)
  useEffect(() => setSrc(props.src), [props.src])
  return (
    <img
      {...props}
      src={src}
      onError={(event) => {
        if (src !== fallback) setSrc(fallback)
        onError?.(event)
      }}
    />
  )
}
