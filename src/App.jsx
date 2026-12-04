import useLenis from './lib/useLenis'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BestSellers from './components/BestSellers'
import OfferGallery from './components/OfferGallery'
import MoodSelector from './components/MoodSelector'
import Testimonial from './components/Testimonial'
import Reviews from './components/Reviews'
import PromoOffers from './components/PromoOffers'
import Footer from './components/Footer'
import OfferMarquee from './components/OfferMarquee'
import CartDrawer from './components/CartDrawer'
import QuickView from './components/QuickView'
import Toast from './components/Toast'
import MobileBuyBar from './components/MobileBuyBar'
import ScentNotes from './components/ScentNotes'
import ScentQuiz from './components/ScentQuiz'

function App() {
  useLenis()

  return (
    <>
      <Loader />
      <Navbar />
      <Hero />
      <BestSellers />
      <OfferGallery />
      <ScentNotes />
      <MoodSelector />
      <ScentQuiz />
      <Testimonial />
      <Reviews />
      <PromoOffers />
      <Footer />
      <OfferMarquee />
      <MobileBuyBar />
      <CartDrawer />
      <QuickView />
      <Toast />
    </>
  )
}

export default App
