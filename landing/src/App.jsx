import ActivitySection from './components/ActivitySection.jsx'
import AudienceSection from './components/AudienceSection.jsx'
import DoctorsSection from './components/DoctorsSection.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import HeroSection from './components/HeroSection.jsx'
import ImageCardsHero from './components/ImageCardsHero.jsx'
import ModulesSection from './components/ModulesSection.jsx'
import SpecialtySection from './components/SpecialtySection.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <SpecialtySection />
        <ImageCardsHero />
        <ModulesSection />
        <DoctorsSection />
        <ActivitySection />
        <AudienceSection />
      </main>
      <Footer />
    </>
  )
}
