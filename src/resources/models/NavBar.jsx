import { Link } from 'react-router-dom';
import { LogIn, PlusCircle } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
    return (
        <header className="navbar">
            <div className="navbar-brand">
                <Link to="/" className="brand-link">
                    <h2>Classificados IPT</h2>
                </Link>
            </div>

            <nav className="navbar-actions">
                <Link to="/register" className="btn-auth">
                    <LogIn size={18} />
                    <span>Entrar / Registar</span>
                </Link>

                <Link to="/dashboard" className="btn-create">
                    <PlusCircle size={18} />
                    <span>Criar Anúncio</span>
                </Link>
            </nav>
        </header>
    );
}