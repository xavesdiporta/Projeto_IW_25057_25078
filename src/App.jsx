import { BrowserRouter, Routes, Route } from 'react-router-dom';
//import { AuthProvider } from './context/AuthContext';
import Navbar from './resources/models/Navbar';
import Home from './resources/views/home';
import AnunciosList from './resources/views/AnunciosList';
import AnuncioDetalhe from './resources/views/AnuncioDetalhe';
import Register from './resources/views/Register';

function App() {
    return (
        //<AuthProvider>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />}>
                        <Route index element={<AnunciosList />} />
                        <Route path="anuncios" element={<AnunciosList />} />
                        <Route path="anuncios/:id" element={<AnuncioDetalhe />} />
                    </Route>
                    <Route path="/register" element={<Register />} />
                </Routes>
            </BrowserRouter>
        //</AuthProvider>
    );
}

export default App;