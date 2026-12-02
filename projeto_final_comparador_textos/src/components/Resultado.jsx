
export default function Resultado({
    resultado,
    onCopiar
}) {
    return (
        <>

            <h2>Resultado da comparação</h2>

            <div className="legenda">
                <span className="adicionado">
                    Adicionado
                </span>

                <span className="removido">
                    Removido
                </span>
            </div>

            <div id="resultadoTexto" aria-live="polite">

                {resultado.mensagem ||
                    resultado.diferencas.map(
                        (item, indice) => (
                            <span
                                key={indice}
                                className={item.classe}
                            >
                                {item.palavra + ' '}
                            </span>
                        )
                    )
                }

            </div>

            <button
                className="secundario"
                onClick={onCopiar}
            >
                Copiar resultado
            </button>

        </>
    );
}
