import './App.css'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import BotaoContador from './components/BotaoContador.jsx'
import Prato from './components/Prato.jsx'
import Bebidas from './components/Bebidas.jsx'

function App() {
  return (
    <>
    <Header/>
    <div>
      <h1>Olá, Mundo React!</h1>
      <p>Editando o APP.jsx</p>
    </div>
  <div>
    <h2>Testando novos elementos</h2>
  </div>
  <BotaoContador/>
  <Prato/>
  <Bebidas/>
  <Footer/>
  </>
  )
}

export default App
