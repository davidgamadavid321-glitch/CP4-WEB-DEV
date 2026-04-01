import { BrowserRouter,Routes,Route } from "react-router-dom"
import Home from "./routes/Home"
import Contato from "./routes/Contato"
import Planos from "./routes/Planos"
import Imc from "./routes/Imc"
import Sobre from "./routes/Sobre"
import Header from "./components/Header"
import Footer from "./components/Footer"
const App = () => {
  return (
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/planos" element={<Planos />} />
        <Route path="/imc" element={<Imc />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
