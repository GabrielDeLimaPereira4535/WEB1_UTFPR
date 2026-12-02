
export function contarTexto(texto) {
    return {
        palavras: texto.trim()
            ? texto.trim().split(/\s+/).length
            : 0,

        caracteres: texto.length
    };
}
