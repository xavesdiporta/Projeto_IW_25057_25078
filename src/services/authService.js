const BASE_URL = import.meta.env.VITE_SHEETY_BASE_URL;
const SALT = import.meta.env.VITE_PASSWORD_SALT || 'salt_padrao_ipt'; //complementar o hash da pass com um SALT
const TOKEN = import.meta.env.VITE_SHEETY_TOKEN;

// Helper para os cabeçalhos inclui o Bearer Token se estiver definido no .env
function getHeaders() {
    const headers = {
        'Content-Type': 'application/json',
    };
    if (TOKEN) {
        headers['Authorization'] = `Bearer ${TOKEN}`;
    }
    return headers;
}

// Função nativa do browser para gerar Hash SHA-256 + Salt
export async function gerarHashPassword(password) {
    const textoComSalt = `${password}${SALT}`;
    const encoder = new TextEncoder();
    const data = encoder.encode(textoComSalt);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Registar novo utilizador no Sheety
export async function registarUtilizador({ nome, username, password }) {
    //verifica se o user já existe
    const resGet = await fetch(`${BASE_URL}/utilizadores`, {
        headers: getHeaders(),
    });

    if (!resGet.ok) {
        throw new Error('Erro ao comunicar com o servidor.');
    }

    const dadosExistentes = await resGet.json();
    const utilizadores = dadosExistentes.utilizadores || [];

    const jaExiste = utilizadores.some(
        (u) => u.username.toLowerCase() === username.toLowerCase()
    );

    if (jaExiste) {
        throw new Error('Este nome de utilizador já está em uso.');
    }

    //hash para a password
    const passwordHash = await gerarHashPassword(password);

    //request para o post do sheety
    const payload = {
        utilizadore: {
            nome,
            username,
            passwordHash,
        },
    };

    const resPost = await fetch(`${BASE_URL}/utilizadores`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(payload),
    });

    if (!resPost.ok) {
        throw new Error('Não foi possível criar a conta. Verifica as permissões POST no Sheety.');
    }

    const novoRegisto = await resPost.json();
    return novoRegisto.utilizadore;
}