import Header from './components/Header'
import Hero from './components/Hero'
import Studio from './components/Studio'
import Typefaces from './components/Typefaces'
import Playground from './components/Playground'
import InUse from './components/InUse'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Studio />
        <Typefaces />
        <Playground />
        <InUse />
      </main>
      <Footer />
    </>
  )
}

export default App
