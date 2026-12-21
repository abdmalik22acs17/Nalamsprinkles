import { Phone } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'

export default function ContactNumbers({ className = '' }: { className?: string }) {
  return (
    <div className={`contact-number-list ${className}`.trim()}>
      {siteConfig.phoneNumbers.map((phone) => (
        <a key={phone.href} href={phone.href}>
          <Phone size={16} aria-hidden="true" />
          <span>{phone.display}</span>
        </a>
      ))}
    </div>
  )
}
