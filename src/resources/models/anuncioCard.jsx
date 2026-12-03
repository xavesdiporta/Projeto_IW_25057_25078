import { useNavigate } from 'react-router-dom';
import { Eye, Heart } from 'lucide-react';
import './anuncioCard.css';

export default function AnuncioCard({ anuncio }) {
    const navigate = useNavigate();

    return (
        <article
            className="anuncio-card"
            onClick={() => navigate(`/anuncios/${anuncio.id}`)}
        >
            <img
                src={anuncio.imagem}
                alt={anuncio.titulo}
                className="anuncio-img"
            />
            <div className="anuncio-info">
                <span className="anuncio-categoria">{anuncio.categoria}</span>
                <h3 className="anuncio-titulo">{anuncio.titulo}</h3>
                <p className="anuncio-preco">{anuncio.preco} €</p>
                <div className="anuncio-stats">
          <span className="stat-item">
            <Eye size={16} />
              {anuncio.visualizacoes}
          </span>
                    <span className="stat-item">
            <Heart size={16} />
                        {anuncio.likes}
          </span>
                </div>
            </div>
        </article>
    );
}