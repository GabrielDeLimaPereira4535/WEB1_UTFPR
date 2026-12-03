
const TAMANHO_MAXIMO = 1024 * 1024;

export async function lerArquivoTexto(arquivo) {

    if (!arquivo) {
        throw new Error('Nenhum arquivo selecionado.');
    }

    if (!arquivo.name.toLowerCase().endsWith('.txt')) {
        throw new Error('Selecione apenas arquivos .txt.');
    }

    if (arquivo.size > TAMANHO_MAXIMO) {
        throw new Error('O arquivo deve ter no máximo 1 MB.');
    }

    const conteudo = await arquivo.text();

    return {
        nome: arquivo.name,
        conteudo
    };
}
