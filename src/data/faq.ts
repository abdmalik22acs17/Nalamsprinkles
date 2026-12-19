import type { BilingualText } from '../types/product'

export type FAQItem = { question: BilingualText; answer: BilingualText }

export const faqItems: FAQItem[] = [
  {
    question: { ta: 'எப்படி ஆர்டர் செய்வது?', en: 'How do I place an order?' },
    answer: { ta: 'WhatsApp மூலம் வேண்டிய தயாரிப்பு, எடை மற்றும் எண்ணிக்கையை அனுப்பவும்.', en: 'Send the product, weight and quantity you need through WhatsApp.' },
  },
  {
    question: { ta: 'எந்தெந்த அளவுகளில் தயாரிப்புகள் கிடைக்கும்?', en: 'Which weight options are available?' },
    answer: { ta: 'ஒவ்வொரு தயாரிப்பின் பக்கத்தில் தற்போதைக்கு ஏற்பாடாக உள்ள எடை விருப்பங்களைக் காணலாம்.', en: 'Available weight options are shown on each product page.' },
  },
  {
    question: { ta: 'குழந்தைகளுக்கான தயாரிப்புகள் உள்ளதா?', en: 'Are products available for babies?' },
    answer: { ta: 'நேந்திரம் பொடி ஆறு மாதங்கள் மற்றும் அதற்கு மேலுள்ள, துணை உணவுக்கு தயாரான குழந்தைகளுக்கான தகவல்களை வழங்குகிறது.', en: 'Nendran Banana Powder is described for babies aged six months and above who are ready for complementary foods.' },
  },
  {
    question: { ta: 'தயாரிப்புகளின் விலையை எப்படித் தெரிந்துகொள்வது?', en: 'How can I find the product price?' },
    answer: { ta: 'தயாரிப்பு பக்கத்தில் இருந்து WhatsApp மூலம் விலை விவரத்தை கேட்கலாம்.', en: 'Use the product page WhatsApp enquiry to ask for current price information.' },
  },
]
