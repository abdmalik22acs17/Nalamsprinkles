import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import ta from './locales/ta.json'

const saved = localStorage.getItem('nalam-language')
const language = saved === 'en' ? 'en' : 'ta'

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, ta: { translation: ta } },
  lng: language,
  fallbackLng: 'ta',
  interpolation: { escapeValue: false },
})

export default i18n
