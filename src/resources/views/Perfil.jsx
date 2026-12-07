import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { useAuth } from '../Context/AuthContext';
import { obterPerfil } from '../../services/perfilService';
import Avatar from '../models/Avatar';
import './Perfil.css';

// O lucide-react não traz ícones de marcas, por isso o do Instagram é um SVG simples
function IconeInstagram() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
        </svg>
    );
}

export default function Perfil() {
    const { username } = useParams();
    const { utilizador } = useAuth();

    const [perfil, setPerfil] = useState(null);
    const [erro, setErro] = useState('');

    useEffect(() => {
        let ativo = true;

        obterPerfil(username, utilizador?.id)
            .then((dados) => ativo && setPerfil(dados))
            .catch((err) => ativo && setErro(err.message));

        return () => {
            ativo = false;
        };
    }, [username, utilizador?.id]);

    // Evita mostrar o perfil anterior enquanto carrega outro
    const atual = perfil && perfil.username.toLowerCase() === username.toLowerCase();

    if (erro) return <div className="sem-resultados">{erro}</div>;
    if (!atual) return <div className="sem-resultados">A carregar perfil...</div>;

    const eOProprio = utilizador?.username?.toLowerCase() === perfil.username.toLowerCase();

    return (
        <div className="perfil-wrapper">
            <div className="perfil-card">
                <div className="perfil-topo">
                    <Avatar foto={perfil.foto} nome={perfil.nome} size={88} />
                    <div>
                        <h2>{perfil.nome}</h2>
                        <span className="perfil-username">@{perfil.username}</span>
                    </div>
                </div>

                {perfil.curso && (
                    <span className="perfil-curso">
                        <GraduationCap size={16} /> {perfil.curso}
                    </span>
                )}

                {perfil.bio && <p className="perfil-bio">{perfil.bio}</p>}

                {perfil.contacto && (
                    <p className="perfil-contacto">
                        <a href={`https://instagram.com/${perfil.contacto}`} target="_blank"
                            rel="noopener noreferrer" className="link-instagram">
                            <IconeInstagram /> @{perfil.contacto}
                        </a>
                        {eOProprio && !perfil.contactoVisivel && ' (só tu vês isto)'}
                    </p>
                )}

                {eOProprio && (
                    <div className="perfil-acoes">
                        <Link to="/perfil/editar" className="btn-editar-perfil">
                            Editar perfil
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
