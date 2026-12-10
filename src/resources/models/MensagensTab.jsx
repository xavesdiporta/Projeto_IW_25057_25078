import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, Tag } from 'lucide-react';
import { obterMensagensDoUtilizador, enviarMensagem } from '../../services/mensagensService';

export default function MensagensTab({ utilizador, anunciosDb }) {
    const navigate = useNavigate();
    const [mensagens, setMensagens] = useState([]);
    const [aCarregarMsgs, setACarregarMsgs] = useState(false);
    const [conversaAtivaKey, setConversaAtivaKey] = useState(null);
    const [novaMensagem, setNovaMensagem] = useState('');
    const [aEnviar, setAEnviar] = useState(false);

    const mensagensAreaRef = useRef(null);

    useEffect(() => {
        if (utilizador?.id) {
            carregarMensagens();
        }
    }, [utilizador]);

    const carregarMensagens = async () => {
        setACarregarMsgs(true);
        try {
            const listaMsgs = await obterMensagensDoUtilizador(utilizador.id);
            setMensagens(listaMsgs);
        } catch (err) {
            console.error(err);
        } finally {
            setACarregarMsgs(false);
        }
    };

    // Agrupar mensagens por (anuncioId + outroUtilizadorId)
    const conversasMap = {};
    const mensagensOrdenadas = [...mensagens].sort((a, b) => a.id - b.id);

    mensagensOrdenadas.forEach((msg) => {
        const souEmissor = Number(msg.emissorId) === Number(utilizador.id);
        const outroUserId = souEmissor ? Number(msg.donoId) : Number(msg.emissorId);
        const chave = `${msg.anuncioId}_${outroUserId}`;

        const anuncioInfo = anunciosDb.find((a) => Number(a.id) === Number(msg.anuncioId));

        if (!conversasMap[chave]) {
            const outroNome = !souEmissor
                ? msg.emissorNome
                : anuncioInfo?.vendedor || `Utilizador #${outroUserId}`;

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
            conversasMap[chave].outroNome = msg.emissorNome;
        }

        conversasMap[chave].mensagens.push(msg);
        conversasMap[chave].ultimaMensagem = msg;
    });

    const listaConversas = Object.values(conversasMap).sort(
        (a, b) => b.ultimaMensagem.id - a.ultimaMensagem.id
    );

    useEffect(() => {
        if (listaConversas.length > 0 && !conversaAtivaKey) {
            setConversaAtivaKey(listaConversas[0].key);
        }
    }, [listaConversas.length]);

    const conversaAtual = conversasMap[conversaAtivaKey] || null;

    useEffect(() => {
        const area = mensagensAreaRef.current;
        if (area) {
            area.scrollTop = area.scrollHeight;
        }
    }, [conversaAtivaKey, conversaAtual?.mensagens.length]);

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
            await carregarMensagens();
        } catch (err) {
            alert(err.message);
        } finally {
            setAEnviar(false);
        }
    };

    return (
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

                            <div className="chat-messages-area" ref={mensagensAreaRef}>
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
                            </div>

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
    );
}