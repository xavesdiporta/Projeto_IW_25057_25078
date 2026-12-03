import { useState } from 'react';
import { UserPlus, User, Lock, BadgeCheck, AlertCircle } from 'lucide-react';
import { registarUtilizador } from '../../services/authService'; //serviço das funções de registo
import './Register.css';

export default function Register() {
    //variáveis para o registo
    const [nome, setNome] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmarPassword, setConfirmarPassword] = useState('');

    //variáveis para os erros
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');
    const [aCarregar, setACarregar] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErro('');
        setSucesso('');

        // Validações básicas antes de gastar pedidos na API
        if (password.length < 6) {
            setErro('A password deve ter pelo menos 6 caracteres.');
            return;
        }

        if (password !== confirmarPassword) {
            setErro('As passwords não coincidem.');
            return;
        }

        setACarregar(true);

        try {
            await registarUtilizador({ nome, username, password });
            setSucesso('Conta criada com sucesso! Já podes iniciar sessão.');
            setNome('');
            setUsername('');
            setPassword('');
            setConfirmarPassword('');
            window.location.href = '/login';
        } catch (err) {
            setErro(err.message);
        } finally {
            setACarregar(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-icon-wrapper">
                        <UserPlus size={28} />
                    </div>
                    <h2>Criar Nova Conta</h2>
                    <p>Regista-te para publicar e gerir os teus anúncios</p>
                </div>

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

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label>Nome Completo</label>
                        <div className="input-with-icon">
                            <User size={18} className="field-icon" />
                            <input
                                type="text"
                                placeholder="Ex: Xavier Silva"
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Nome de Utilizador (Username)</label>
                        <div className="input-with-icon">
                            <User size={18} className="field-icon" />
                            <input
                                type="text"
                                placeholder="Ex: xavier25"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <div className="input-with-icon">
                            <Lock size={18} className="field-icon" />
                            <input
                                type="password"
                                placeholder="Mínimo 6 caracteres"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Confirmar Password</label>
                        <div className="input-with-icon">
                            <Lock size={18} className="field-icon" />
                            <input
                                type="password"
                                placeholder="Repete a password"
                                value={confirmarPassword}
                                onChange={(e) => setConfirmarPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn-submit" disabled={aCarregar}>
                        {aCarregar ? 'A criar conta...' : 'Registar Conta'}
                    </button>

                </form>
                
                <div className="auth-footer">
                    <p>Já tens uma conta? <a href="/login">Inicia Sessão</a></p>
                </div>
            </div>
        </div>
    );
}
