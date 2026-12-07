import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Pencil, Eye, Heart, Save, X, ExternalLink } from 'lucide-react';
import { editarAnuncio } from '../../services/anuncioService';

export default function MeusAnunciosTab({utilizador, meusAnuncios, categorias, aCarregar, onAtualizarDados,}) {
    const navigate = useNavigate();
    const [anuncioEmEdicao, setAnuncioEmEdicao] = useState(null);
    const [formEdicao, setFormEdicao] = useState({
        titulo: '',
        preco: '',
        categoriaId: '',
        imagem: '',
        descricao: '',
    });
    const [aGuardarEdicao, setAGuardarEdicao] = useState(false);

    const iniciarEdicao = (anuncio) => {
        setAnuncioEmEdicao(anuncio.id);
        setFormEdicao({
            titulo: anuncio.titulo || '',
            preco: anuncio.preco ?? '',
            categoriaId: anuncio.categoriaId || (categorias[0]?.id ?? 1),
            imagem: anuncio.imagem || '',
            descricao: anuncio.descricao || '',
        });
    };

    const cancelarEdicao = () => setAnuncioEmEdicao(null);

    const handleGuardarEdicao = async (e) => {
        e.preventDefault();
        if (!anuncioEmEdicao || aGuardarEdicao) return;

        setAGuardarEdicao(true);
        try {
            await editarAnuncio(anuncioEmEdicao, {
                ...formEdicao,
                userId: utilizador.id,
            });
            setAnuncioEmEdicao(null);
            await onAtualizarDados();
        } catch (err) {
            alert(err.message);
        } finally {
            setAGuardarEdicao(false);
        }
    };

    return (
        <div className="dash-panel">
            <div className="dash-panel-header">
                <div>
                    <h2>Meus Anúncios ({meusAnuncios.length})</h2>
                    <p>Gere e edita os artigos que tens publicados</p>
                </div>
                <button className="btn-novo-anuncio" onClick={() => navigate('/criar-anuncio')}>
                    <Plus size={18} />
                    <span>Novo Anúncio</span>
                </button>
            </div>

            {aCarregar ? (
                <div className="dash-empty-box">A carregar os teus anúncios...</div>
            ) : meusAnuncios.length === 0 ? (
                <div className="dash-empty-box">
                    Ainda não publicaste nenhum anúncio. Clica em "Novo Anúncio" para começar.
                </div>
            ) : (
                <div className="meus-anuncios-lista">
                    {meusAnuncios.map((anuncio) => {
                        const estaAEditar = anuncioEmEdicao === anuncio.id;

                        return (
                            <div key={anuncio.id} className="meu-anuncio-row">
                                {!estaAEditar ? (
                                    <>
                                        <img src={anuncio.imagem || 'https://via.placeholder.com/120x90?text=Sem+Foto'} alt={anuncio.titulo} className="meu-anuncio-thumb"/>

                                        <div className="meu-anuncio-info">
                                            <div className="meu-anuncio-top">
                                                <span className="meu-anuncio-cat">{anuncio.categoria}</span>
                                                <span className="meu-anuncio-stats">
                                                    <Eye size={14} /> {anuncio.visualizacoes || 0} &nbsp;•&nbsp;
                                                    <Heart size={14} /> {anuncio.likes || 0}
                                                </span>
                                            </div>
                                            <h3>{anuncio.titulo}</h3>
                                            <p className="meu-anuncio-desc">{anuncio.descricao}</p>
                                            <span className="meu-anuncio-preco">{anuncio.preco} €</span>
                                        </div>

                                        <div className="meu-anuncio-acoes">
                                            <button type="button" className="btn-gerir-editar"
                                                onClick={() => iniciarEdicao(anuncio)}>
                                                <Pencil size={16} />
                                                <span>Editar</span>
                                            </button>
                                            <button type="button" className="btn-gerir-ver" title="Ver página pública"
                                                onClick={() => navigate(`/anuncios/${anuncio.id}`)}>
                                                <ExternalLink size={16} />
                                            </button>
                                        </div>
                                    </>
                                ) : (
                                    <form onSubmit={handleGuardarEdicao} className="form-editar-anuncio">
                                        <div className="form-editar-header">
                                            <strong>A editar: {anuncio.titulo}</strong>
                                            <button type="button" className="btn-fechar-edicao" onClick={cancelarEdicao}>
                                                <X size={18} />
                                            </button>
                                        </div>

                                        <div className="form-editar-grid">
                                            <div className="campo-edicao">
                                                <label>Título</label>
                                                <input type="text" value={formEdicao.titulo}
                                                    onChange={(e) => setFormEdicao({ ...formEdicao, titulo: e.target.value })} required/>
                                            </div>

                                            <div className="campo-edicao">
                                                <label>Preço (€)</label>
                                                <input type="number" step="0.01" min="0" value={formEdicao.preco}
                                                    onChange={(e) => setFormEdicao({ ...formEdicao, preco: e.target.value })} required/>
                                            </div>

                                            <div className="campo-edicao">
                                                <label>Categoria</label>
                                                <select value={formEdicao.categoriaId}
                                                    onChange={(e) => setFormEdicao({ ...formEdicao, categoriaId: e.target.value })}>
                                                    {categorias.map((c) => (
                                                        <option key={c.id} value={c.id}>{c.nome}</option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div className="campo-edicao">
                                                <label>URL da Imagem</label>
                                                <input type="url" value={formEdicao.imagem}
                                                    onChange={(e) => setFormEdicao({ ...formEdicao, imagem: e.target.value })}/>
                                            </div>
                                        </div>

                                        <div className="campo-edicao" style={{ marginTop: '0.75rem' }}>
                                            <label>Descrição</label>
                                            <textarea rows="3" value={formEdicao.descricao}
                                                onChange={(e) => setFormEdicao({ ...formEdicao, descricao: e.target.value })} required/>
                                        </div>

                                        <div className="form-editar-botoes">
                                            <button type="button" className="btn-cancelar-edicao" onClick={cancelarEdicao}>
                                                Cancelar
                                            </button>
                                            <button type="submit" className="btn-guardar-edicao" disabled={aGuardarEdicao}>
                                                <Save size={16} />
                                                <span>{aGuardarEdicao ? 'A guardar...' : 'Guardar Alterações'}</span>
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}