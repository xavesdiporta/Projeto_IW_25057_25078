const WORKER_URL = import.meta.env.VITE_AUTH_WORKER_URL;

async function pedir(url, opcoes, erroPadrao) {
    const res = await fetch(url, opcoes);
    const dados = await res.json();

    if (!res.ok) {
        throw new Error(dados.error || erroPadrao);
    }

    return dados;
}

// Passar o userId deixa o dono ver o contacto mesmo que o esconda aos outros
export async function obterPerfil(username, userId) {
    const query = userId ? `?userId=${userId}` : '';
    const dados = await pedir(
        `${WORKER_URL}/perfil/${encodeURIComponent(username)}${query}`,
        undefined,
        'Erro ao carregar o perfil.'
    );
    return dados.perfil;
}

export function atualizarPerfil(dadosPerfil) {
    return pedir(
        `${WORKER_URL}/perfil`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosPerfil),
        },
        'Não foi possível guardar o perfil.'
    );
}

export function alterarPassword(dadosPassword) {
    return pedir(
        `${WORKER_URL}/perfil/password`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosPassword),
        },
        'Não foi possível alterar a password.'
    );
}
