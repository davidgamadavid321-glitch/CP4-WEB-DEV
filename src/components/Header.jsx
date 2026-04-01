import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <section className="nav">
        <Link to="/">Home</Link>
        <Link to="/planos">Planos</Link>
        <Link to="/imc">Calculadora IMC</Link>
        <Link to="/contato">Contato</Link>
        <Link to="/sobre">Sobre nós</Link>
    </section>
  )
}

export default Header
