import { Helmet } from 'react-helmet-async'
import Header from './components/common/Header'
import Footer from './components/common/Footer'
import ScrollToTop from './components/common/ScrollToTop'
import BackToTop from './components/common/BackToTop'
import WhatsAppButton from './components/common/WhatsAppButton'
import AppRoutes from './routes/AppRoutes'
import { siteConfig } from './config/siteConfig'

export default function App() {
  const contactStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.brandName,
    contactPoint: siteConfig.phoneNumbers.map((phone) => ({
      '@type': 'ContactPoint',
      telephone: phone.display,
      contactType: 'customer service',
    })),
  }

  return (
    <div className="app-shell">
      <Helmet>
        <meta name="telephone" content={siteConfig.phoneNumbers.map((phone) => phone.display).join(', ')} />
        <script type="application/ld+json">{JSON.stringify(contactStructuredData)}</script>
      </Helmet>
      <Header />
      <main><ScrollToTop /><AppRoutes /></main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  )
}
