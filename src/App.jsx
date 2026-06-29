import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import Home from './pages/Home'

function App() {
  return (
    <div className="bg-white text-body font-body antialiased">
      <Navbar />
      <Home />
      <Footer />
      <FloatingButtons />
    </div>
  )
}

export default App
