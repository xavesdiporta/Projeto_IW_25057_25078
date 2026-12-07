import { useState, useEffect } from "react";
import { useAuth } from "../Context/AuthContext.jsx";
import { obterAnuncios, obterCategorias } from "../../services/anuncioService";
import DashboardSidebar from "../models/DashboardSidebar.jsx";
import MeusAnunciosTab from "../models/MeusAnunciosTab.jsx";
import FavoritosTab from "../models/FavoritosTab.jsx";
import MensagensTab from "../models/MensagensTab.jsx";
import './Dashboard.css';

export default function Dashboard() {
    const { utilizador } = useAuth();
    const [abaAtiva, setAbaAtiva] = useState('anuncios');

    const [anunciosDb, setAnunciosDb] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [aCarregarAnuncios, setACarregarAnuncios] = useState(false);

    useEffect(() => {
        if (utilizador?.id) {
            carregarDadosBase();
        }
    }, [utilizador]);

    const carregarDadosBase = async () => {
        setACarregarAnuncios(true);
        try {
            const [listaAnuncios, listaCats] = await Promise.all([
                obterAnuncios(),
                obterCategorias().catch(() => [])
            ]);
            setAnunciosDb(listaAnuncios);
            setCategorias(listaCats);
        } catch (err) {
            console.error(err);
        } finally {
            setACarregarAnuncios(false);
        }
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

                    {abaAtiva === 'favoritos' && <FavoritosTab />}

                    {abaAtiva === 'mensagens' && (
                        <MensagensTab utilizador={utilizador} anunciosDb={anunciosDb}/>
                    )}
                </section>
            </div>
        </div>
    );
}