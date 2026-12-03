import { useState } from 'react';
import {Outlet, useNavigate, useLocation, useMatch} from 'react-router-dom';
import { Search } from 'lucide-react';
import anunciosData from '../../assets/anuncios.json';
import CategoryFilter from '../models/CategoryFilter';
import './home.css';

export default function Home() {
    const [termoPesquisa, setTermoPesquisa] = useState('');
    const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todas');

    const navigate = useNavigate();
    const location = useLocation();
    const dentroanuncio = useMatch('/anuncios/:id')

    // Função de filtro por categoria e texto + mudança de URL para /anuncios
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

    const anunciosFiltrados = anunciosData.filter((anuncio) => {
        const correspondeTexto = anuncio.titulo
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
                        <input type="text" className="search-input" placeholder="O que procura hoje? (ex: iPhone, Bicicleta...)"
                               value={termoPesquisa} onChange={handlePesquisa}/>
                    </div>
                </section>
                {!dentroanuncio && (
                    <CategoryFilter categoriaSelecionada={categoriaSelecionada} onSelecionarCategoria={handleSelecionarCategoria}/>
                )}
                <Outlet context={{anuncios: anunciosData, anunciosFiltrados, categoriaSelecionada, termoPesquisa,}}/>
            </main>
        </div>
    );
}