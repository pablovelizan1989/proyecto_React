import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Container from './components/Container'
import { PlayerProvider } from './context/Playercontext'
import { SearchProvider } from './context/SearchContext'
import ListaCanciones from './pages/ListaCanciones'
import DetalleCancion from './pages/DetalleCancion'
import CancionesPorCategoria from './pages/CancionesPorCategoria'
import Favoritos from './pages/Favoritos'
import NotFound from './pages/NotFound'
import Player from './components/Player'
import NuevaCancion from './pages/NuevaCancion'
import DetalleAlbum from './pages/DetalleAlbum'

function App() {
  return (
    <SearchProvider>
      <PlayerProvider>
        <Router>
          <Navbar />
          <Container>
            <Routes>
              <Route path="/" element={<ListaCanciones />} />
              <Route path="/favoritos" element={<Favoritos />} />
              <Route path="/category/:nombre" element={<CancionesPorCategoria />} />
              <Route path="/canciones/nueva" element={<NuevaCancion />} />
              <Route path="/album/:id" element={<DetalleAlbum />} />
              <Route path="/cancion/:id" element={<DetalleCancion />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Container>
          <Player />
        </Router>
      </PlayerProvider>
    </SearchProvider>
  )
}

export default App
