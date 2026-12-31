import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Hero, { Social } from './components/Hero'
import Light from './components/Light'
import Navigation from './components/Navigation'
import Projects from './components/Projects'
import Skills from './components/Skills'

export default function Home() {
  return (
    <>
      <Light />
      <Navigation>
        <Social />
      </Navigation>
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  )
}
