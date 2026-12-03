const WORKER_URL = import.meta.env.VITE_AUTH_WORKER_URL;

export async function registarUtilizador({ nome, username, password }) {
    const res = await fetch(`${WORKER_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, username, password }),
    });

    const dados = await res.json();

    if (!res.ok) {
        throw new Error(dados.error || 'Erro ao criar conta.');
    }

    return dados.utilizador;
}

export async function validarLogin({ username, password }) {
    const res = await fetch(`${WORKER_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
    });

    const dados = await res.json();

    if (!res.ok) {
        throw new Error(dados.error || 'Erro ao iniciar sessão.');
    }

    return dados.utilizador;
}