import { useState, useEffect } from "react";
import { Package, Heart, MessageSquare, Plus, User, Send, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { useAuth } from "../Context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { obterMensagensDoUtilizador, enviarMensagem } from "../../services/mensagensService";
import anunciosData from "../../assets/anuncios.json";
import './Dashboard.css';

export default function Dashboard() {
    const { utilizador } = useAuth();
    const [abaAtiva, setAbaAtiva] = useState('anuncios');
    const navigate = useNavigate();

    // Estados das Mensagens
    const [mensagens, setMensagens] = useState([]);
    const [aCarregarMsgs, setACarregarMsgs] = useState(false);
    const [respostaTexto, setRespostaTexto] = useState({});
    const [aResponderId, setAResponderId] = useState(null);

    useEffect(() => {
        if (abaAtiva === 'mensagens' && utilizador?.id) {
            carregarMensagens();
        }
    }, [abaAtiva, utilizador]);

    const carregarMensagens = async () => {
        setACarregarMsgs(true);
        try {
            const lista = await obterMensagensDoUtilizador(utilizador.id);
            setMensagens(lista);
        } catch (err) {
            console.error(err);
        } finally {
            setACarregarMsgs(false);
        }
    };

    const getTituloAnuncio = (anuncioId) => {
        const encontrado = anunciosData.find((a) => Number(a.id) === Number(anuncioId));
        return encontrado ? encontrado.titulo : `Anúncio #${anuncioId}`;
    };

    const handleResponder = async (msgOriginal) => {
        const texto = respostaTexto[msgOriginal.id];
        if (!texto || !texto.trim()) return;

        setAResponderId(msgOriginal.id);
        try {
            const destinatarioId =
                Number(msgOriginal.donoId) === Number(utilizador.id)
                    ? msgOriginal.emissorId
                    : msgOriginal.donoId;

            await enviarMensagem({
                anuncioId: msgOriginal.anuncioId,
                emissorId: utilizador.id,
                emissorNome: utilizador.nome,
                donoId: destinatarioId,
                texto: texto.trim(),
            });

            setRespostaTexto((prev) => ({ ...prev, [msgOriginal.id]: '' }));
            await carregarMensagens();
        } catch (err) {
            alert(err.message);
        } finally {
            setAResponderId(null);
        }
    };

    return (
        <div className="dashboard-wrapper">
            <div className="dashboard-layout-sidebar">
                <aside className="dash-sidebar">
                    <div className="dash-user-card">
                        <div className="dash-avatar">
                            <User size="24" />
                        </div>
                        <div>
                            <strong>{utilizador?.nome}</strong>
                            <span>@{utilizador?.username}</span>
                        </div>
                    </div>

                    <nav className="dash-nav">
                        <button type="button" className={`dash-nav-item ${abaAtiva === 'anuncios' ? 'active' : ''}`}
                            onClick={() => setAbaAtiva('anuncios')}>
                            <Package size={19} />
                            <span>Meus Anúncios</span>
                        </button>

                        <button type="button" className={`dash-nav-item ${abaAtiva === 'favoritos' ? 'active' : ''}`}
                            onClick={() => setAbaAtiva('favoritos')}>
                            <Heart size={19} />
                            <span>Favoritos</span>
                        </button>

                        <button type="button" className={`dash-nav-item ${abaAtiva === 'mensagens' ? 'active' : ''}`}
                            onClick={() => setAbaAtiva('mensagens')}>
                            <MessageSquare size={19} />
                            <span>Mensagens</span>
                        </button>
                    </nav>
                </aside>

                <section className="dash-content">
                    {abaAtiva === 'anuncios' && (
                        <div className="dash-panel">
                            <div className="dash-panel-header">
                                <div>
                                    <h2>Meus Anúncios</h2>
                                    <p>Gere os teus anúncios à vontade</p>
                                </div>
                                <button className="btn-novo-anuncio" onClick={() => navigate('/criar-anuncio')}>
                                    <Plus size={18} />
                                    <span>Novo Anúncio</span>
                                </button>
                            </div>
                            <div className="dash-empty-box">
                                Aqui irá aparecer a lista dos teus anúncios e o formulário de criação
                            </div>
                        </div>
                    )}

                    {abaAtiva === 'favoritos' && (
                        <div className="dash-panel">
                            <div className="dash-panel-header">
                                <div>
                                    <h2>Anúncios Favoritos</h2>
                                    <p>Artigos de outros utilizadores que guardaste</p>
                                </div>
                            </div>
                            <div className="dash-empty-box">
                                Aqui vão aparecer os anúncios guardados na tabela favoritos.
                            </div>
                        </div>
                    )}

                    {abaAtiva === 'mensagens' && (
                        <div className="dash-panel">
                            <div className="dash-panel-header">
                                <div>
                                    <h2>Mensagens</h2>
                                    <p>Conversas sobre os teus anúncios e artigos de interesse</p>
                                </div>
                            </div>

                            {aCarregarMsgs ? (
                                <div className="dash-empty-box">A carregar mensagens...</div>
                            ) : mensagens.length === 0 ? (
                                <div className="dash-empty-box">Ainda não tens mensagens recebidas ou enviadas.</div>
                            ) : (
                                <div className="mensagens-lista">
                                    {mensagens.map((msg) => {
                                        const recebida = Number(msg.donoId) === Number(utilizador.id);
                                        return (
                                            <div key={msg.id} className={`mensagem-card ${recebida ? 'msg-recebida' : 'msg-enviada'}`}>
                                                <div className="msg-card-top">
                                                    <span className={`msg-badge ${recebida ? 'badge-in' : 'badge-out'}`}>
                                                        {recebida ? (
                                                            <><ArrowDownLeft size={14} /> Recebida de {msg.emissorNome}</>
                                                        ) : (
                                                            <><ArrowUpRight size={14} /> Enviada por ti</>
                                                        )}
                                                    </span>
                                                    <span className="msg-data">{msg.data}</span>
                                                </div>

                                                <div className="msg-anuncio-ref">
                                                    Ref: <strong>{getTituloAnuncio(msg.anuncioId)}</strong>
                                                </div>

                                                <p className="msg-texto">{msg.texto}</p>

                                                <div className="msg-reply-box">
                                                    <input type="text" placeholder="Escrever resposta..." value={respostaTexto[msg.id] || ''}
                                                        onChange={(e) =>
                                                            setRespostaTexto((prev) => ({
                                                                ...prev,
                                                                [msg.id]: e.target.value,
                                                            }))
                                                        }
                                                    />
                                                    <button type="button" className="btn-reply" disabled={aResponderId === msg.id}
                                                        onClick={() => handleResponder(msg)}>
                                                        <Send size={15} />
                                                        <span>{aResponderId === msg.id ? '...' : 'Responder'}</span>
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}