import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { Download } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'

export default function ProductQRCode({ slug }: { slug: string }) {
  const [dataUrl, setDataUrl] = useState('')
  const validUrl = /^https?:\/\//.test(siteConfig.websiteUrl) && !siteConfig.websiteUrl.includes('localhost')

  useEffect(() => {
    if (!validUrl) return
    QRCode.toDataURL(`${siteConfig.websiteUrl.replace(/\/$/, '')}/products/${slug}`, { width: 1024, margin: 2 })
      .then(setDataUrl)
      .catch(() => setDataUrl(''))
  }, [slug, validUrl])

  if (!validUrl) return null
  return (
    <div className="qr-block">
      {dataUrl && <img src={dataUrl} alt="Product QR code" width={160} height={160} />}
      {dataUrl && <a className="button secondary" href={dataUrl} download={`nalam-${slug}-qr.png`}><Download size={18} />PNG</a>}
    </div>
  )
}
