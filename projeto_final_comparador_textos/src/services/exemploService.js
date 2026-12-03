
async function buscarExemplo(caminho) {
    const resposta = await fetch(caminho);

    if (!resposta.ok) {
        throw new Error('Erro HTTP: ' + resposta.status);
    }

    const dados = await resposta.json();

    if (typeof dados.texto !== 'string') {
        throw new Error('Formato JSON inválido.');
    }

    return dados;
}

export async function buscarExemplos() {
    const base = import.meta.env.BASE_URL;

    const [original, modificado] = await Promise.all([
        buscarExemplo(base + 'dados/exemplo-original.json'),
        buscarExemplo(base + 'dados/exemplo-modificado.json')
    ]);

    return {
        original: original.texto,
        modificado: modificado.texto
    };
}
