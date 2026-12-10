import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";
import { obterAnuncios, obterCategorias, obterFavoritos } from "../../services/anuncioService";
import DashboardSidebar from "../models/DashboardSidebar.jsx";
import MeusAnunciosTab from "../models/MeusAnunciosTab.jsx";
import FavoritosTab from "../models/FavoritosTab.jsx";
import MensagensTab from "../models/MensagensTab.jsx";
import './Dashboard.css';

const ABAS_VALIDAS = ['anuncios', 'favoritos', 'mensagens'];

export default function Dashboard() {
    const { utilizador } = useAuth();
    const [searchParams, setSearchParams] = useSearchParams();
    const tabParam = searchParams.get('tab');
    const abaAtiva = ABAS_VALIDAS.includes(tabParam) ? tabParam : 'anuncios';

    const setAbaAtiva = (novaAba) => {
        if (novaAba === 'anuncios') {
            setSearchParams({});
        } else {
            setSearchParams({ tab: novaAba });
        }
    };

    const userId = utilizador?.id;

    const [anunciosDb, setAnunciosDb] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [favoritos, setFavoritos] = useState([]);
    const [erroFavoritos, setErroFavoritos] = useState('');
    const [aCarregarAnuncios, setACarregarAnuncios] = useState(Boolean(userId));

    const buscarDadosBase = (id) =>
        Promise.all([
            obterAnuncios(id),
            obterCategorias().catch(() => []),
            obterFavoritos(id)
                .then((anuncios) => ({ anuncios, erro: '' }))
                .catch((err) => ({ anuncios: [], erro: err.message }))
        ]);

    const carregarDadosBase = async () => {
        if (!userId) return;
        setACarregarAnuncios(true);
        try {
            const [listaAnuncios, listaCats, resFavoritos] = await buscarDadosBase(userId);
            setAnunciosDb(listaAnuncios);
            setCategorias(listaCats);
            setFavoritos(resFavoritos.anuncios);
            setErroFavoritos(resFavoritos.erro);
        } catch (err) {
            console.error(err);
        } finally {
            setACarregarAnuncios(false);
        }
    };

    useEffect(() => {
        if (!userId) return;
        let ativo = true;

        buscarDadosBase(userId)
            .then(([listaAnuncios, listaCats, resFavoritos]) => {
                if (!ativo) return;
                setAnunciosDb(listaAnuncios);
                setCategorias(listaCats);
                setFavoritos(resFavoritos.anuncios);
                setErroFavoritos(resFavoritos.erro);
            })
            .catch((err) => console.error(err))
            .finally(() => {
                if (ativo) setACarregarAnuncios(false);
            });

        return () => {
            ativo = false;
        };
    }, [userId]);

    const handleRemoverFavorito = (anuncioId, { likes, gostou }) => {
        if (!gostou) {
            setFavoritos((lista) => lista.filter((a) => a.id !== anuncioId));
        }
        setAnunciosDb((lista) =>
            lista.map((a) => (a.id === anuncioId ? { ...a, likes, gostou } : a))
        );
    };

    const meusAnuncios = anunciosDb.filter(
        (a) => Number(a.userId) === Number(utilizador?.id)
    );

    return (
        <div className="dashboard-wrapper">
            <div className="dashboard-layout-sidebar">
                <DashboardSidebar utilizador={utilizador} abaAtiva={abaAtiva} setAbaAtiva={setAbaAtiva}/>

                <section className="dash-content">
                    {abaAtiva === 'anuncios' && (
                        <MeusAnunciosTab utilizador={utilizador} meusAnuncios={meusAnuncios} categorias={categorias} aCarregar={aCarregarAnuncios} onAtualizarDados={carregarDadosBase}/>
                    )}

                    {abaAtiva === 'favoritos' && (
                        <FavoritosTab utilizador={utilizador} favoritos={favoritos} aCarregar={aCarregarAnuncios} erro={erroFavoritos} onRemoverFavorito={handleRemoverFavorito}/>
                    )}

                    {abaAtiva === 'mensagens' && (
                        <MensagensTab utilizador={utilizador} anunciosDb={anunciosDb}/>
                    )}
                </section>
            </div>
        </div>
    );
}