
export default function CampoTexto({
    id,
    titulo,
    texto,
    placeholder,
    contador,
    nomeArquivo,
    onAlterarTexto,
    onImportarArquivo
}) {
    return (
        <div className="campo">

            <label htmlFor={`texto${id}`}>
                {titulo}
            </label>

            <textarea
                id={`texto${id}`}
                value={texto}
                placeholder={placeholder}
                onChange={evento =>
                    onAlterarTexto(evento.target.value)
                }
            />

            <p>
                {contador.palavras} palavras |{' '}
                {contador.caracteres} caracteres
            </p>

            <label
                htmlFor={`arquivo${id}`}
                className="botao-arquivo"
            >
                Importar arquivo .txt
            </label>

            <input
                type="file"
                id={`arquivo${id}`}
                accept=".txt,text/plain"
                className="input-arquivo"
                onChange={onImportarArquivo}
            />

            <p className="nome-arquivo">
                {nomeArquivo}
            </p>

        </div>
    );
}
