import { MessageCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '../../config/siteConfig'

export default function WhatsAppButton() {
  const { t } = useTranslation()
  if (!siteConfig.whatsapp) return null
  return <a className="floating-whatsapp" href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`} aria-label={t('common.whatsapp')}><MessageCircle size={22} /></a>
}
