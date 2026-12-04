import { useState } from 'react';
import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import { ArrowLeft, Heart, Eye, User, Send, ShieldCheck, Tag } from 'lucide-react';
import './AnuncioDetalhe.css';

export default function AnuncioDetalhe() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { anuncios } = useOutletContext();

    const anuncio = anuncios.find((a) => String(a.id) === String(id));

    const [gostou, setGostou] = useState(false);
    const [likesCount, setLikesCount] = useState(anuncio ? anuncio.likes : 0);
    const [mensagem, setMensagem] = useState('');
    const [mensagemEnviada, setMensagemEnviada] = useState(false);

    if (!anuncio) {
        return (
            <div className="sem-resultados">
                <p>Anúncio não encontrado.</p>
                <button className="btn-voltar" onClick={() => navigate('/anuncios')}>
                    Voltar aos anúncios
                </button>
            </div>
        );
    }

    const handleToggleLike = () => {
        setLikesCount((prev) => (gostou ? prev - 1 : prev + 1));
        setGostou(!gostou);
    };

    const handleEnviarMensagem = (e) => {
        e.preventDefault();
        if (!mensagem.trim()) return;
        setMensagemEnviada(true);
        setMensagem('');
    };

    return (
        <div className="detalhe-wrapper">
            <button className="btn-voltar" onClick={() => navigate(-1)}>
                <ArrowLeft size={18} />
                <span>Voltar aos resultados</span>
            </button>

            <div className="olx-layout">
                <div className="olx-main-col">
                    <div className="olx-image-box">
                        <img src={anuncio.imagem} alt={anuncio.titulo} />
                    </div>

                    <div className="olx-card">
                        <div className="olx-meta-top">
                            <span className="anuncio-categoria">
                                <Tag size={13} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                                    {anuncio.categoria}
                            </span>
                            <span className="olx-views">
                                <Eye size={16} /> {anuncio.visualizacoes || 0} visualizações
                            </span>
                        </div>

                        <h1 className="olx-title">{anuncio.titulo}</h1>

                        <div className="olx-description">
                            <h4>Descrição</h4>
                            <p>
                                {anuncio.descricao ||
                                    'Artigo em excelente estado de conservação. Entrega em mão na zona de Tomar ou envio por correio registado.'}
                            </p>
                        </div>
                    </div>
                </div>

                <aside className="olx-side-col">
                    <div className="olx-card olx-price-box">
                        <span className="olx-price-label">Preço</span>
                        <div className="olx-price-row">
                            <span className="olx-price">{anuncio.preco} €</span>
                            <button type="button" className={`btn-favorito ${gostou ? 'favorited' : ''}`}
                                onClick={handleToggleLike} title="Guardar nos favoritos">
                                <Heart size={20} fill={gostou ? '#ef4444' : 'none'} />
                                <span>{likesCount}</span>
                            </button>
                        </div>
                    </div>

                    <div className="olx-card">
                        <h4 className="side-heading">Vendedor</h4>
                        <div className="seller-info">
                            <div className="seller-avatar">
                                <User size={24} />
                            </div>
                            <div>
                                <strong>{anuncio.vendedor || `Utilizador IPT #${anuncio.userId}`}</strong>
                                <span className="seller-badge">
                                    <ShieldCheck size={14} /> Conta Verificada
                                </span>
                            </div>
                        </div>

                        <form onSubmit={handleEnviarMensagem} className="olx-msg-form">
                            <label>Enviar mensagem ao vendedor</label>
                            <textarea rows="3" placeholder="Olá, este artigo ainda está disponível?"
                                value={mensagem} onChange={(e) => setMensagem(e.target.value)} required/>
                            <button type="submit" className="btn-enviar-msg">
                                <Send size={16} />
                                <span>Enviar Mensagem</span>
                            </button>
                            {mensagemEnviada && (
                                <p className="msg-sucesso">Mensagem enviada com sucesso!</p>
                            )}
                        </form>
                    </div>
                </aside>
            </div>
        </div>
    );
}