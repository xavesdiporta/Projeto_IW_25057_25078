import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, User, Lock, BadgeCheck, AlertCircle } from 'lucide-react';
import { validarLogin } from '../../services/authService'; //serviço das funções de registo
import './Login.css';
import { useAuth } from '../Context/AuthContext';

export default function Login() {
    //variáveis para o login
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    //variáveis para os erros
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');
    const [aCarregar, setACarregar] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErro('');
        setSucesso('');

        // Validações básicas antes de gastar pedidos na API
        if (password.length < 6) {
            setErro('A password deve ter pelo menos 6 caracteres.');
            return;
        }

        setACarregar(true);

        try {
            const utilizadorAutenticado = await validarLogin({ username, password });
            login(utilizadorAutenticado);
            setSucesso('Login efetuado com sucesso!');
            setUsername('');
            setPassword('');
            navigate('/'); // Redireciona para a página inicial após o login bem-sucedido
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
                    <h2>Entrar na conta</h2>
                    <p>Entrar na tua conta para publicar e gerir os teus anúncios</p>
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

                    <button type="submit" className="btn-submit" disabled={aCarregar}>
                        {aCarregar ? 'A entrar na conta...' : 'Entrar na Conta'}
                    </button>
                </form>
            </div>
        </div>
    );
}