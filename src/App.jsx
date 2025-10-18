import PageLayout from './components/layout/PageLayout'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import CaseStudies from './components/sections/CaseStudies'
import CaseStudyShowreel from './components/sections/CaseStudyShowreel'
import Skills from './components/sections/Skills'
import Experience from './components/sections/Experience'
import Contact from './components/sections/Contact'
import Footer from './components/sections/Footer'

function App() {
  return (
    <PageLayout>
      <Hero />
      <About />
      <CaseStudyShowreel />
      <CaseStudies />
      <Skills />
      <Experience />
      <Contact />
      <Footer />
    </PageLayout>
  )
}

export default App
