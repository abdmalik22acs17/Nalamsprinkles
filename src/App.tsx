import Header from './components/common/Header'
import Footer from './components/common/Footer'
import ScrollToTop from './components/common/ScrollToTop'
import BackToTop from './components/common/BackToTop'
import WhatsAppButton from './components/common/WhatsAppButton'
import AppRoutes from './routes/AppRoutes'

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main><ScrollToTop /><AppRoutes /></main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  )
}
