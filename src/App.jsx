import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './resources/models/Navbar';
import Home from './resources/views/home';
import Register from './resources/views/Register';
import Login from './resources/views/Login';

function App() {
  return (
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />  
        </Routes>
      </BrowserRouter>
  );
}

export default App;