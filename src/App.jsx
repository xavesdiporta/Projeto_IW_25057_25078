import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './resources/models/NavBar';
import Home from './resources/views/home';
import Register from './resources/views/Register';
import Login from './resources/views/Login';
import { AuthProvider } from './resources/Context/AuthContext';

function App() {
  return (
      <BrowserRouter>
        <AuthProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />  
        </Routes>
        </AuthProvider>
      </BrowserRouter>
  );
}

export default App;