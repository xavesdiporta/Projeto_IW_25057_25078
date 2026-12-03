import { useOutletContext } from 'react-router-dom';
import AnuncioCard from '../models/anuncioCard';

export default function AnunciosList() {
    const { anunciosFiltrados, categoriaSelecionada, termoPesquisa } = useOutletContext();

    return (
        <>
            <div className="results-header">
                <h3>
                    {categoriaSelecionada === 'Todas' && !termoPesquisa
                        ? 'Anúncios em Destaque'
                        : `Resultados encontrados (${anunciosFiltrados.length})`}
                </h3>
            </div>

            {anunciosFiltrados.length > 0 ? (
                <section className="anuncios-grid">
                    {anunciosFiltrados.map((anuncio) => (
                        <AnuncioCard key={anuncio.id} anuncio={anuncio} />
                    ))}
                </section>
            ) : (
                <p className="sem-resultados">Nenhum anúncio encontrado com esses filtros.</p>
            )}
        </>
    );
}