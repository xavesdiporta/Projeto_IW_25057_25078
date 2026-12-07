import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, BadgeCheck } from 'lucide-react';
import { useAuth } from '../Context/AuthContext';
import { obterPerfil, atualizarPerfil, alterarPassword } from '../../services/perfilService';
import Avatar from '../models/Avatar';
import './Register.css';
import './Perfil.css';

const MAX_BIO = 150;

export default function EditarPerfil() {
    const { utilizador, login } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState(null);
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');

    const [passwordAtual, setPasswordAtual] = useState('');
    const [passwordNova, setPasswordNova] = useState('');
    const [erroPassword, setErroPassword] = useState('');
    const [sucessoPassword, setSucessoPassword] = useState('');

    useEffect(() => {
        obterPerfil(utilizador.username, utilizador.id)
            .then((perfil) => setForm(perfil))
            .catch((err) => setErro(err.message));
    }, [utilizador.username, utilizador.id]);

    if (!form) {
        return <div className="sem-resultados">{erro || 'A carregar...'}</div>;
    }

    const alterar = (campo) => (e) =>
        setForm({ ...form, [campo]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

    const guardarPerfil = async (e) => {
        e.preventDefault();
        setErro('');
        setSucesso('');

        try {
            const { nome, foto } = await atualizarPerfil({ ...form, userId: utilizador.id });
            // Atualiza a sessão para a navbar mostrar logo o nome e a foto novos
            login({ ...utilizador, nome, foto });
            setSucesso('Perfil guardado.');
        } catch (err) {
            setErro(err.message);
        }
    };

    const mudarPassword = async (e) => {
        e.preventDefault();
        setErroPassword('');
        setSucessoPassword('');

        try {
            await alterarPassword({ userId: utilizador.id, passwordAtual, passwordNova });
            setPasswordAtual('');
            setPasswordNova('');
            setSucessoPassword('Password alterada.');
        } catch (err) {
            setErroPassword(err.message);
        }
    };

    return (
        <div className="auth-container" style={{ flexDirection: 'column' }}>
            <div className="auth-card editar-card">
                <h3>Editar perfil</h3>

                {erro && (
                    <div className="alert alert-error">
                        <AlertCircle size={18} />
                        <span>{erro}</span>
                    </div>
                )}
                {sucesso && (
                    <div className="alert alert-success">
                        <BadgeCheck size={18} />
                        <span>{sucesso}</span>
                    </div>
                )}

                <form onSubmit={guardarPerfil} className="auth-form">
                    <div className="editar-foto">
                        <Avatar foto={form.foto} nome={form.nome} size={64} />
                        <div className="form-group" style={{ flex: 1 }}>
                            <label>Foto de perfil (link)</label>
                            <input type="url" placeholder="https://..." value={form.foto}
                                onChange={alterar('foto')} />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Nome</label>
                        <input type="text" value={form.nome} onChange={alterar('nome')} required />
                    </div>

                    <div className="form-group">
                        <label>Curso e ano</label>
                        <input type="text" placeholder="Ex: Eng. Informática, 2.º ano"
                            value={form.curso} onChange={alterar('curso')} />
                    </div>

                    <div className="form-group">
                        <label>Bio</label>
                        <textarea rows="3" maxLength={MAX_BIO} placeholder="Fala um pouco sobre ti"
                            value={form.bio} onChange={alterar('bio')} />
                        <span className="contador-bio">{form.bio.length}/{MAX_BIO}</span>
                    </div>

                    <div className="form-group">
                        <label>Instagram (opcional)</label>
                        <input type="text" placeholder="@o_teu_user ou link do perfil"
                            value={form.contacto} onChange={alterar('contacto')} />
                    </div>

                    <label className="check-contacto">
                        <input type="checkbox" checked={form.contactoVisivel}
                            onChange={alterar('contactoVisivel')} />
                        Mostrar o Instagram no meu perfil público
                    </label>

                    <button type="submit" className="btn-submit">Guardar</button>
                    <button type="button" className="btn-editar-perfil"
                        onClick={() => navigate(`/utilizador/${utilizador.username}`)}>
                        Ver o meu perfil
                    </button>
                </form>
            </div>

            <div className="auth-card editar-card">
                <h3>Alterar password</h3>

                {erroPassword && (
                    <div className="alert alert-error">
                        <AlertCircle size={18} />
                        <span>{erroPassword}</span>
                    </div>
                )}
                {sucessoPassword && (
                    <div className="alert alert-success">
                        <BadgeCheck size={18} />
                        <span>{sucessoPassword}</span>
                    </div>
                )}

                <form onSubmit={mudarPassword} className="auth-form">
                    <div className="form-group">
                        <label>Password atual</label>
                        <input type="password" value={passwordAtual}
                            onChange={(e) => setPasswordAtual(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Nova password</label>
                        <input type="password" placeholder="Mínimo 6 caracteres" value={passwordNova}
                            onChange={(e) => setPasswordNova(e.target.value)} required />
                    </div>
                    <button type="submit" className="btn-submit">Alterar password</button>
                </form>
            </div>
        </div>
    );
}
