
export default function BotoesAcao({
    onComparar,
    onLimpar,
    onCarregarExemplo,
    carregando
}) {
    return (
        <div className="botoes">

            <button onClick={onComparar}>
                Comparar textos
            </button>

            <button
                className="secundario"
                onClick={onLimpar}
            >
                Limpar
            </button>

            <button
                id="carregarExemplo"
                className="secundario"
                disabled={carregando}
                onClick={onCarregarExemplo}
            >
                {carregando
                    ? 'Carregando...'
                    : 'Carregar exemplo'}
            </button>

        </div>
    );
}
