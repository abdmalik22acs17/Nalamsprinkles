import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'

export default function NotFoundPage() {
  const { t } = useTranslation()
  return <><Helmet><title>{t('notFound.title')} | NALAM Sprinkles</title></Helmet><section className="not-found"><div><span>404</span><h1>{t('notFound.title')}</h1><p>{t('notFound.text')}</p><Link className="button primary" to="/">{t('notFound.home')}</Link></div></section></>
}
