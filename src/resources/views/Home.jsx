import { useState } from 'react';
import { Search } from 'lucide-react';
import anunciosData from '../../assets/anuncios.json';
import AnuncioCard from '../models/AnuncioCard';
import './home.css';

export default function Home() {
    const [termoPesquisa, setTermoPesquisa] = useState('');
    const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todas');

    const anunciosFiltrados = anunciosData.filter((anuncio) => {
        const correspondeTexto = anuncio.titulo.toLowerCase().includes(termoPesquisa.toLowerCase());
        const correspondeCategoria = categoriaSelecionada === 'Todas' || anuncio.categoria === categoriaSelecionada;

        return correspondeTexto && correspondeCategoria;
    });

    return (
        <div className="home-container">
            <main className="main-content">
                {/* pesquisa e  filtros */}
                <section className="filters-bar">
                    <div className="search-wrapper">
                        <Search size={18} className="search-icon" />
                        <input type="text" className="search-input" placeholder="O que procura hoje? (ex: iPhone, Bicicleta...)"
                            value={termoPesquisa}
                            onChange={(e) => setTermoPesquisa(e.target.value)}/>
                    </div>

                    <select className="category-select" value={categoriaSelecionada}
                            onChange={(e) => setCategoriaSelecionada(e.target.value)}>
                        <option value="Todas">Todas as Categorias</option>
                        <option value="Eletrónica">Eletrónica</option>
                        <option value="Mobiliário">Mobiliário</option>
                        <option value="Desporto">Desporto</option>
                        <option value="Roupa">Roupa</option>
                    </select>
                </section>

                {/* grelha para os anuncios */}
                {anunciosFiltrados.length > 0 ? (
                    <section className="anuncios-grid">
                        {anunciosFiltrados.map((anuncio) => (
                            <AnuncioCard key={anuncio.id} anuncio={anuncio} />
                        ))}
                    </section>
                ) : (
                    <p className="sem-resultados">Nenhum anúncio encontrado com esses filtros.</p>
                )}
            </main>
        </div>
    );
}