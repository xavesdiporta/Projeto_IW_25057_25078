import { Package, Heart, MessageSquare, User } from 'lucide-react';

export default function DashboardSidebar({ utilizador, abaAtiva, setAbaAtiva }) {
    return (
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
    );
}