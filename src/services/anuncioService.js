const WORKER_URL = import.meta.env.VITE_AUTH_WORKER_URL;

export async function obterAnuncios() {
    const res = await fetch(`${WORKER_URL}/anuncios`);
    const dados = await res.json();

    if (!res.ok) {
        throw new Error(dados.error || 'Erro ao carregar os anúncios.');
    }

    return dados.anuncios;
}

export async function obterCategorias() {
    const res = await fetch(`${WORKER_URL}/categorias`);
    const dados = await res.json();

    if (!res.ok) {
        throw new Error(dados.error || 'Erro ao carregar categorias.');
    }

    return dados.categorias;
}

export async function criarAnuncio(dadosAnuncio) {
    const res = await fetch(`${WORKER_URL}/anuncios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosAnuncio),
    });

    const dados = await res.json();

    if (!res.ok) {
        throw new Error(dados.error || 'Não foi possível publicar o anúncio.');
    }

    return dados.anuncio;
}