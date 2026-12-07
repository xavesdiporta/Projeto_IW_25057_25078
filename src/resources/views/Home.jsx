import { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, useMatch } from 'react-router-dom';
import { Search } from 'lucide-react';
import { obterAnuncios } from '../../services/anuncioService';
import CategoryFilter from '../models/CategoryFilter';
import { useAuth } from '../Context/AuthContext';
import './home.css';

export default function Home() {
    const [anuncios, setAnuncios] = useState([]);
    const [aCarregar, setACarregar] = useState(true);
    const [erro, setErro] = useState('');

    const [termoPesquisa, setTermoPesquisa] = useState('');
    const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todas');

    const { utilizador } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const dentroanuncio = useMatch('/anuncios/:id');

    useEffect(() => {
        let ativo = true;

        async function carregarAnuncios() {
            try {
                setACarregar(true);
                const lista = await obterAnuncios(utilizador?.id);
                if (ativo) {
                    setAnuncios(lista);
                }
            } catch (err) {
                if (ativo) {
                    setErro(err.message);
                }
            } finally {
                if (ativo) {
                    setACarregar(false);
                }
            }
        }

        carregarAnuncios();
        return () => {
            ativo = false;
        };
    }, [utilizador?.id]);

    // Mantém a lista em sincronia quando o detalhe muda likes ou views
    const atualizarAnuncio = (id, alteracoes) => {
        setAnuncios((lista) =>
            lista.map((a) => (a.id === id ? { ...a, ...alteracoes } : a))
        );
    };

    const handleSelecionarCategoria = (novaCategoria) => {
        setCategoriaSelecionada(novaCategoria);
        if (location.pathname !== '/anuncios') {
            navigate('/anuncios');
        }
    };

    const handlePesquisa = (e) => {
        setTermoPesquisa(e.target.value);
        if (location.pathname !== '/anuncios') {
            navigate('/anuncios');
        }
    };

    const anunciosFiltrados = anuncios.filter((anuncio) => {
        const correspondeTexto = (anuncio.titulo || '')
            .toLowerCase()
            .includes(termoPesquisa.toLowerCase());
        const correspondeCategoria =
            categoriaSelecionada === 'Todas' || anuncio.categoria === categoriaSelecionada;

        return correspondeTexto && correspondeCategoria;
    });

    return (
        <div className="home-container">
            <main className="main-content">
                <section className="filters-bar">
                    <div className="search-wrapper">
                        <Search size={18} className="search-icon" />
                        <input
                            type="text"
                            className="search-input"
                            placeholder="O que procura hoje? (ex: iPhone, Bicicleta...)"
                            value={termoPesquisa}
                            onChange={handlePesquisa}
                        />
                    </div>
                </section>

                {!dentroanuncio && (
                    <CategoryFilter
                        categoriaSelecionada={categoriaSelecionada}
                        onSelecionarCategoria={handleSelecionarCategoria}
                    />
                )}

                {aCarregar ? (
                    <div className="sem-resultados">A carregar anúncios...</div>
                ) : erro ? (
                    <div className="sem-resultados">{erro}</div>
                ) : (
                    <Outlet
                        context={{
                            anuncios,
                            atualizarAnuncio,
                            anunciosFiltrados,
                            categoriaSelecionada,
                            termoPesquisa,
                        }}
                    />
                )}
            </main>
        </div>
    );
}