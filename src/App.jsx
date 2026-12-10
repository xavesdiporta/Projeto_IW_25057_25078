import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './resources/models/NavBar';
import Home from './resources/views/Home';
import AnunciosList from './resources/views/AnunciosList';
import AnuncioDetalhe from './resources/views/AnuncioDetalhe';
import Register from './resources/views/Register';
import { AuthProvider } from './resources/Context/AuthContext';
import Login from './resources/views/Login';
import ProtectedRoute from './services/ProtectedRoute';
import Dashboard from './resources/views/Dashboard';
import CriarAnuncio from './resources/views/CriarAnuncio';
import Perfil from './resources/views/Perfil';
import EditarPerfil from './resources/views/EditarPerfil';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />}>
                        <Route index element={<AnunciosList />} />
                        <Route path="anuncios" element={<AnunciosList />} />
                        <Route path="anuncios/:id" element={<AnuncioDetalhe />} />
                    </Route>
                    <Route path="/criar-anuncio" element={<ProtectedRoute><CriarAnuncio /></ProtectedRoute>} />
                    <Route path="/utilizador/:username" element={<Perfil />} />
                    <Route path="/perfil/editar" element={<ProtectedRoute><EditarPerfil /></ProtectedRoute>} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}/>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;