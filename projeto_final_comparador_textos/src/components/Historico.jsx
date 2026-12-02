
export default function Historico({
    historico,
    onRecuperar,
    onExcluir,
    onLimpar
}) {
    function resumirTexto(texto) {
        return texto.length > 80
            ? texto.substring(0, 80) + '...'
            : texto;
    }

    return (
        <div className="historico">

            <h2>Histórico de comparações</h2>

            <p className="descricao-historico">
                Suas últimas 5 comparações ficam
                salvas neste navegador.
            </p>

            <div id="listaHistorico">

                {historico.length === 0 && (
                    <p>Nenhuma comparação salva.</p>
                )}

                {historico.map(comparacao => (
                    <div
                        key={comparacao.id}
                        className="item-historico"
                    >

                        <p className="data-historico">
                            {comparacao.data}
                        </p>

                        <p>
                            <strong>Original: </strong>
                            {resumirTexto(
                                comparacao.textoOriginal
                            )}
                        </p>

                        <p>
                            <strong>Modificado: </strong>
                            {resumirTexto(
                                comparacao.textoModificado
                            )}
                        </p>

                        <div className="botoes-historico">

                            <button
                                onClick={() =>
                                    onRecuperar(comparacao)
                                }
                            >
                                Recuperar
                            </button>

                            <button
                                className="btn-excluir"
                                onClick={() =>
                                    onExcluir(comparacao.id)
                                }
                            >
                                Excluir
                            </button>

                        </div>

                    </div>
                ))}

            </div>

            <button
                id="limparHistorico"
                className="secundario"
                onClick={onLimpar}
            >
                Limpar histórico
            </button>

        </div>
    );
}
