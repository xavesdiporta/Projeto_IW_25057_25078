const WORKER_URL = import.meta.env.VITE_AUTH_WORKER_URL;

export async function obterAnuncios(userId) {
    const query = userId ? `?userId=${userId}` : '';
    const res = await fetch(`${WORKER_URL}/anuncios${query}`);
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

export async function obterFavoritos(userId) {
    const res = await fetch(`${WORKER_URL}/favoritos?userId=${userId}`);
    const dados = await res.json();

    if (!res.ok) {
        throw new Error(dados.error || 'Erro ao carregar os favoritos.');
    }

    return dados.anuncios;
}

export async function alternarLike(anuncioId, userId) {
    const res = await fetch(`${WORKER_URL}/anuncios/${anuncioId}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
    });

    const dados = await res.json();

    if (!res.ok) {
        throw new Error(dados.error || 'Não foi possível guardar o favorito.');
    }

    return dados;
}

export async function registarVisualizacao(anuncioId, userId) {
    const res = await fetch(`${WORKER_URL}/anuncios/${anuncioId}/view`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
    });

    const dados = await res.json();

    if (!res.ok) {
        throw new Error(dados.error || 'Erro ao registar a visualização.');
    }

    return dados.visualizacoes;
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

export async function editarAnuncio(anuncioId, dadosAtualizados) {
    const res = await fetch(`${WORKER_URL}/anuncios/${Number(anuncioId)}/editar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosAtualizados),
    });

    const dados = await res.json();

    if (!res.ok) {
        throw new Error(dados.error || 'Não foi possível guardar as alterações.');
    }

    return dados.anuncio;
}