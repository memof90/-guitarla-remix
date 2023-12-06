import Navegation from "./navegation"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="contenedor contenido">
        <Navegation />
        <p className="copyright">© {new Date().getFullYear()} Guitar-LA, Inc.</p>
      </div>
    </footer>
  )
}

export default Footer
