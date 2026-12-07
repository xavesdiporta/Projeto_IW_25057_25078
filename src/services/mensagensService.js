const WORKER_URL = import.meta.env.VITE_AUTH_WORKER_URL;

// 1. Enviar nova mensagem (POST para Cloudflare D1)
export async function enviarMensagem({ anuncioId, emissorId, emissorNome, donoId, texto }) {
    const res = await fetch(`${WORKER_URL}/mensagens`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            anuncioId: Number(anuncioId),
            emissorId: Number(emissorId),
            emissorNome,
            donoId: Number(donoId),
            texto,
        }),
    });

    if (!res.ok) {
        const erroData = await res.json().catch(() => ({}));
        throw new Error(erroData.error || 'Erro ao enviar mensagem.');
    }

    return await res.json();
}

// 2. Buscar mensagens do utilizador (GET do Cloudflare D1)
export async function obterMensagensDoUtilizador(userId) {
    const res = await fetch(`${WORKER_URL}/mensagens?userId=${Number(userId)}`);

    if (!res.ok) {
        throw new Error('Erro ao carregar as mensagens.');
    }

    return await res.json();
}