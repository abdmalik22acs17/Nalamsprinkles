import { useTranslation } from 'react-i18next'

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const changeLanguage = (language: 'ta' | 'en') => {
    i18n.changeLanguage(language)
    localStorage.setItem('nalam-language', language)
    document.documentElement.lang = language
  }
  return (
    <div className="language-switcher" aria-label="Language">
      <button className={i18n.language === 'ta' ? 'active' : ''} onClick={() => changeLanguage('ta')}>தமிழ்</button>
      <span aria-hidden="true">|</span>
      <button className={i18n.language === 'en' ? 'active' : ''} onClick={() => changeLanguage('en')}>English</button>
    </div>
  )
}
