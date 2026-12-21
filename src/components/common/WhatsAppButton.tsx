import { siteConfig } from '../../config/siteConfig'

export default function WhatsAppButton() {
  return (
    <a
      className="floating-whatsapp"
      href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      data-tooltip="Chat with us on WhatsApp"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M16.02 3.2A12.77 12.77 0 0 0 5.09 22.56L3.2 28.8l6.4-1.68A12.77 12.77 0 1 0 16.02 3.2Zm0 23.3h-.01a10.56 10.56 0 0 1-5.38-1.47l-.39-.23-3.8 1 1.02-3.7-.25-.4a10.55 10.55 0 0 1-1.63-5.66c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.52 3.12a10.57 10.57 0 0 1 3.12 7.53c0 5.86-4.77 10.64-10.64 10.64Zm5.84-7.97c-.32-.16-1.88-.93-2.17-1.04-.29-.11-.5-.16-.71.16-.21.31-.82 1.04-1 1.25-.18.21-.37.23-.68.08-.32-.16-1.34-.49-2.55-1.56-.95-.84-1.59-1.88-1.78-2.2-.19-.31-.02-.49.14-.65.14-.14.32-.37.47-.55.16-.18.21-.31.32-.52.11-.21.05-.39-.03-.55-.08-.16-.71-1.72-.97-2.35-.25-.62-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.39-.29.31-1.1 1.07-1.1 2.61 0 1.54 1.13 3.02 1.29 3.23.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.8.66.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37Z" />
      </svg>
      <span className="floating-whatsapp-tooltip">Chat with us on WhatsApp</span>
    </a>
  )
}
