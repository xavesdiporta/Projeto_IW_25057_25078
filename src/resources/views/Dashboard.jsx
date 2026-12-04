import {useState} from "react";
import {Package, Heart, MessageSquare, Plus, User} from 'lucide-react';
import {useAuth} from "../Context/AuthContext.jsx";
import {useNavigate} from "react-router-dom";
import './Dashboard.css';

export default function Dashboard() {
    const{utilizador} = useAuth();
    const[abaAtiva, setAbaAtiva] = useState('anuncios');
    const navigate = useNavigate();

    return  (
        <div className="dashboard-wrapper">
            <div className="dashboard-layout-sidebar">
                <aside className="dash-sidebar">
                    <div className="dash-user-card">
                        <div className="dash-avatar">
                            <User size="24"/>
                        </div>
                        <div>
                            <strong>{utilizador?.nome}</strong>
                            <span>@{utilizador?.username}</span>
                        </div>
                    </div>

                    <nav className="dash-nav">
                        <button type="button" className={`dash-nav-item ${abaAtiva === 'anuncios' ? 'active' : ''}`}
                                onClick={() => setAbaAtiva('anuncios')}>
                            <Package size={19}/>
                            <span>Meus Anúncios</span>
                        </button>

                        <button type="button" className={`dash-nav-item ${abaAtiva === 'favoritos' ? 'active' : ''}`}
                                onClick={() => setAbaAtiva('favoritos')}>
                            <Heart size={19}/>
                            <span>Favoritos</span>
                        </button>

                        <button type="button" className={`dash-nav-item ${abaAtiva === 'mensagens' ? 'active' : ''}`}
                                onClick={() => setAbaAtiva('mensagens')}>
                            <MessageSquare size={19}/>
                            <span>Mensagens</span>
                        </button>
                    </nav>
                </aside>

                <section className="dash-content">
                    {abaAtiva === 'anuncios' && (
                        <div className="dash-panel">
                            <div className="dash-planel-header">
                                <div>
                                    <h2>Meus Anúncios</h2>
                                    <p>Gere os teus anúncios a vontade</p>
                                </div>
                                <button className="btn-novo-anuncio" onClick={() => navigate('/criar-anuncio')}>
                                    <Plus size={18}/>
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
                                    <h2>Mensagens Recebidas</h2>
                                    <p>Perguntas dos interessados nos teus anúncios</p>
                                </div>
                            </div>
                            <div className="dash-empty-box">
                                Aqui vão aparecer as mensagens associadas aos teus anúncios.
                            </div>
                        </div>
                    )}
                </section>
            </div>
        </div>
    )
}