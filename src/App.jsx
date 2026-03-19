import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Topics from './components/Topics'
import NewsletterSignup from './components/NewsletterSignup'
import ConsultationBooking from './components/ConsultationBooking'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Topics />
        <NewsletterSignup />
        <ConsultationBooking />
      </main>
      <Footer />
    </>
  )
}
