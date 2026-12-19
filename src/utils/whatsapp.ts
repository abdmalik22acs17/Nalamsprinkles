import { siteConfig } from '../config/siteConfig'

export function getWhatsAppUrl(
  productName: string,
  language: string,
  options?: { weight?: string; quantity?: number; productUrl?: string },
) {
  if (!siteConfig.whatsapp) return ''
  const quantity = options?.quantity && options.quantity > 0 ? options.quantity : 1
  const message = language === 'en'
    ? `Hello ${siteConfig.brandName},\n\nI am interested in purchasing the following product.\n\nProduct: ${productName}${options?.weight ? `\nWeight: ${options.weight}` : ''}\nQuantity: ${quantity}\n\nPlease share the price and delivery details.${options?.productUrl ? `\n${options.productUrl}` : ''}`
    : `வணக்கம் ${siteConfig.brandName},\n\nகீழ்க்கண்ட தயாரிப்பை வாங்க விரும்புகிறேன்.\n\nதயாரிப்பு: ${productName}${options?.weight ? `\nஎடை: ${options.weight}` : ''}\nஎண்ணிக்கை: ${quantity}\n\nவிலை மற்றும் டெலிவரி விவரங்களைத் தெரிவிக்கவும்.${options?.productUrl ? `\n${options.productUrl}` : ''}`
  return `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}
