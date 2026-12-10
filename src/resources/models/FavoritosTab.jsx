import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, Heart, ExternalLink, Search } from 'lucide-react';
import { alternarLike } from '../../services/anuncioService';

export default function FavoritosTab({ utilizador, favoritos, aCarregar, erro, onRemoverFavorito }) {
    const navigate = useNavigate();
    const [aRemoverId, setARemoverId] = useState(null);

    const handleRemoverFavorito = async (anuncio) => {
        if (!utilizador?.id || aRemoverId === anuncio.id) return;

        setARemoverId(anuncio.id);
        try {
            const resultado = await alternarLike(anuncio.id, utilizador.id);
            onRemoverFavorito(anuncio.id, resultado);
        } catch (err) {
            alert(err.message);
        } finally {
            setARemoverId(null);
        }
    };

    return (
        <div className="dash-panel">
            <div className="dash-panel-header">
                <div>
                    <h2>Anúncios Favoritos ({favoritos.length})</h2>
                    <p>Artigos que guardaste nos favoritos</p>
                </div>
                <button className="btn-novo-anuncio" onClick={() => navigate('/anuncios')}>
                    <Search size={18} />
                    <span>Explorar Anúncios</span>
                </button>
            </div>

            {aCarregar ? (
                <div className="dash-empty-box">A carregar os teus favoritos...</div>
            ) : erro ? (
                <div className="dash-empty-box">{erro}</div>
            ) : favoritos.length === 0 ? (
                <div className="dash-empty-box">
                    Ainda não guardaste nenhum anúncio nos favoritos. Explora os anúncios e clica no coração para os guardar aqui.
                </div>
            ) : (
                <div className="meus-anuncios-lista">
                    {favoritos.map((anuncio) => {
                        const estaARemover = aRemoverId === anuncio.id;

                        return (
                            <div key={anuncio.id} className="meu-anuncio-row">
                                <img
                                    src={anuncio.imagem || 'https://via.placeholder.com/120x90?text=Sem+Foto'}
                                    alt={anuncio.titulo}
                                    className="meu-anuncio-thumb"
                                />

                                <div className="meu-anuncio-info">
                                    <div className="meu-anuncio-top">
                                        <span className="meu-anuncio-cat">{anuncio.categoria}</span>
                                        <span className="meu-anuncio-stats">
                                            <Eye size={14} /> {anuncio.visualizacoes || 0} &nbsp;•&nbsp;
                                            <Heart size={14} /> {anuncio.likes || 0}
                                        </span>
                                    </div>
                                    <h3>{anuncio.titulo}</h3>
                                    <p className="meu-anuncio-desc">{anuncio.descricao}</p>
                                    <div className="favorito-bottom">
                                        <span className="meu-anuncio-preco">{anuncio.preco} €</span>
                                        {anuncio.vendedor && (
                                            <span className="favorito-vendedor">
                                                por{' '}
                                                {anuncio.autorUsername ? (
                                                    <Link to={`/utilizador/${anuncio.autorUsername}`}>{anuncio.vendedor}</Link>
                                                ) : (
                                                    anuncio.vendedor
                                                )}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="meu-anuncio-acoes">
                                    <button
                                        type="button"
                                        className="btn-remover-favorito"
                                        onClick={() => handleRemoverFavorito(anuncio)}
                                        disabled={estaARemover}
                                        title="Remover dos favoritos"
                                    >
                                        <Heart size={16} fill="#ef4444" />
                                        <span>{estaARemover ? 'A remover...' : 'Remover'}</span>
                                    </button>
                                    <button
                                        type="button"
                                        className="btn-gerir-ver"
                                        title="Ver página pública"
                                        onClick={() => navigate(`/anuncios/${anuncio.id}`)}
                                    >
                                        <ExternalLink size={16} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
