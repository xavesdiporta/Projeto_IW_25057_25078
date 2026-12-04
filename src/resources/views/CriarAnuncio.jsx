import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Tag,
    Euro,
    Layers,
    Image as ImageIcon,
    FileText,
    CheckCircle2,
    AlertCircle,
    PlusCircle,
} from 'lucide-react';
import { useAuth } from '../Context/AuthContext';
import { criarAnuncio, obterCategorias } from '../../services/anuncioService';
import './CriarAnuncio.css';

const CATEGORIAS_FALLBACK = [
    { id: 2, nome: 'Eletrónica' },
    { id: 3, nome: 'Mobiliário' },
    { id: 4, nome: 'Desporto' },
    { id: 5, nome: 'Roupa' },
    { id: 6, nome: 'Livros e Estudo' },
    { id: 7, nome: 'Alojamento' },
    { id: 8, nome: 'Veículos' },
    { id: 9, nome: 'Gaming' },
    { id: 10, nome: 'Outros' },
];

export default function CriarAnuncio() {
    const { utilizador } = useAuth();
    const navigate = useNavigate();

    const [categorias, setCategorias] = useState(CATEGORIAS_FALLBACK);
    const [titulo, setTitulo] = useState('');
    const [categoriaId, setCategoriaId] = useState(2);
    const [preco, setPreco] = useState('');
    const [imagem, setImagem] = useState('');
    const [descricao, setDescricao] = useState('');

    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');
    const [aEnviar, setAEnviar] = useState(false);

    useEffect(() => {
        if (!utilizador) {
            navigate('/login');
            return;
        }

        obterCategorias()
            .then((lista) => {
                if (lista && lista.length > 0) {
                    setCategorias(lista);
                    setCategoriaId(lista[0].id);
                }
            })
            .catch(() => {
                // Mantém as categorias de fallback se o endpoint ainda não estiver ativo
            });
    }, [utilizador, navigate]);

    if (!utilizador) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErro('');
        setSucesso('');

        if (Number(preco) < 0) {
            setErro('O preço não pode ser negativo.');
            return;
        }

        if (!utilizador.id) {
            setErro('Sessão desatualizada. Faz logout e entra novamente.');
            return;
        }

        setAEnviar(true);

        try {
            await criarAnuncio({
                titulo,
                descricao,
                preco: Number(preco),
                imagem,
                categoriaId: Number(categoriaId),
                userId: utilizador.id,
            });

            setSucesso('Anúncio publicado com sucesso!');
            setTimeout(() => {
                navigate('/');
            }, 1200);
        } catch (err) {
            setErro(err.message);
        } finally {
            setAEnviar(false);
        }
    };

    return (
        <div className="create-ad-container">
            <div className="create-ad-card">
                <div className="create-ad-header">
                    <div className="create-ad-icon">
                        <PlusCircle size={26} />
                    </div>
                    <div>
                        <h2>Publicar Novo Anúncio</h2>
                        <p>A publicar como <strong>@{utilizador.username}</strong></p>
                    </div>
                </div>

                {erro && (
                    <div className="alert alert-error">
                        <AlertCircle size={18} />
                        <span>{erro}</span>
                    </div>
                )}

                {sucesso && (
                    <div className="alert alert-success">
                        <CheckCircle2 size={18} />
                        <span>{sucesso}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="create-ad-form">
                    <div className="form-group">
                        <label>Título do Anúncio *</label>
                        <div className="input-with-icon">
                            <Tag size={18} className="field-icon" />
                            <input
                                type="text"
                                placeholder="Ex: Calculadora Gráfica Casio fx-CG50"
                                value={titulo}
                                onChange={(e) => setTitulo(e.target.value)}
                                maxLength={80}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Categoria *</label>
                            <div className="input-with-icon">
                                <Layers size={18} className="field-icon" />
                                <select
                                    value={categoriaId}
                                    onChange={(e) => setCategoriaId(Number(e.target.value))}
                                >
                                    {categorias.map((cat) => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.nome || cat.titulo || `Categoria ${cat.id}`}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Preço (€) *</label>
                            <div className="input-with-icon">
                                <Euro size={18} className="field-icon" />
                                <input
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    placeholder="0.00"
                                    value={preco}
                                    onChange={(e) => setPreco(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>URL da Imagem (Opcional)</label>
                        <div className="input-with-icon">
                            <ImageIcon size={18} className="field-icon" />
                            <input
                                type="url"
                                placeholder="https://exemplo.com/imagem.jpg"
                                value={imagem}
                                onChange={(e) => setImagem(e.target.value)}
                            />
                        </div>
                        {imagem && (
                            <div className="image-preview-box">
                                <img
                                    src={imagem}
                                    alt="Pré-visualização"
                                    onError={(e) => (e.target.style.display = 'none')}
                                    onLoad={(e) => (e.target.style.display = 'block')}
                                />
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <label>Descrição *</label>
                        <div className="textarea-with-icon">
                            <FileText size={18} className="textarea-icon" />
                            <textarea
                                rows={4}
                                placeholder="Descreve o estado do artigo, acessórios incluídos e disponibilidade..."
                                value={descricao}
                                onChange={(e) => setDescricao(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-actions">
                        <button
                            type="button"
                            className="btn-cancel"
                            onClick={() => navigate('/')}
                        >
                            Cancelar
                        </button>
                        <button type="submit" className="btn-submit" disabled={aEnviar}>
                            {aEnviar ? 'A publicar...' : 'Publicar Anúncio'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}