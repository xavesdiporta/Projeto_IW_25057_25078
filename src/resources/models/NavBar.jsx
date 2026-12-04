import { Link , useNavigate} from 'react-router-dom';
import { LogIn, PlusCircle, User, ChevronDown, LayoutDashboard, Heart, LogOut } from 'lucide-react';
import { useAuth } from '../Context/AuthContext';
import './Navbar.css';

export default function Navbar() {
    const {utilizador, logout} = useAuth();
    const navigate = useNavigate();
    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="navbar">
            <div className="navbar-brand">
                <Link to="/" className="brand-link">
                    <h2>Classificados IPT</h2>
                </Link>
            </div>

            <nav className="navbar-actions">
                {utilizador ? (
                    <div className="user-menu-wrapper">
                        <button type="button" className="btn-user-trigger">
                            <User size={18} />
                            <span>{utilizador.username}</span>
                            <ChevronDown size={16} className='chevron-icon' />
                        </button>

                        <div className="user-dropdown">
                            <div className="dropdown-header">
                                <div className="user-avatar">
                                    <User size={28} />
                                </div>
                                <div className="dropdown-user-info">
                                    <span className="dropdown-username">{utilizador.username}</span>
                                    {utilizador.nome && (
                                        <span className="dropdown-fullname">{utilizador.nome}</span>
                                    )}
                                </div>
                            </div>
                            <div className="dropdown-sections">
                                <Link to="/dashboard" className="dropdown-link">
                                    <LayoutDashboard size={16} />
                                    <span>Dashboard</span>
                                </Link>
                                <Link to="/favoritos" className="dropdown-link">
                                    <Heart size={16} />
                                    <span>Favoritos</span>
                                </Link>
                                <button type="button" className="dropdown-link" onClick={handleLogout}>
                                    <LogOut size={16} />
                                    <span>Terminar Sessão</span>
                                </button>
                            </div>
                            <div className="dropdown-divider" />
                        </div>
                    </div>
                ) : (
                <Link to="/register" className="btn-auth">
                    <LogIn size={18} />
                    <span>Entrar / Registar</span>
                </Link>
                )}

                <Link to="/criar-anuncio" className="btn-create">
                    <PlusCircle size={18} />
                    <span>Criar Anúncio</span>
                </Link>
            </nav>
        </header>
    );
}