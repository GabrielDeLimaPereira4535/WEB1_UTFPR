
export async function copiarTexto(texto) {

    if (!navigator.clipboard) {
        throw new Error(
            'Clipboard API indisponível neste navegador.'
        );
    }

    await navigator.clipboard.writeText(texto);
}
