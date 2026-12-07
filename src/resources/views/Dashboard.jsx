import { useState, useEffect, useRef } from "react";
import { Package, Heart, MessageSquare, Plus, User, Send, Tag } from 'lucide-react';
import { useAuth } from "../Context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { obterMensagensDoUtilizador, enviarMensagem } from "../../services/mensagensService";
import { obterAnuncios } from "../../services/anuncioService";
import './Dashboard.css';

export default function Dashboard() {
    const { utilizador } = useAuth();
    const [abaAtiva, setAbaAtiva] = useState('anuncios');
    const navigate = useNavigate();

    // Estados das Mensagens e Chat
    const [mensagens, setMensagens] = useState([]);
    const [anunciosDb, setAnunciosDb] = useState([]);
    const [aCarregarMsgs, setACarregarMsgs] = useState(false);
    const [conversaAtivaKey, setConversaAtivaKey] = useState(null);
    const [novaMensagem, setNovaMensagem] = useState('');
    const [aEnviar, setAEnviar] = useState(false);

    const fimChatRef = useRef(null);

    useEffect(() => {
        if (abaAtiva === 'mensagens' && utilizador?.id) {
            carregarDadosChat();
        }
    }, [abaAtiva, utilizador]);

    const carregarDadosChat = async () => {
        setACarregarMsgs(true);
        try {
            const [listaMsgs, listaAnuncios] = await Promise.all([
                obterMensagensDoUtilizador(utilizador.id),
                obterAnuncios().catch(() => [])
            ]);
            setMensagens(listaMsgs);
            setAnunciosDb(listaAnuncios);
        } catch (err) {
            console.error(err);
        } finally {
            setACarregarMsgs(false);
        }
    };

    // Agrupar mensagens por (anuncioId + outroUtilizadorId)
    const conversasMap = {};
    // Ordenar cronologicamente
    const mensagensOrdenadas = [...mensagens].sort((a, b) => a.id - b.id);

    mensagensOrdenadas.forEach((msg) => {
        const souEmissor = Number(msg.emissorId) === Number(utilizador.id);
        const outroUserId = souEmissor ? Number(msg.donoId) : Number(msg.emissorId);
        const chave = `${msg.anuncioId}_${outroUserId}`;

        const anuncioInfo = anunciosDb.find((a) => Number(a.id) === Number(msg.anuncioId));

        if (!conversasMap[chave]) {
            // Descobrir o nome da outra pessoa
            let outroNome = !souEmissor ? msg.emissorNome : (anuncioInfo?.vendedor || `Utilizador #${outroUserId}`);

            conversasMap[chave] = {
                key: chave,
                anuncioId: Number(msg.anuncioId),
                anuncioTitulo: anuncioInfo?.titulo || `Anúncio #${msg.anuncioId}`,
                anuncioImagem: anuncioInfo?.imagem || '',
                anuncioPreco: anuncioInfo?.preco,
                outroUserId,
                outroNome,
                mensagens: [],
                ultimaMensagem: msg,
            };
        } else if (!souEmissor && msg.emissorNome) {
            // Garante que usamos o nome real do interlocutor assim que ele envia algo
            conversasMap[chave].outroNome = msg.emissorNome;
        }

        conversasMap[chave].mensagens.push(msg);
        conversasMap[chave].ultimaMensagem = msg;
    });

    // Lista de conversas ordenada pela mensagem mais recente no topo
    const listaConversas = Object.values(conversasMap).sort(
        (a, b) => b.ultimaMensagem.id - a.ultimaMensagem.id
    );

    // Selecionar automaticamente a primeira conversa se nenhuma estiver selecionada
    useEffect(() => {
        if (listaConversas.length > 0 && !conversaAtivaKey) {
            setConversaAtivaKey(listaConversas[0].key);
        }
    }, [listaConversas.length]);

    const conversaAtual = conversasMap[conversaAtivaKey] || null;

    // Scroll automático para a última mensagem
    useEffect(() => {
        fimChatRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [conversaAtual?.mensagens.length]);

    const handleEnviarNoChat = async (e) => {
        e.preventDefault();
        if (!novaMensagem.trim() || !conversaAtual || aEnviar) return;

        setAEnviar(true);
        try {
            await enviarMensagem({
                anuncioId: conversaAtual.anuncioId,
                emissorId: utilizador.id,
                emissorNome: utilizador.nome,
                donoId: conversaAtual.outroUserId,
                texto: novaMensagem.trim(),
            });

            setNovaMensagem('');
            await carregarDadosChat();
        } catch (err) {
            alert(err.message);
        } finally {
            setAEnviar(false);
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
                        <div className="dash-panel chat-panel-wrapper">
                            <div className="dash-panel-header" style={{ marginBottom: '1rem' }}>
                                <div>
                                    <h2>Mensagens</h2>
                                    <p>Conversas sobre anúncios</p>
                                </div>
                            </div>

                            {aCarregarMsgs && listaConversas.length === 0 ? (
                                <div className="dash-empty-box">A carregar conversas...</div>
                            ) : listaConversas.length === 0 ? (
                                <div className="dash-empty-box">Ainda não tens conversas iniciadas.</div>
                            ) : (
                                <div className="olx-chat-container">
                                    <div className="chat-threads-list">
                                        {listaConversas.map((conv) => {
                                            const ativa = conv.key === conversaAtivaKey;
                                            const ultimaFoiMinha = Number(conv.ultimaMensagem.emissorId) === Number(utilizador.id);

                                            return (
                                                <button key={conv.key} type="button" className={`chat-thread-item ${ativa ? 'active' : ''}`}
                                                    onClick={() => setConversaAtivaKey(conv.key)}>
                                                    <div className="thread-avatar">
                                                        {conv.outroNome.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div className="thread-info">
                                                        <div className="thread-top">
                                                            <strong>{conv.outroNome}</strong>
                                                            <span>{conv.ultimaMensagem.data?.split(' ')[0]}</span>
                                                        </div>
                                                        <div className="thread-ad-title">
                                                            <Tag size={12} /> {conv.anuncioTitulo}
                                                        </div>
                                                        <p className="thread-preview">
                                                            {ultimaFoiMinha ? `Tu: ${conv.ultimaMensagem.texto}` : conv.ultimaMensagem.texto}
                                                        </p>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {conversaAtual && (
                                        <div className="chat-window">
                                            <div className="chat-window-header">
                                                <div className="chat-header-user">
                                                    <div className="thread-avatar small">
                                                        {conversaAtual.outroNome.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <strong>{conversaAtual.outroNome}</strong>
                                                        <div className="chat-ad-banner" title="Ver anúncio"
                                                            onClick={() => navigate(`/anuncios/${conversaAtual.anuncioId}`)}>
                                                            {conversaAtual.anuncioImagem && (
                                                                <img src={conversaAtual.anuncioImagem} alt="" />
                                                            )}
                                                            <span>{conversaAtual.anuncioTitulo}</span>
                                                            {conversaAtual.anuncioPreco !== undefined && (
                                                                <b> • {conversaAtual.anuncioPreco} €</b>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Área de balões */}
                                            <div className="chat-messages-area">
                                                {conversaAtual.mensagens.map((m) => {
                                                    const minha = Number(m.emissorId) === Number(utilizador.id);
                                                    return (
                                                        <div key={m.id} className={`chat-bubble-row ${minha ? 'mine' : 'theirs'}`}>
                                                            <div className="chat-bubble">
                                                                <p>{m.texto}</p>
                                                                <span className="chat-time">{m.data}</span>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                                <div ref={fimChatRef} />
                                            </div>

                                            {/* Input de envio no fundo */}
                                            <form onSubmit={handleEnviarNoChat} className="chat-input-bar">
                                                <input type="text" placeholder="Escreve uma mensagem..." value={novaMensagem}
                                                    onChange={(e) => setNovaMensagem(e.target.value)}/>
                                                <button type="submit" disabled={aEnviar || !novaMensagem.trim()}>
                                                    <Send size={18} />
                                                </button>
                                            </form>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}